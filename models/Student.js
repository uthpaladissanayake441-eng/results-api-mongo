import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      cast: "Name must be text.",
      required: [true, "Name is required."],
      trim: true,
      maxlength: [50, "Name must be 50 characters or fewer."],
    },
    marks: {
      type: Number,
      cast: "Marks must be a number.",
      required: [true, "Marks must be a number."],
      min: [0, "Marks must be between 0 and 100."],
      max: [100, "Marks must be between 0 and 100."],
    },
    moduleCode: { type: String, default: "HDIT 12103" },
  },
  { timestamps: true }
);

export const Student = mongoose.model("Student", studentSchema);
