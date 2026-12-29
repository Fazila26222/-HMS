import express from "express";
import fs from "fs";

const FILE = "src/JSON/Patients.json";
const app = express();
app.use(express.json());

const read = () => JSON.parse(fs.readFileSync(FILE, "utf-8"));
const write = (data) => fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
const listOf = (data) => (Array.isArray(data) ? data : data.patients);

app.get("/api/patients", (req, res) => res.json(listOf(read())));

app.post("/api/patients", (req, res) => {
  const data = read();
  const patient = { ...req.body, id: String(Date.now()) };
  listOf(data).push(patient);
  write(data);
  res.status(201).json(patient);
});

app.put("/api/patients/:id", (req, res) => {
  const data = read();
  const list = listOf(data);
  const i = list.findIndex((p) => String(p.id) === req.params.id);
  if (i === -1) return res.status(404).json({ error: "Not found" });
  list[i] = { ...list[i], ...req.body, id: list[i].id };
  write(data);
  res.json(list[i]);
});

app.delete("/api/patients/:id", (req, res) => {
  const data = read();
  const list = listOf(data);
  const i = list.findIndex((p) => String(p.id) === req.params.id);
  if (i === -1) return res.status(404).json({ error: "Not found" });
  list.splice(i, 1);
  write(data);
  res.json({ ok: true });
});

app.listen(5000, () => console.log("Patients API on http://localhost:5000"));