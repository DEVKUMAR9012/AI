import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../utils/api';
import { storage } from '../utils/storage';

const TasksContext = createContext();

export const useTasks = () => {
  const context = useContext(TasksContext);
  if (!context) {
    throw new Error('useTasks must be used within a TasksProvider');
  }
  return context;
};

export const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentTask, setCurrentTask] = useState(null);

  // Load tasks from localStorage on mount
  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Try to get tasks from API first
      const response = await api.get('/tasks');
      if (response.data) {
        setTasks(response.data);
        storage.setTasks(response.data);
      }
    } catch (err) {
      console.error('Failed to load tasks from API:', err);
      // Fallback to localStorage
      const cachedTasks = storage.getTasks();
      setTasks(cachedTasks);
    } finally {
      setLoading(false);
    }
  };

  const createTask = async (taskData) => {
    try {
      const response = await api.post('/tasks', taskData);
      const newTask = response.data;
      
      setTasks(prev => [newTask, ...prev]);
      storage.setTasks([newTask, ...tasks]);
      
      return { success: true, task: newTask };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const updateTask = async (taskId, updatedData) => {
    try {
      const response = await api.put(`/tasks/${taskId}`, updatedData);
      const updatedTask = response.data;
      
      setTasks(prev => prev.map(task => 
        task.id === taskId ? updatedTask : task
      ));
      storage.setTasks(tasks.map(task => 
        task.id === taskId ? updatedTask : task
      ));
      
      return { success: true, task: updatedTask };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await api.delete(`/tasks/${taskId}`);
      
      setTasks(prev => prev.filter(task => task.id !== taskId));
      storage.setTasks(tasks.filter(task => task.id !== taskId));
      
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    }
  };

  const toggleTaskComplete = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return { success: false, error: 'Task not found' };

    const updatedTask = { ...task, completed: !task.completed };
    return await updateTask(taskId, updatedTask);
  };

  const searchTasks = (query) => {
    if (!query.trim()) return tasks;
    
    const searchTerm = query.toLowerCase();
    return tasks.filter(task => 
      task.title.toLowerCase().includes(searchTerm) ||
      task.description.toLowerCase().includes(searchTerm) ||
      task.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  };

  const filterTasksByStatus = (status) => {
    if (!status) return tasks;
    return tasks.filter(task => {
      if (status === 'completed') return task.completed;
      if (status === 'pending') return !task.completed;
      if (status === 'overdue') return new Date(task.dueDate) < new Date() && !task.completed;
      return true;
    });
  };

  const filterTasksByPriority = (priority) => {
    if (!priority) return tasks;
    return tasks.filter(task => task.priority === priority);
  };

  const getTasksByDate = (date) => {
    return tasks.filter(task => {
      if (!task.dueDate) return false;
      const taskDate = new Date(task.dueDate);
      const targetDate = new Date(date);
      return taskDate.toDateString() === targetDate.toDateString();
    });
  };

  const getUpcomingTasks = (days = 7) => {
    const today = new Date();
    const futureDate = new Date();
    futureDate.setDate(today.getDate() + days);
    
    return tasks.filter(task => {
      if (!task.dueDate || task.completed) return false;
      const dueDate = new Date(task.dueDate);
      return dueDate >= today && dueDate <= futureDate;
    }).sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  };

  const getTaskStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter(task => 
      new Date(task.dueDate) < new Date() && !task.completed
    ).length;
    
    return { total, completed, pending, overdue };
  };

  const clearError = () => setError(null);

  const value = {
    tasks,
    loading,
    error,
    currentTask,
    createTask,
    updateTask,
    deleteTask,
    toggleTaskComplete,
    searchTasks,
    filterTasksByStatus,
    filterTasksByPriority,
    getTasksByDate,
    getUpcomingTasks,
    getTaskStats,
    setCurrentTask,
    loadTasks,
    clearError
  };

  return (
    <TasksContext.Provider value={value}>
      {children}
    </TasksContext.Provider>
  );
};