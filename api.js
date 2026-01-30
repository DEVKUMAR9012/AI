import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Add auth token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  login: (email, password) => api.post('/login', { email, password }),
  signup: (userData) => api.post('/signup', userData),
};

// User endpoints
export const userAPI = {
  getUsers: () => api.get('/users'),
  updateUser: (userId, userData) => api.put(`/users/${userId}`, userData),
  deleteUser: (userId) => api.delete(`/users/${userId}`),
  subscribe: (userId) => api.post('/subscribe', { userId }),
};

// AI Help endpoints
export const aiAPI = {
  getAIHelp: (question, context = {}) => api.post('/ai-help', { question, context }),
};

// Learning Activity endpoints
export const learningAPI = {
  getLearningActivity: () => api.get('/learning-activity'),
  updateLearningActivity: (activityData) => api.post('/learning-activity', activityData),
};

// Lectures endpoints
export const lecturesAPI = {
  getLectures: (params = {}) => api.get('/lectures', { params }),
  getLecture: (id) => api.get(`/lectures/${id}`),
};

// Notes endpoints
export const notesAPI = {
  getNotes: () => api.get('/notes'),
  createNote: (noteData) => api.post('/notes', noteData),
  updateNote: (noteId, noteData) => api.put(`/notes/${noteId}`, noteData),
  deleteNote: (noteId) => api.delete(`/notes/${noteId}`),
};

// Tasks endpoints
export const tasksAPI = {
  getTasks: () => api.get('/tasks'),
  createTask: (taskData) => api.post('/tasks', taskData),
  updateTask: (taskId, taskData) => api.put(`/tasks/${taskId}`, taskData),
  deleteTask: (taskId) => api.delete(`/tasks/${taskId}`),
};

// Calendar/Events endpoints
export const eventsAPI = {
  getEvents: () => api.get('/events'),
  createEvent: (eventData) => api.post('/events', eventData),
  updateEvent: (eventId, eventData) => api.put(`/events/${eventId}`, eventData),
  deleteEvent: (eventId) => api.delete(`/events/${eventId}`),
};

// Resources endpoints
export const resourcesAPI = {
  getResources: () => api.get('/resources'),
  uploadResource: (formData) => api.post('/resources', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteResource: (resourceId) => api.delete(`/resources/${resourceId}`),
};

// Health check
export const healthAPI = {
  healthCheck: () => api.get('/health'),
};

export default api;
