import { Router } from 'express';
import {
  getTasks,
  getTask,
  createTask,
  updateTaskHandler,
  deleteTaskHandler,
} from '../controllers/taskController';

const router = Router();

// GET    /tasks        → list all tasks
router.get('/', getTasks);

// GET    /tasks/:id    → get single task
router.get('/:id', getTask);

// POST   /tasks        → create a new task
router.post('/', createTask);

// PUT    /tasks/:id    → update title / completed status
router.put('/:id', updateTaskHandler);

// DELETE /tasks/:id    → remove a task
router.delete('/:id', deleteTaskHandler);

export default router;
