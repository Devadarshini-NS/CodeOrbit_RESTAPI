# Simple REST API with Node.js + Express

**Task 3 — CodeOrbit Tech Full Stack Development Internship**

A basic REST API built with Node.js and Express for managing notes. Uses a JSON file for storage — no database setup required. Includes full CRUD operations (Create, Read, Update, Delete) with example requests and responses for Postman testing.

## 📋 Internship Details

| Field | Value |
|-------|-------|
| **Task** | Task 3 — Simple REST API with Node.js |
| **Internship** | CodeOrbit Tech — Full Stack Development |
| **Batch** | IND1 |
| **Duration** | 7 Dec 2026 – 5 Jan 2027 |
| **Author** | Deva Darshini N.S. |
| **College** | Prince Shri Venkateshwara Padmavathy Engineering College |
| **Department** | Information Technology (B.Tech) |

## 🚀 Features

- **GET /notes** — List all notes
- **GET /notes/:id** — Get a single note by ID
- **POST /notes** — Create a new note
- **PUT /notes/:id** — Update an existing note
- **DELETE /notes/:id** — Delete a note
- **JSON File Storage** — Data persisted in `data.json` (no database required)
- **Input Validation** — Required field checks with proper error responses
- **Proper HTTP Status Codes** — 200, 201, 400, 404 as appropriate

## 🛠️ Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | — | Runtime environment |
| Express | ^4.18.2 | Web framework for routing and middleware |

## 📁 File Structure

```
CodeOrbit_RESTAPI/
├── server/
│   ├── index.js      # Main server file with all API routes
│   ├── package.json  # Dependencies and scripts
│   └── data.json     # JSON file storage (pre-populated with sample note)
└── README.md         # This file
```

## 🛠️ Installation & Setup

### Prerequisites

- [Node.js](https://nodejs.org/) installed (v14 or higher)

### Step 1: Navigate to the server directory

```bash
cd server
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Start the server

```bash
npm start
```

The server will start at `http://localhost:3000`.

### Step 4: Test with Postman

Import or manually create requests in [Postman](https://www.postman.com/) to test all endpoints.

## 📡 API Endpoints

### Base URL
```
http://localhost:3000
```

---

### 1. GET /notes — List All Notes

Retrieves all notes from storage.

**Request:**
```
GET http://localhost:3000/notes
```

**Response (200 OK):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "id": "1",
      "title": "Welcome to the Notes API",
      "content": "This is a sample note created by the REST API. Use POST /notes to add your own, GET /notes to list all, PUT /notes/:id to update, and DELETE /notes/:id to remove.",
      "createdAt": "2026-12-07T00:00:00.000Z",
      "updatedAt": "2026-12-07T00:00:00.000Z"
    }
  ]
}
```

---

### 2. GET /notes/:id — Get a Single Note

Retrieves a specific note by its ID.

**Request:**
```
GET http://localhost:3000/notes/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Welcome to the Notes API",
    "content": "This is a sample note...",
    "createdAt": "2026-12-07T00:00:00.000Z",
    "updatedAt": "2026-12-07T00:00:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Note not found"
}
```

---

### 3. POST /notes — Create a New Note

Creates a new note with the provided title and content.

**Request:**
```
POST http://localhost:3000/notes
Content-Type: application/json

{
  "title": "My First Note",
  "content": "This is the content of my note."
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "data": {
    "id": "1733200000000",
    "title": "My First Note",
    "content": "This is the content of my note.",
    "createdAt": "2026-12-07T10:00:00.000Z",
    "updatedAt": "2026-12-07T10:00:00.000Z"
  }
}
```

**Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Title and content are required"
}
```

---

### 4. PUT /notes/:id — Update a Note

Updates an existing note's title and/or content.

**Request:**
```
PUT http://localhost:3000/notes/1
Content-Type: application/json

{
  "title": "Updated Title",
  "content": "Updated content here."
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Updated Title",
    "content": "Updated content here.",
    "createdAt": "2026-12-07T00:00:00.000Z",
    "updatedAt": "2026-12-07T10:30:00.000Z"
  }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Note not found"
}
```

---

### 5. DELETE /notes/:id — Delete a Note

Deletes a note by its ID.

**Request:**
```
DELETE http://localhost:3000/notes/1
```

**Response (200 OK):**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "Deleted Note",
    "content": "This note was deleted.",
    "createdAt": "2026-12-07T00:00:00.000Z",
    "updatedAt": "2026-12-07T00:00:00.000Z"
  },
  "message": "Note deleted successfully"
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "error": "Note not found"
}
```

---

## 📊 Endpoint Summary

| Method | Endpoint | Description | Success Status | Error Status |
|--------|----------|-------------|----------------|--------------|
| GET | `/notes` | List all notes | 200 | — |
| GET | `/notes/:id` | Get single note | 200 | 404 |
| POST | `/notes` | Create note | 201 | 400 |
| PUT | `/notes/:id` | Update note | 200 | 404 |
| DELETE | `/notes/:id` | Delete note | 200 | 404 |

## 💾 Data Storage

Notes are stored in `server/data.json` as a JSON array. The file is automatically created/updated when notes are added, modified, or deleted. No database installation or configuration is required.

**Sample `data.json` structure:**
```json
[
  {
    "id": "1",
    "title": "Welcome to the Notes API",
    "content": "Sample note content...",
    "createdAt": "2026-12-07T00:00:00.000Z",
    "updatedAt": "2026-12-07T00:00:00.000Z"
  }
]
```

## 📧 Contact

- **Email:** ddnaren2008@gmail.com
- **LinkedIn:** [deva-darshini-n-s-74340a393](https://linkedin.com/in/deva-darshini-n-s-74340a393)
- **GitHub:** [Devadarshini-NS](https://github.com/Devadarshini-NS)

## 📄 License

MIT License — Created for CodeOrbit Tech Full Stack Development Internship