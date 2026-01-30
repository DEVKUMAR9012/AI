// Storage utilities for localStorage operations

const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  DARK_MODE: 'darkMode',
  SIDEBAR_COLLAPSED: 'sidebarCollapsed',
  NOTES: 'notes',
  TASKS: 'tasks',
  EVENTS: 'events',
  RESOURCES: 'resources',
  AI_CHAT_HISTORY: 'aiChatHistory',
  LEARNING_PREFERENCES: 'learningPreferences',
};

// Generic storage functions
export const storage = {
  // Get item from localStorage
  get: (key, defaultValue = null) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  // Set item in localStorage
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error writing to localStorage:', error);
      return false;
    }
  },

  // Remove item from localStorage
  remove: (key) => {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  // Clear all localStorage
  clear: () => {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  },

  // Check if key exists
  exists: (key) => {
    try {
      return localStorage.getItem(key) !== null;
    } catch (error) {
      console.error('Error checking localStorage:', error);
      return false;
    }
  },
};

// Auth storage
export const authStorage = {
  getToken: () => storage.get(STORAGE_KEYS.TOKEN),
  setToken: (token) => storage.set(STORAGE_KEYS.TOKEN, token),
  removeToken: () => storage.remove(STORAGE_KEYS.TOKEN),
  hasToken: () => storage.exists(STORAGE_KEYS.TOKEN),

  getUser: () => storage.get(STORAGE_KEYS.USER),
  setUser: (user) => storage.set(STORAGE_KEYS.USER, user),
  removeUser: () => storage.remove(STORAGE_KEYS.USER),
};

// UI preferences storage
export const uiStorage = {
  getDarkMode: () => storage.get(STORAGE_KEYS.DARK_MODE, false),
  setDarkMode: (isDark) => storage.set(STORAGE_KEYS.DARK_MODE, isDark),
  
  getSidebarCollapsed: () => storage.get(STORAGE_KEYS.SIDEBAR_COLLAPSED, false),
  setSidebarCollapsed: (isCollapsed) => storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, isCollapsed),
};

// Notes storage
export const notesStorage = {
  getNotes: () => storage.get(STORAGE_KEYS.NOTES, []),
  setNotes: (notes) => storage.set(STORAGE_KEYS.NOTES, notes),
  addNote: (note) => {
    const notes = notesStorage.getNotes();
    const newNote = { ...note, id: Date.now().toString(), createdAt: new Date().toISOString() };
    notes.push(newNote);
    notesStorage.setNotes(notes);
    return newNote;
  },
  updateNote: (noteId, updates) => {
    const notes = notesStorage.getNotes();
    const index = notes.findIndex(note => note.id === noteId);
    if (index !== -1) {
      notes[index] = { ...notes[index], ...updates, updatedAt: new Date().toISOString() };
      notesStorage.setNotes(notes);
      return notes[index];
    }
    return null;
  },
  deleteNote: (noteId) => {
    const notes = notesStorage.getNotes();
    const filteredNotes = notes.filter(note => note.id !== noteId);
    notesStorage.setNotes(filteredNotes);
    return true;
  },
};

// Notes persistence with user-specific keys
export const persistence = {
  setNotes: (notes, userId = 'anonymous') => {
    try {
      const key = `notes_${userId}`;
      storage.set(key, notes);
      storage.set('notes_cache', notes);
    } catch (error) {
      console.error('Error saving notes to localStorage:', error);
    }
  },

  getNotes: (userId = 'anonymous') => {
    try {
      const key = `notes_${userId}`;
      const notes = storage.get(key, null);
      if (notes) {
        return notes;
      }
      const cache = storage.get('notes_cache', null);
      return cache || [];
    } catch (error) {
      console.error('Error loading notes from localStorage:', error);
      return [];
    }
  },

  clearNotes: (userId = 'anonymous') => {
    try {
      const key = `notes_${userId}`;
      storage.remove(key);
      storage.remove('notes_cache');
    } catch (error) {
      console.error('Error clearing notes from localStorage:', error);
    }
  },
};

// Tasks storage
export const tasksStorage = {
  getTasks: () => storage.get(STORAGE_KEYS.TASKS, []),
  setTasks: (tasks) => storage.set(STORAGE_KEYS.TASKS, tasks),
  addTask: (task) => {
    const tasks = tasksStorage.getTasks();
    const newTask = { ...task, id: Date.now().toString(), createdAt: new Date().toISOString() };
    tasks.push(newTask);
    tasksStorage.setTasks(tasks);
    return newTask;
  },
  updateTask: (taskId, updates) => {
    const tasks = tasksStorage.getTasks();
    const index = tasks.findIndex(task => task.id === taskId);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updates, updatedAt: new Date().toISOString() };
      tasksStorage.setTasks(tasks);
      return tasks[index];
    }
    return null;
  },
  deleteTask: (taskId) => {
    const tasks = tasksStorage.getTasks();
    const filteredTasks = tasks.filter(task => task.id !== taskId);
    tasksStorage.setTasks(filteredTasks);
    return true;
  },
  toggleTaskComplete: (taskId) => {
    const tasks = tasksStorage.getTasks();
    const index = tasks.findIndex(task => task.id === taskId);
    if (index !== -1) {
      tasks[index] = { 
        ...tasks[index], 
        completed: !tasks[index].completed, 
        completedAt: !tasks[index].completed ? new Date().toISOString() : null 
      };
      tasksStorage.setTasks(tasks);
      return tasks[index];
    }
    return null;
  },
};

// Events storage
export const eventsStorage = {
  getEvents: () => storage.get(STORAGE_KEYS.EVENTS, []),
  setEvents: (events) => storage.set(STORAGE_KEYS.EVENTS, events),
  addEvent: (event) => {
    const events = eventsStorage.getEvents();
    const newEvent = { ...event, id: Date.now().toString() };
    events.push(newEvent);
    eventsStorage.setEvents(events);
    return newEvent;
  },
  updateEvent: (eventId, updates) => {
    const events = eventsStorage.getEvents();
    const index = events.findIndex(event => event.id === eventId);
    if (index !== -1) {
      events[index] = { ...events[index], ...updates };
      eventsStorage.setEvents(events);
      return events[index];
    }
    return null;
  },
  deleteEvent: (eventId) => {
    const events = eventsStorage.getEvents();
    const filteredEvents = events.filter(event => event.id !== eventId);
    eventsStorage.setEvents(filteredEvents);
    return true;
  },
};

// Resources storage
export const resourcesStorage = {
  getResources: () => storage.get(STORAGE_KEYS.RESOURCES, []),
  setResources: (resources) => storage.set(STORAGE_KEYS.RESOURCES, resources),
  addResource: (resource) => {
    const resources = resourcesStorage.getResources();
    const newResource = { ...resource, id: Date.now().toString() };
    resources.push(newResource);
    resourcesStorage.setResources(resources);
    return newResource;
  },
  deleteResource: (resourceId) => {
    const resources = resourcesStorage.getResources();
    const filteredResources = resources.filter(resource => resource.id !== resourceId);
    resourcesStorage.setResources(filteredResources);
    return true;
  },
};

// AI Chat storage
export const aiChatStorage = {
  getChatHistory: () => storage.get(STORAGE_KEYS.AI_CHAT_HISTORY, []),
  setChatHistory: (history) => storage.set(STORAGE_KEYS.AI_CHAT_HISTORY, history),
  addMessage: (message) => {
    const history = aiChatStorage.getChatHistory();
    const newMessage = { ...message, timestamp: new Date().toISOString() };
    history.push(newMessage);
    // Keep only last 100 messages
    if (history.length > 100) {
      history.shift();
    }
    aiChatStorage.setChatHistory(history);
    return newMessage;
  },
  clearChatHistory: () => {
    storage.remove(STORAGE_KEYS.AI_CHAT_HISTORY);
    return true;
  },
};

// Learning preferences storage
export const learningStorage = {
  getPreferences: () => storage.get(STORAGE_KEYS.LEARNING_PREFERENCES, {
    preferredSubjects: [],
    difficultyLevel: 'intermediate',
    learningStyle: 'visual',
    notifications: true,
  }),
  setPreferences: (preferences) => storage.set(STORAGE_KEYS.LEARNING_PREFERENCES, preferences),
};

// Clear all user data (for logout)
export const clearUserData = () => {
  authStorage.removeToken();
  authStorage.removeUser();
  // Keep UI preferences but clear user-specific data
  notesStorage.setNotes([]);
  tasksStorage.setTasks([]);
  eventsStorage.setEvents([]);
  resourcesStorage.setResources([]);
  aiChatStorage.clearChatHistory();
};

export default storage;
