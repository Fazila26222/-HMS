// One-time helper. Run it with:   node server/fill-patient-details.js
//
// The Patients table needs a phone number, an address, a registration date and a status for
// every patient. This fills in those details for the 10 laboratory patients where they are
// still EMPTY, and makes sure every patient record has the same set of fields.
//
//  - A value that already exists is never changed.
//  - A copy of the file is saved first as server/data/patients.before-fill.json.
//  - Running it again changes nothing.
//  - The phone numbers and addresses below are realistic SAMPLE values, not real people's details.
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), "data", "patients.json");

// Matched by full name (lower case), so it works whatever the IDs are.
const DETAILS = {
  "khalil nader": { phone: "+93 700 215 884", address: "Khair Khana, Kabul", registrationDate: "2026-03-14", status: "Active" },
  "halim poya": { phone: "+93 799 341 572", address: "Karte Se, Kabul", registrationDate: "2025-11-02", status: "Inactive" },
  "sara ahmadi": { phone: "+93 788 652 109", address: "Jebrael, Herat", registrationDate: "2026-06-21", status: "Active" },
  "ahmad karimi": { phone: "+93 777 418 963", address: "Dehdadi, Balkh", registrationDate: "2025-08-19", status: "Active" },
  "fatima rahimi": { phone: "+93 700 927 346", address: "Pul-e-Surkh, Kabul", registrationDate: "2026-02-08", status: "Active" },
  "yusuf naseri": { phone: "+93 770 583 217", address: "Kama Road, Jalalabad", registrationDate: "2024-10-27", status: "Active" },
  "maryam sadiqi": { phone: "+93 799 604 825", address: "Taimani, Kabul", registrationDate: "2026-09-30", status: "Active" },
  "marwa grami": { phone: "+93 786 239 740", address: "Shahr-e-Naw, Herat", registrationDate: "2026-04-12", status: "Active" },
  "shukriya etemadi": { phone: "+93 700 816 453", address: "Aino Mina, Kandahar", registrationDate: "2025-12-05", status: "Inactive" },
  "bahram naderi": { phone: "+93 788 371 029", address: "Wazir Akbar Khan, Kabul", registrationDate: "2026-07-18", status: "Active" },
};

// Every patient record should have these fields (missing ones are added, empty).
const TEMPLATE = {
  doctorId: "", age: "", gender: "", dateOfBirth: "", bloodGroup: "", phone: "", address: "",
  registrationDate: "", emergencyName: "", emergencyPhone: "", allergies: "", status: "", medicalHistory: "",
  tests: [], results: {}, testsPerMonth: [], visits: [], admissions: [], records: [],
};

const isEmpty = (v) => v === "" || v === undefined || v === null;

const raw = await fs.readFile(FILE, "utf8");
const list = JSON.parse(raw);
let filled = 0;
let added = 0;

for (const patient of list) {
  for (const [key, value] of Object.entries(TEMPLATE)) {
    if (!(key in patient)) {
      patient[key] = structuredClone(value);
      added++;
    }
  }
  const details = DETAILS[String(patient.fullName).trim().toLowerCase()];
  if (!details) continue;
  for (const [key, value] of Object.entries(details)) {
    if (isEmpty(patient[key])) {
      patient[key] = value;
      filled++;
    }
  }
}

if (filled === 0 && added === 0) {
  console.log("Nothing to change: every patient already has these details.");
} else {
  await fs.writeFile(FILE.replace(".json", ".before-fill.json"), raw);
  await fs.writeFile(`${FILE}.tmp`, JSON.stringify(list, null, 2));
  await fs.rename(`${FILE}.tmp`, FILE);
  console.log(`Filled ${filled} empty values and added ${added} missing fields in ${list.length} patients.`);
  console.log("A copy of the old file was saved as server/data/patients.before-fill.json");
}