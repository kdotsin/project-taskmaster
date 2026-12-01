import e from "express";
import userRoutes from './userRoutes.js'

const router = e.Router();

router.use('/users', userRoutes);

export default router;