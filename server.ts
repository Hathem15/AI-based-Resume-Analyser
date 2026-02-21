import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("career_platform.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    name TEXT
  );

  CREATE TABLE IF NOT EXISTS resumes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    content TEXT,
    analysis TEXT,
    score INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS roadmaps (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    target_role TEXT,
    content TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );

  CREATE TABLE IF NOT EXISTS job_matches (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    job_description TEXT,
    match_score INTEGER,
    analysis TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id)
  );
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Simple Mock Auth / User Session (for demo purposes)
  app.post("/api/user/init", (req, res) => {
    const { name, email } = req.body;
    try {
      const stmt = db.prepare("INSERT OR IGNORE INTO users (name, email) VALUES (?, ?)");
      stmt.run(name, email);
      const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to initialize user" });
    }
  });

  // Persistence for Resume Analysis
  app.post("/api/resumes", (req, res) => {
    const { user_id, content, analysis, score } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO resumes (user_id, content, analysis, score) VALUES (?, ?, ?, ?)");
      const result = stmt.run(user_id, content, JSON.stringify(analysis), score);
      res.json({ id: result.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to save resume" });
    }
  });

  app.get("/api/resumes/:user_id", (req, res) => {
    try {
      const resumes = db.prepare("SELECT * FROM resumes WHERE user_id = ? ORDER BY created_at DESC").all(req.params.user_id);
      res.json(resumes.map(r => ({ ...r, analysis: JSON.parse(r.analysis as string) })));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch resumes" });
    }
  });

  // Persistence for Roadmaps
  app.post("/api/roadmaps", (req, res) => {
    const { user_id, target_role, content } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO roadmaps (user_id, target_role, content) VALUES (?, ?, ?)");
      const result = stmt.run(user_id, target_role, JSON.stringify(content));
      res.json({ id: result.lastInsertRowid });
    } catch (error) {
      res.status(500).json({ error: "Failed to save roadmap" });
    }
  });

  app.get("/api/roadmaps/:user_id", (req, res) => {
    try {
      const roadmaps = db.prepare("SELECT * FROM roadmaps WHERE user_id = ? ORDER BY created_at DESC").all(req.params.user_id);
      res.json(roadmaps.map(r => ({ ...r, content: JSON.parse(r.content as string) })));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch roadmaps" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
