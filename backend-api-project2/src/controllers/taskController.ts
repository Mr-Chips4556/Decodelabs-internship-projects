import { Request, Response } from 'express';
import mongoose from 'mongoose';
import {
  getAllTasks,
  addTask,
  getTaskById,
  updateTask,
  deleteTask,
} from '../data/taskStore';

// GET /tasks
export const getTasks = async (req: Request, res: Response): Promise<void> => {
  try {
    const tasks = await getAllTasks();
    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks,
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch tasks' });
  }
};

// GET /tasks/:id
export const getTask = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400).json({ success: false, message: 'Invalid task ID format' });
      return;
    }

    const task = await getTaskById(req.params.id);
    if (!task) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }
    res.status(200).json({ success: true, data: task });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch task' });
  }
};

// POST /tasks
export const createTask = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title } = req.body;
    if (!title || typeof title !== 'string' || title.trim() === '') {
      res.status(400).json({ success: false, message: '`title` is required and must be a non-empty string' });
      return;
    }
    const task = await addTask(title.trim());
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ success: false, message: 'Failed to create task' });
  }
};

// PUT /tasks/:id
export const updateTaskHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400).json({ success: false, message: 'Invalid task ID format' });
      return;
    }

    const { title, completed } = req.body;

    if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
      res.status(400).json({ success: false, message: '`title` must be a non-empty string' });
      return;
    }
    if (completed !== undefined && typeof completed !== 'boolean') {
      res.status(400).json({ success: false, message: '`completed` must be a boolean' });
      return;
    }

    const updated = await updateTask(req.params.id, {
      title: title?.trim(),
      completed,
    });

    if (!updated) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }
    res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ success: false, message: 'Failed to update task' });
  }
};

// DELETE /tasks/:id
export const deleteTaskHandler = async (req: Request, res: Response): Promise<void> => {
  try {
    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      res.status(400).json({ success: false, message: 'Invalid task ID format' });
      return;
    }

    const deleted = await deleteTask(req.params.id);
    if (!deleted) {
      res.status(404).json({ success: false, message: 'Task not found' });
      return;
    }
    res.status(200).json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ success: false, message: 'Failed to delete task' });
  }
};
