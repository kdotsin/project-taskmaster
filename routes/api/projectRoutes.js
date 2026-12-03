import e from "express";
import Project from "../../models/Project.js";
import Task from "../../models/Task.js";
import { authMiddleware } from "../../utils/auth.js";

const router = e.Router();

router.use(authMiddleware);
 
router.get('/', async (req, res) => {
  try {
    const id = req.user._id;
    const projects = await Project.find({ user: id });
    res.status(200).json(projects);
  } catch (err) {
    res.status(500).json(err);
  }
});

router.get('/:id', async (req, res) => {
  try {
    const findProject = await Project.findById(req.params.id);
    if (!findProject) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (findProject.user.toString() != req.user._id) {
      return res.status(404).json({ message: 'User is not authorize to look at this Bookmark' });
    }
    res.status(201).json(findProject);
  } catch (err) {
    console.error(err)
  }
})
 
router.post('/', async (req, res) => {
  try {
    const proj = await Project.create({
      ...req.body,
      user: req.user._id
    });
    res.status(201).json(proj);
  } catch (err) {
    res.status(400).json(err);
  }
});
 
router.put('/:id', async (req, res) => {
  try {
    const findProj = await Project.findById(req.params.id);

    if (findProj.user != req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to update this Project.' });
    }

    const proj = await Project.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
    if (!proj) {
      return res.status(404).json({ message: 'No Project found with this id!' });
    }
    res.json(proj);
  } catch (err) {
    res.status(500).json(err);
  }
});
 
router.delete('/:id', async (req, res) => {
  try {
    const findProj = await Project.findById(req.params.id);

    if (findProj.user != req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to delete this project.' });
    }

    const proj = await Project.findByIdAndDelete(req.params.id);
    if (!proj) {
      return res.status(404).json({ message: 'No Projects found with this id!' });
    }
    res.json({ message: 'Project deleted!' });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.post('/:id/tasks', async (req, res) => {
  try {
    const findProj = await Project.findById(req.params.id)

    if (findProj.user != req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to create this task.' });
    }

    const task = await Task.create({
      ...req.body,
      project: findProj._id,
    });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json(err);
  }
});

router.get('/:id/tasks', async (req, res) => {
  try {
    const findProj = await Project.findById(req.params.id)

    if (findProj.user != req.user._id) {
      return res.status(403).json({ message: 'User is not authorized to retrieve tasks.' });
    }

    const tasks = await Task.find({ project: req.params.id });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
})
 
export default router;