// ===== Simple REST API with Node.js + Express =====
// Task 3 — CodeOrbit Tech Internship
// Endpoints: GET /notes, GET /notes/:id, POST /notes, PUT /notes/:id, DELETE /notes/:id
// Storage: data.json (in-memory style, persisted to file)

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data.json");

app.use(express.json());

// Helper: read data from JSON file
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  return raw.trim() ? JSON.parse(raw) : [];
}

// Helper: write data to JSON file
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ===== Routes =====

// GET /notes — View all records
app.get("/notes", (req, res) => {
  const notes = readData();
  res.json({ success: true, count: notes.length, data: notes });
});

// GET /notes/:id — View a single record
app.get("/notes/:id", (req, res) => {
  const notes = readData();
  const note = notes.find((n) => n.id === req.params.id);
  if (!note) {
    return res.status(404).json({ success: false, error: "Note not found" });
  }
  res.json({ success: true, data: note });
});

// POST /notes — Add a new record
app.post("/notes", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ success: false, error: "Title and content are required" });
  }

  const notes = readData();
  const newNote = {
    id: Date.now().toString(),
    title,
    content,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  notes.push(newNote);
  writeData(notes);

  res.status(201).json({ success: true, data: newNote });
});

// PUT /notes/:id — Update a record
app.put("/notes/:id", (req, res) => {
  const { title, content } = req.body;
  const notes = readData();
  const index = notes.findIndex((n) => n.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: "Note not found" });
  }

  notes[index] = {
    ...notes[index],
    title: title !== undefined ? title : notes[index].title,
    content: content !== undefined ? content : notes[index].content,
    updatedAt: new Date().toISOString(),
  };

  writeData(notes);
  res.json({ success: true, data: notes[index] });
});

// DELETE /notes/:id — Delete a record
app.delete("/notes/:id", (req, res) => {
  const notes = readData();
  const index = notes.findIndex((n) => n.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, error: "Note not found" });
  }

  const deleted = notes.splice(index, 1)[0];
  writeData(notes);
  res.json({ success: true, data: deleted, message: "Note deleted successfully" });
});

// ===== Start Server =====

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Endpoints:`);
  console.log(`  GET    /notes        - List all notes`);
  console.log(`  GET    /notes/:id    - Get a single note`);
  console.log(`  POST   /notes        - Create a new note`);
  console.log(`  PUT    /notes/:id    - Update a note`);
  console.log(`  DELETE /notes/:id    - Delete a note`);
});

module.exports = app;