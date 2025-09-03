import TaskModel from "../models/taskModel.js";

export const getTasks = async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = 20;
  const skip = (page - 1) * limit;

  const tasks = await TaskModel.find({ user: req.user._id })
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await TaskModel.countDocuments({ user: req.user._id });

  res.json({
    tasks,
    page,
    totalPages: Math.ceil(total / limit),
    totalTasks: total,
  });
};

export const createTask = async (req, res) => {
  const task = await TaskModel.create({ ...req.body, user: req.user._id });
  // req.app.get("io").emit("taskAction", { type: "create", task });
  res.status(201).json(task);
};

export const updateTask = async (req, res) => {
  const task = await TaskModel.findById(req.params.id);
  if (!task || task.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized" });

  Object.assign(task, req.body);
  await task.save();
  // req.app.get("io").emit("taskAction", { type: "update", task });
  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await TaskModel.findById(req.params.id);
  if (!task || task.user.toString() !== req.user._id.toString())
    return res.status(403).json({ message: "Not authorized" });

  await task.deleteOne();
  // req.app.get("io").emit("taskAction", { type: "delete", taskId: task._id });
  res.json({ message: "Task deleted" });
};
