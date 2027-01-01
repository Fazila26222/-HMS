import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { seedDoctors, seedPatients } from "./seed.js";
import { appointmentError } from "../src/utiles/appointmentRules.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 4000;
const DATA_DIR = path.join(__dirname, "data");
const UPLOAD_DIR = path.join(__dirname, "uploads");
const MAX_BODY = 5 * 1024 * 1024; // largest request accepted
const MAX_PHOTO = 2 * 1024 * 1024; // largest picture accepted (after decoding)
const JPEG_PREFIX = "data:image/jpeg;base64,";

const COLLECTIONS = {
  doctors: { prefix: "DOC", file: "doctors.json", seed: seedDoctors },
  patients: { prefix: "PAT", file: "patients.json", seed: seedPatients },
  appointments: { prefix: "APT", file: "appointments.json", seed: [], photos: false },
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

// Never reuse the ID of a deleted doctor or patient that an appointment still points to,
// otherwise a new person would inherit that appointment.
async function newRecordId(name, list) {
  const key = { doctors: "doctorId", patients: "patientId" }[name];
  const used = key ? (await readList("appointments")).map((a) => ({ id: a[key] })) : [];
  return nextId([...list, ...used], COLLECTIONS[name].prefix);
}

/* ---------- Appointments ---------- */
const APPOINTMENT_FIELDS = ["patientId", "doctorId", "date", "time", "reason", "status"];

// Keeps only the known fields, then applies the shared booking rules.
async function checkAppointment(body, list, previous) {
  const record = {};
  for (const key of APPOINTMENT_FIELDS) record[key] = String(body[key] ?? previous?.[key] ?? "").trim();
  if (previous) record.id = previous.id;
  const message = appointmentError(record, {
    previous,
    appointments: list,
    doctors: await readList("doctors"),
    patients: await readList("patients"),
  });
  if (message) throw new HttpError(400, message);
  return record;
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
      if (name !== "appointments" && !validName(body.fullName)) throw new HttpError(400, "Full name is required.");
      const saved = await locked(async () => {
        const list = await readList(name);
        const newId = await newRecordId(name, list);
        if (name === "appointments") {
          const record = { id: newId, ...(await checkAppointment(body, list)) };
          await writeList(name, [...list, record]);
          return record;
        }
        const { photo, fields } = splitBody(body);
        const record = { ...fields, id: newId, photo: await applyPhoto(name, newId, photo) };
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
        if (name === "appointments") {
          list[index] = await checkAppointment(body, list, list[index]);
          await writeList(name, list);
          return list[index];
        }
        const { photo, fields } = splitBody(body);
        const photoPath = await applyPhoto(name, id, photo, list[index].photo);
        list[index] = { ...list[index], ...fields, id, photo: photoPath };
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
server.listen(PORT, () => {
  console.log(`NEWLIFE API running at http://localhost:${PORT}`);
  console.log(`Data files: ${DATA_DIR}`);
});