import e from "express";
import Task from "../../models/Task.js";
import Project from "../../models/Project.js";
// import { authMiddleware } from "../../utils/auth.js";

const router = e.Router();

router.put('/:id', async (req, res) => {
  try {
    const findTask = await Task.findById(req.params.id)

    if (!findTask) {
      return res.status(404).json({ message: 'Task was not found' });
    }

    const projId = findTask.project

    const findProj = await Project.findById(projId);

    if (findProj.user != req.user._id) {
      return res.status(404).json({ message: 'User is not authorize to update this task' });
    }

    const updateTask = await Task.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });

    res.json(updateTask);
    
  } catch (err) {
    console.error(err);
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const findTask = await Task.findById(req.params.id)

    if (!findTask) {
      return res.status(404).json({ message: 'Task was not found' });
    }

    const projId = findTask.project

    const findProj = await Project.findById(projId);

    if (findProj.user != req.user._id) {
      return res.status(404).json({ message: 'User is not authorize to delete this task' });
    }

    const deleteTask = await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Task deleted!' });
    
  } catch (err) {
    console.error(err);
  }
})


export default router;