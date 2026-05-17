import Habit from "../models/Habit.js";
import Completion from "../models/Completion.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getHabits = asyncHandler(async (req, res) => {
  const habits = await Habit.find({ userId: req.user.id }).sort({ createdAt: -1 });
  const completions = await Completion.find({ userId: req.user.id });
  res.json({ habits, completions });
});

export const createHabit = asyncHandler(async (req, res) => {
  const habit = await Habit.create({ ...req.body, userId: req.user.id });
  res.status(201).json(habit);
});

export const updateHabit = asyncHandler(async (req, res) => {
  const habit = await Habit.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  if (!habit) {
    res.status(404);
    throw new Error("Habit not found");
  }
  res.json(habit);
});

export const deleteHabit = asyncHandler(async (req, res) => {
  const habit = await Habit.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
  if (!habit) {
    res.status(404);
    throw new Error("Habit not found");
  }
  await Completion.deleteMany({ habitId: req.params.id });
  res.json({ message: "Habit removed" });
});

export const toggleCompletion = asyncHandler(async (req, res) => {
  const { date } = req.body;
  const existing = await Completion.findOne({ habitId: req.params.id, userId: req.user.id, date });
  if (existing) {
    await existing.deleteOne();
    res.json({ completed: false });
  } else {
    await Completion.create({ habitId: req.params.id, userId: req.user.id, date });
    res.json({ completed: true });
  }
});
