import e from "express";
import Task from "../../models/Task.js";
import Project from "../../models/Project.js";
import { authMiddleware } from "../../utils/auth.js";

const router = e.Router();

router.use(authMiddleware);

async function findOwnedTask(req, res) {
  const task = await Task.findById(req.params.id);

  if (!task) {
    res.status(404).json({ message: 'Task was not found' });
    return null;
  }

  const project = await Project.findById(task.project);

  if (!project || project.user.toString() !== req.user._id) {
    res.status(403).json({ message: 'User is not authorized to change this task' });
    return null;
  }

  return task;
}

router.put('/:id', async (req, res) => {
  try {
    const task = await findOwnedTask(req, res);
    if (!task) return;

    const { title, description } = req.body ?? {};
    task.set({
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
    });
    await task.save();

    res.json(task);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Could not update task', details: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const task = await findOwnedTask(req, res);
    if (!task) return;

    await task.deleteOne();
    res.json({ message: 'Task deleted!' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not delete task', details: err.message });
  }
});

export default router;