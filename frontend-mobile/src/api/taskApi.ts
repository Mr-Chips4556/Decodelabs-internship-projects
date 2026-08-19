import axios from 'axios';
import { Task, ApiResponse } from '../types/task';

const BASE_URL = 'http://192.168.0.104:3000';


const api = axios.create({
  baseURL: BASE_URL,
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export const fetchTasks = async (): Promise<Task[]> => {
  const { data } = await api.get<ApiResponse<Task[]>>('/tasks');
  return data.data;
};

export const fetchTaskById = async (id: string): Promise<Task> => {
  const { data } = await api.get<ApiResponse<Task>>(`/tasks/${id}`);
  return data.data;
};

export const createTask = async (title: string): Promise<Task> => {
  const { data } = await api.post<ApiResponse<Task>>('/tasks', { title });
  return data.data;
};

export const updateTask = async (
  id: string,
  updates: Partial<Pick<Task, 'title' | 'completed'>>
): Promise<Task> => {
  const { data } = await api.put<ApiResponse<Task>>(`/tasks/${id}`, updates);
  return data.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

export const checkApiHealth = async (): Promise<boolean> => {
  try {
    const { data } = await api.get('/');
    return data?.status === 'API is running';
  } catch {
    return false;
  }
};

export default api;
