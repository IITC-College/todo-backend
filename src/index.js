import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const PORT = parseInt(process.env.PORT || "8080", 10);
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/todos";
const CORS_ORIGIN = process.env.CORS_ORIGIN || "*";

const app = express();
app.use(express.json());
app.use(cors({ origin: CORS_ORIGIN }));

const todoSchema = new mongoose.Schema(
  { title: { type: String, required: true }, done: { type: Boolean, default: false } },
  { timestamps: true }
);
const Todo = mongoose.model("Todo", todoSchema);

app.get("/healthz", (_req, res) => res.json({ status: "ok" }));
app.get("/readyz", (_req, res) => {
  const ready = mongoose.connection.readyState === 1;
  res.status(ready ? 200 : 503).json({ ready });
});

app.get("/todos", async (_req, res) => {
  const items = await Todo.find().sort({ createdAt: -1 });
  res.json(items);
});

app.post("/todos", async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: "title required" });
  const item = await Todo.create({ title });
  res.status(201).json(item);
});

app.patch("/todos/:id", async (req, res) => {
  const item = await Todo.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ error: "not found" });
  res.json(item);
});

app.delete("/todos/:id", async (req, res) => {
  const item = await Todo.findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ error: "not found" });
  res.status(204).end();
});

async function start() {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => console.log(`backend listening on :${PORT}`));
}
start().catch((err) => {
  console.error("startup error", err);
  process.exit(1);
});
