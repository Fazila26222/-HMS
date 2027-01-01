// NEWLIFE Hospital Management System - small JSON-file API.
// Start it with:  npm run server      (listens on http://localhost:4000)
//
//   server/data/doctors.json    <- all doctors
//   server/data/patients.json   <- all patients
//   server/uploads/doctors/*.jpg, server/uploads/patients/*.jpg  <- profile pictures
//
// Each record keeps its picture as a path in the JSON ("photo": "/uploads/patients/PAT-001-....jpg").
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seedDoctors, seedPatients, labPatients, toPatientRecord } from "./seed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4000;
const DATA_DIR = path.join(__dirname, "data");
const UPLOAD_DIR = path.join(__dirname, "uploads");
const MAX_BODY = 5 * 1024 * 1024; // largest request accepted
const MAX_PHOTO = 2 * 1024 * 1024; // largest picture accepted (after decoding)
const JPEG_PREFIX = "data:image/jpeg;base64,";

// photos: false means this collection has no profile pictures (patients use a plain avatar icon).
const COLLECTIONS = {
  doctors: { prefix: "DOC", file: "doctors.json", seed: seedDoctors },
  patients: { prefix: "PAT", file: "patients.json", seed: seedPatients, photos: false },
};

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

/* ---------- JSON files ---------- */
const dataFile = (name) => path.join(DATA_DIR, COLLECTIONS[name].file);

async function ensureDataFiles() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  for (const c of Object.values(COLLECTIONS)) {
    const file = path.join(DATA_DIR, c.file);
    try {
      await fs.access(file);
    } catch {
      await fs.writeFile(file, JSON.stringify(c.seed, null, 2));
      console.log(`Created ${c.file} with sample data`);
    }
  }
}

async function readList(name) {
  try {
    return JSON.parse(await fs.readFile(dataFile(name), "utf8"));
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw new HttpError(500, `Could not read ${COLLECTIONS[name].file}: ${err.message}`);
  }
}

// Write to a temporary file first, then rename, so a crash can never leave half a file.
async function writeList(name, list) {
  const tmp = `${dataFile(name)}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(list, null, 2));
  await fs.rename(tmp, dataFile(name));
}

// Only one change runs at a time, so two requests can never overwrite each other.
let queue = Promise.resolve();
const locked = (fn) => {
  const run = queue.then(fn);
  queue = run.catch(() => {});
  return run;
};

const nextId = (list, prefix) => {
  const max = list.reduce((m, r) => Math.max(m, parseInt(String(r.id).match(/(\d+)$/)?.[1] ?? "0", 10)), 0);
  return `${prefix}-${String(max + 1).padStart(3, "0")}`;
};

/* ---------- One-time data updates ---------- */
// Each update runs once and is remembered in server/data/migrations.json, so a patient
// you delete later is never brought back when the server restarts.
const MIGRATIONS_FILE = path.join(DATA_DIR, "migrations.json");

const migrations = [
  {
    // Patients no longer have uploaded photos: delete the old picture files and the photo field.
    id: "remove-patient-photos-v1",
    async run() {
      const list = await readList("patients");
      let changed = false;
      for (const patient of list) {
        if ("photo" in patient) {
          await removePhoto(patient.photo);
          delete patient.photo;
          changed = true;
        }
      }
      if (changed) await writeList("patients", list);
    },
  },
  {
    // Adds the 10 laboratory patients to patients.json. Existing records are never changed,
    // and a patient whose ID is already there is skipped (no duplicates).
    id: "add-lab-patients-v1",
    async run() {
      const list = await readList("patients");
      const have = new Set(list.map((p) => String(p.id)));
      const skipped = labPatients.filter((p) => have.has(p.id)).map((p) => p.id);
      const additions = labPatients.filter((p) => !have.has(p.id)).map(toPatientRecord);
      if (additions.length) await writeList("patients", [...list, ...additions]);
      console.log(`Added ${additions.length} laboratory patients to patients.json`);
      if (skipped.length) console.log(`Skipped (ID already exists): ${skipped.join(", ")}`);
    },
  },
];

async function runMigrations() {
  let done = [];
  try {
    done = JSON.parse(await fs.readFile(MIGRATIONS_FILE, "utf8"));
  } catch {
    /* first run */
  }
  for (const migration of migrations) {
    if (done.includes(migration.id)) continue;
    await migration.run();
    done.push(migration.id);
    await fs.writeFile(MIGRATIONS_FILE, JSON.stringify(done, null, 2));
  }
}

/* ---------- Profile pictures ---------- */
const photoFilePath = (photoPath) => {
  const m = /^\/uploads\/(doctors|patients)\/([A-Za-z0-9._-]+\.jpg)$/.exec(photoPath || "");
  return m ? path.join(UPLOAD_DIR, m[1], m[2]) : null;
};

async function removePhoto(photoPath) {
  const file = photoFilePath(photoPath);
  if (file) await fs.unlink(file).catch(() => {});
}

// incoming: undefined = keep, "" = remove, "data:image/jpeg;base64,..." = save a new JPG.
// Returns the photo path to store in the JSON record.
async function applyPhoto(name, id, incoming, previous = "") {
  if (incoming === undefined) return previous;
  if (incoming === "") {
    await removePhoto(previous);
    return "";
  }
  if (typeof incoming === "string" && incoming.startsWith("data:")) {
    if (!incoming.startsWith(JPEG_PREFIX)) throw new HttpError(400, "Only JPG/JPEG pictures are allowed.");
    const buf = Buffer.from(incoming.slice(JPEG_PREFIX.length), "base64");
    const isJpeg = buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    if (!isJpeg) throw new HttpError(400, "The picture is not a valid JPG file.");
    if (buf.length > MAX_PHOTO) throw new HttpError(413, "The picture is too large.");
    await fs.mkdir(path.join(UPLOAD_DIR, name), { recursive: true });
    const filename = `${id}-${Date.now()}.jpg`;
    await fs.writeFile(path.join(UPLOAD_DIR, name, filename), buf);
    await removePhoto(previous);
    return `/uploads/${name}/${filename}`;
  }
  return previous; // anything else (for example the existing path) means "unchanged"
}

async function serveUpload(pathname, res) {
  const file = photoFilePath(pathname);
  if (!file) throw new HttpError(404, "Not found");
  let data;
  try {
    data = await fs.readFile(file);
  } catch {
    throw new HttpError(404, "Not found");
  }
  res.writeHead(200, {
    "Content-Type": "image/jpeg",
    "Cache-Control": "public, max-age=31536000, immutable",
  });
  res.end(data);
}

/* ---------- HTTP helpers ---------- */
function sendJson(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    let tooBig = false;
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY) tooBig = true;
      else chunks.push(chunk);
    });
    req.on("end", () => {
      if (tooBig) return reject(new HttpError(413, "The request is too large."));
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString() || "{}");
        if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("not an object");
        resolve(body);
      } catch {
        reject(new HttpError(400, "Invalid JSON body."));
      }
    });
    req.on("error", reject);
  });
}

// Separates the picture and ID from the rest of the fields.
function splitBody(body) {
  const { photo } = body;
  const fields = { ...body };
  delete fields.id;
  delete fields.photo;
  return { photo, fields };
}

const validName = (v) => typeof v === "string" && v.trim() !== "";

/* ---------- Routes ---------- */
const server = http.createServer(async (req, res) => {
  // Allow the React dev server (another port) to call this API. Local development only.
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const parts = url.pathname.split("/").filter(Boolean); // ["api", "patients", "PAT-001"]

    if (req.method === "GET" && parts[0] === "uploads") return await serveUpload(url.pathname, res);
    if (parts[0] !== "api") throw new HttpError(404, "Not found");
    if (parts[1] === "health") return sendJson(res, 200, { ok: true });

    const name = parts[1];
    const collection = COLLECTIONS[name];
    if (!collection) throw new HttpError(404, "Unknown resource");
    const id = parts[2];

    // GET /api/patients
    if (req.method === "GET" && !id) return sendJson(res, 200, await readList(name));

    // GET /api/patients/PAT-001
    if (req.method === "GET") {
      const record = (await readList(name)).find((r) => r.id === id);
      if (!record) throw new HttpError(404, "Record not found.");
      return sendJson(res, 200, record);
    }

    // POST /api/patients
    if (req.method === "POST" && !id) {
      const body = await readBody(req);
      if (!validName(body.fullName)) throw new HttpError(400, "Full name is required.");
      const saved = await locked(async () => {
        const list = await readList(name);
        const newId = nextId(list, collection.prefix);
        const { photo, fields } = splitBody(body);
        const record = { ...fields, id: newId };
        if (collection.photos !== false) record.photo = await applyPhoto(name, newId, photo);
        list.push(record);
        await writeList(name, list);
        return record;
      });
      return sendJson(res, 201, saved);
    }

    // PUT /api/patients/PAT-001
    if (req.method === "PUT" && id) {
      const body = await readBody(req);
      if ("fullName" in body && !validName(body.fullName)) throw new HttpError(400, "Full name is required.");
      const saved = await locked(async () => {
        const list = await readList(name);
        const index = list.findIndex((r) => r.id === id);
        if (index === -1) throw new HttpError(404, "Record not found.");
        const { photo, fields } = splitBody(body);
        list[index] = { ...list[index], ...fields, id };
        if (collection.photos !== false) {
          list[index].photo = await applyPhoto(name, id, photo, list[index].photo);
        }
        await writeList(name, list);
        return list[index];
      });
      return sendJson(res, 200, saved);
    }

    // DELETE /api/patients/PAT-001
    if (req.method === "DELETE" && id) {
      await locked(async () => {
        const list = await readList(name);
        const index = list.findIndex((r) => r.id === id);
        if (index === -1) throw new HttpError(404, "Record not found.");
        const [removed] = list.splice(index, 1);
        await writeList(name, list);
        await removePhoto(removed.photo);
      });
      res.writeHead(204);
      return res.end();
    }

    throw new HttpError(405, "Method not allowed");
  } catch (err) {
    const status = err.status || 500;
    if (status === 500) console.error(err);
    sendJson(res, status, { error: err.message || "Server error" });
  }
});

await ensureDataFiles();
await runMigrations();
server.listen(PORT, () => {
  console.log(`NEWLIFE API running at http://localhost:${PORT}`);
  console.log(`Data files: ${DATA_DIR}`);
});