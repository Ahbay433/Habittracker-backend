import mongoose from "mongoose";

const habitSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, required: true },
    category: { type: String, enum: ["health", "learning", "productivity", "mindfulness", "creative", "social"], default: "health" },
    frequency: { type: String, enum: ["daily", "weekdays", "weekends"], default: "daily" },
  },
  { timestamps: true }
);

export default mongoose.model("Habit", habitSchema);
