import { Router } from "express";
import mongoose from "mongoose";
import { Student } from "../models/Student.js";
import { getGrade } from "../utils/grade.js";

const router = Router();
const withGrade = (s) => ({ id: s.id, name: s.name, marks: s.marks, grade: getGrade(s.marks) });
const isValidId = (id) => mongoose.isObjectIdOrHexString(id);

router.get("/", async (req, res) => {
  const min = Number(req.query.minMarks ?? 0) || 0;
  const students = await Student.find({ marks: mongoose.trusted({ $gte: min }) }).sort({ _id: 1 });
  res.json(students.map(withGrade));
});

router.get("/summary", async (req, res) => {
  const [s] = await Student.aggregate([
    { $group: {
      _id: null,
      count: { $sum: 1 },
      average: { $avg: "$marks" },
      highest: { $max: "$marks" },
      passed: { $sum: { $cond: [{ $gte: ["$marks", 40] }, 1, 0] } },
    } },
  ]);
  if (!s) return res.json({ count: 0, average: 0, highest: 0, passed: 0 });
  res.json({ count: s.count, average: Number(s.average.toFixed(1)), highest: s.highest, passed: s.passed });
});

router.post("/search", async (req, res) => {
  const name = req.body?.name;
  if (typeof name !== "string") return res.status(400).json({ errors: ["Name must be text."] });
  const students = await Student.find({ name });
  res.json(students.map(withGrade));
});

router.get("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(404).json({ error: "Student not found" });
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.json(withGrade(student));
});

router.post("/", async (req, res) => {
  const { name, marks } = req.body ?? {};
  const student = await Student.create({ name, marks });
  res.status(201).json(withGrade(student));
});

router.delete("/:id", async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(404).json({ error: "Student not found" });
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: "Student not found" });
  res.status(204).end();
});

export default router;


