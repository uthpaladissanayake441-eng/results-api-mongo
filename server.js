import express from "express";
import studentRoutes from "./routes/students.js";
import { connectDB } from "./db.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));
app.use("/api/students", studentRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.url}` });
});

app.use((err, req, res, next) => {
  if (err.name === "ValidationError") {
    return res.status(400).json({ errors: Object.values(err.errors).map((e) => e.message) });
  }
  console.error(err.message);
  const status = err.status ?? 500;
  res.status(status).json({ error: status === 500 ? "Something went wrong on the server" : err.message });
});

try {
  await connectDB();
} catch (err) {
  console.error("Could not connect to MongoDB:", err.message);
  process.exit(1);
}

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
