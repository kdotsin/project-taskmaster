import e from "express";
import userRoutes from './userRoutes.js'
import projectRoutes from './projectRoutes.js'

const router = e.Router();

router.use('/users', userRoutes);
router.use('/projects', projectRoutes);

export default router;