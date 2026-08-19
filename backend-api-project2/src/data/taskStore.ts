import { Task } from '../models/Task';

export const getAllTasks = async () => {
  return await Task.find().sort({ createdAt: -1 }); // Sort by newest first
};

export const addTask = async (title: string) => {
  const newTask = new Task({
    title,
    completed: false
  });
  return await newTask.save();
};

export const getTaskById = async (id: string) => {
  return await Task.findById(id);
};

export const updateTask = async (
  id: string,
  updates: { title?: string; completed?: boolean }
) => {
  return await Task.findByIdAndUpdate(
    id,
    updates,
    { new: true, runValidators: true } // Return updated document and run validation
  );
};

export const deleteTask = async (id: string): Promise<boolean> => {
  const result = await Task.findByIdAndDelete(id);
  return result !== null;
};

