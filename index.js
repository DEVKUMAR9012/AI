const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware - Fix CORS to allow frontend access
app.use(cors());

app.use(express.json());

// Mock user data (in-memory) - Use let for mutability
let users = [
  { id: 1, email: 'student@university.edu', password: 'password123', name: 'John Doe', queries: 45, status: 'Active', subscribed: false },
  { id: 2, email: 'admin@university.edu', password: 'admin123', name: 'Admin User', queries: 120, status: 'Active', subscribed: false },
  { id: 3, email: 'jane@university.edu', password: 'password123', name: 'Jane Smith', queries: 32, status: 'Active', subscribed: false }
];

// Mock learning activity data
const learningActivity = [

  { day: 'Mon', hours: 3.5 },
  { day: 'Tue', hours: 4.2 },
  { day: 'Wed', hours: 2.8 },
  { day: 'Thu', hours: 5.1 },
  { day: 'Fri', hours: 3.9 },
  { day: 'Sat', hours: 2.5 },
  { day: 'Sun', hours: 1.8 }
];

// Mock lectures data
const lectures = [
  {
    id: 1,
    title: 'Introduction to Machine Learning',
    description: 'Learn the fundamentals of machine learning algorithms and their applications in real-world scenarios.',
    instructor: 'Dr. Sarah Johnson',
    duration: '45 minutes',
    subject: 'Computer Science',
    difficulty: 'Beginner',
    date: '2024-01-15',
    thumbnail: '🤖',
    videoUrl: 'https://example.com/video1',
    transcript: 'Welcome to this comprehensive introduction to machine learning...',
    tags: ['Machine Learning', 'AI', 'Data Science']
  },
  {
    id: 2,
    title: 'Advanced Calculus: Integration Techniques',
    description: 'Master advanced integration techniques including substitution, integration by parts, and partial fractions.',
    instructor: 'Prof. Michael Chen',
    duration: '60 minutes',
    subject: 'Mathematics',
    difficulty: 'Advanced',
    date: '2024-01-16',
    thumbnail: '📊',
    videoUrl: 'https://example.com/video2',
    transcript: 'Today we will explore advanced integration techniques...',
    tags: ['Calculus', 'Mathematics', 'Integration']
  },
  {
    id: 3,
    title: 'Literary Analysis: Shakespearean Drama',
    description: 'Deep dive into the themes, characters, and literary devices used in Shakespeare\'s greatest plays.',
    instructor: 'Dr. Emily Rodriguez',
    duration: '50 minutes',
    subject: 'Literature',
    difficulty: 'Intermediate',
    date: '2024-01-17',
    thumbnail: '📚',
    videoUrl: 'https://example.com/video3',
    transcript: 'Shakespearean drama represents the pinnacle of English literature...',
    tags: ['Literature', 'Shakespeare', 'Drama']
  },
  {
    id: 4,
    title: 'Quantum Physics Fundamentals',
    description: 'Explore the strange and fascinating world of quantum mechanics and its fundamental principles.',
    instructor: 'Dr. Robert Kim',
    duration: '55 minutes',
    subject: 'Physics',
    difficulty: 'Advanced',
    date: '2024-01-18',
    thumbnail: '⚛️',
    videoUrl: 'https://example.com/video4',
    transcript: 'Quantum physics challenges our classical understanding of reality...',
    tags: ['Physics', 'Quantum Mechanics', 'Science']
  },
  {
    id: 5,
    title: 'Web Development: React Fundamentals',
    description: 'Build modern web applications using React, including components, state management, and hooks.',
    instructor: 'Alex Thompson',
    duration: '40 minutes',
    subject: 'Computer Science',
    difficulty: 'Beginner',
    date: '2024-01-19',
    thumbnail: '💻',
    videoUrl: 'https://example.com/video5',
    transcript: 'React has revolutionized the way we build user interfaces...',
    tags: ['Web Development', 'React', 'JavaScript']
  },
  {
    id: 6,
    title: 'Organic Chemistry: Reaction Mechanisms',
    description: 'Understand the step-by-step mechanisms of organic chemical reactions and electron movement.',
    instructor: 'Dr. Lisa Wang',
    duration: '65 minutes',
    subject: 'Chemistry',
    difficulty: 'Intermediate',
    date: '2024-01-20',
    thumbnail: '🧪',
    videoUrl: 'https://example.com/video6',
    transcript: 'Organic reaction mechanisms are the foundation of understanding chemical transformations...',
    tags: ['Chemistry', 'Organic Chemistry', 'Reactions']
  }
];

// Mock notes data (in-memory shared between all users)
let notes = [
  {
    id: 1,
    title: 'Binary Trees Summary',
    subject: 'DSA',
    description: 'Quick revision notes for Binary Trees.',
    fileName: 'binary_trees.pdf',
    uploadedBy: 'System',
    uploadedAt: '2023-10-25'
  },
  {
    id: 2,
    title: 'SQL Joins Explained',
    subject: 'DBMS',
    description: 'Detailed explanation of inner, outer, left, and right joins.',
    fileName: 'sql_joins.docx',
    uploadedBy: 'System',
    uploadedAt: '2023-10-24'
  },
  {
    id: 3,
    title: 'OS Scheduling Algorithms',
    subject: 'OS',
    description: 'FCFS, SJF, Round Robin comparisons.',
    fileName: 'scheduling.pdf',
    uploadedBy: 'System',
    uploadedAt: '2023-10-23'
  }
];

// Routes

// Test endpoint
app.get('/', (req, res) => {
  res.json({ message: 'Academic Assistant API is running' });
});

// Login endpoint - Add validation
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  
  // Input validation
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email and password are required' 
    });
  }
  
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    // Increment queries for the user
    user.queries = (user.queries || 0) + 1;
    
    res.json({ 
      success: true, 
      user: { 
        id: user.id, 
        email: user.email, 
        name: user.name,
        queries: user.queries,
        isAdmin: user.email === 'admin@university.edu',
        subscribed: !!user.subscribed
      } 
    });
  } else {
    res.status(401).json({ 
      success: false, 
      message: 'Invalid email or password' 
    });
  }
});

// Signup endpoint - Add better validation
app.post('/api/signup', (req, res) => {
  const { name, email, password } = req.body;
  
  // Input validation
  if (!name || !email || !password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Name, email and password are required' 
    });
  }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ 
      success: false, 
      message: 'Please provide a valid email address' 
    });
  }
  
  // Password validation
  if (password.length < 6) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password must be at least 6 characters long' 
    });
  }
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(409).json({ 
      success: false, 
      message: 'User with this email already exists' 
    });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    email,
    password, // Note: In production, hash the password!
    name,
    queries: 0,
    status: 'Active',
    createdAt: new Date().toISOString()
  };
  
  users.push(newUser);
  
  res.status(201).json({ 
    success: true, 
    message: 'Account created successfully',
    user: { 
      id: newUser.id, 
      email: newUser.email, 
      name: newUser.name,
      queries: newUser.queries,
      isAdmin: false
    } 
  });
});

// AI Help endpoint - Add error handling and rate limiting simulation
app.post('/api/ai-help', (req, res) => {
  const { question } = req.body;
  
  // Input validation
  if (!question || typeof question !== 'string') {
    return res.status(400).json({ 
      success: false, 
      message: 'Question is required and must be a string' 
    });
  }
  
  if (question.trim().length < 3) {
    return res.status(400).json({ 
      success: false, 
      message: 'Question must be at least 3 characters long' 
    });
  }
  
  // Mock AI responses based on question keywords
  let response = '';
  const cleanQuestion = question.toLowerCase().trim();
  
  if (cleanQuestion.includes('homework') || cleanQuestion.includes('assignment')) {
    response = 'I can help you with your homework! Start by breaking down the problem into smaller parts. Review your class notes and textbook chapters related to the topic. If you\'re stuck on a specific concept, try explaining it in your own words or working through similar examples.';
  } else if (cleanQuestion.includes('exam') || cleanQuestion.includes('test')) {
    response = 'For exam preparation, I recommend creating a study schedule, reviewing past assignments and quizzes, forming study groups, and practicing with sample questions. Focus on understanding key concepts rather than memorization. Make sure to get adequate rest before the exam!';
  } else if (cleanQuestion.includes('project') || cleanQuestion.includes('research')) {
    response = 'Great question about your project! Begin by clearly defining your research question or project goals. Create an outline, gather relevant resources, and set milestones. Don\'t hesitate to seek feedback from your professor or peers throughout the process.';
  } else if (cleanQuestion.includes('grade') || cleanQuestion.includes('score')) {
    response = 'To improve your grades, focus on consistent study habits, attend all classes, participate actively, and seek help when needed. Review your graded assignments to understand where you can improve.';
  } else if (cleanQuestion.includes('time') || cleanQuestion.includes('manage')) {
    response = 'Time management is crucial for academic success. Use a planner, prioritize tasks, break large projects into smaller steps, and avoid procrastination. Remember to schedule breaks and maintain a healthy work-life balance.';
  } else {
    response = `That's an interesting question about "${question.substring(0, 50)}...". Based on your query, I recommend reviewing the course materials, consulting your professor during office hours, and exploring additional resources in the library or online. Remember to take notes and organize your learning materials systematically.`;
  }
  
  res.json({ 
    success: true, 
    response: response,
    timestamp: new Date().toISOString(),
    questionLength: question.length
  });
});

// Get learning activity data
app.get('/api/learning-activity', (req, res) => {
  // Simulate slight data variation
  const randomizedData = learningActivity.map(day => ({
    ...day,
    hours: day.hours + (Math.random() * 0.5 - 0.25) // Add small random variation
  }));
  
  res.json({ 
    success: true, 
    data: randomizedData,
    lastUpdated: new Date().toISOString()
  });
});

// Get all users (for admin panel) - Add authentication middleware in production
app.get('/api/users', (req, res) => {
  // Return users without passwords
  const safeUsers = users.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    queries: u.queries,
    status: u.status,
    createdAt: u.createdAt || 'Unknown'
  }));
  
  res.json({ 
    success: true, 
    users: safeUsers,
    totalUsers: users.length,
    activeUsers: users.filter(u => u.status === 'Active').length
  });
});

// Activate subscription for a user (mock)
app.post('/api/subscribe', (req, res) => {
  const { userId } = req.body || {};
  if (!userId) {
    return res.status(400).json({ success: false, message: 'userId is required' });
  }
  const user = users.find(u => u.id === parseInt(userId, 10));
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  user.subscribed = true;
  res.json({
    success: true,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      queries: user.queries,
      isAdmin: user.email === 'admin@university.edu',
      subscribed: true
    }
  });
});

// Get all lectures
app.get('/api/lectures', (req, res) => {
  const { subject, difficulty, search } = req.query;
  
  let filteredLectures = [...lectures];
  
  // Filter by subject
  if (subject && subject !== 'all') {
    filteredLectures = filteredLectures.filter(lecture => 
      lecture.subject.toLowerCase() === subject.toLowerCase()
    );
  }
  
  // Filter by difficulty
  if (difficulty && difficulty !== 'all') {
    filteredLectures = filteredLectures.filter(lecture => 
      lecture.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }
  
  // Search by title or description
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredLectures = filteredLectures.filter(lecture => 
      lecture.title.toLowerCase().includes(searchTerm) ||
      lecture.description.toLowerCase().includes(searchTerm) ||
      lecture.instructor.toLowerCase().includes(searchTerm) ||
      lecture.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }
  
  res.json({ 
    success: true, 
    lectures: filteredLectures,
    totalCount: filteredLectures.length,
    subjects: [...new Set(lectures.map(l => l.subject))],
    difficulties: ['Beginner', 'Intermediate', 'Advanced']
  });
});

// Get single lecture by ID
app.get('/api/lectures/:id', (req, res) => {
  const { id } = req.params;
  const lecture = lectures.find(l => l.id === parseInt(id));
  
  if (!lecture) {
    return res.status(404).json({ 
      success: false, 
      message: 'Lecture not found' 
    });
  }
  
  res.json({ 
    success: true, 
    lecture
  });
});

// Notes endpoints (in-memory, shared for all users)
app.get('/api/notes', (req, res) => {
  res.json(notes);
});

app.post('/api/notes', (req, res) => {
  const { title, subject, description, fileName, uploadedBy } = req.body || {};

  if (!title || !fileName) {
    return res.status(400).json({
      message: 'Title and file name are required'
    });
  }

  const newNote = {
    id: notes.length > 0 ? Math.max(...notes.map(n => n.id)) + 1 : 1,
    title,
    subject: subject || '',
    description: description || '',
    fileName,
    uploadedBy: uploadedBy || 'Unknown',
    uploadedAt: new Date().toISOString().split('T')[0]
  };

  notes = [newNote, ...notes];
  res.status(201).json(newNote);
});

app.put('/api/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id, 10);
  const index = notes.findIndex(note => note.id === noteId);

  if (index === -1) {
    return res.status(404).json({ message: 'Note not found' });
  }

  const updatedNote = {
    ...notes[index],
    ...req.body,
    id: notes[index].id
  };

  notes[index] = updatedNote;
  res.json(updatedNote);
});

app.delete('/api/notes/:id', (req, res) => {
  const noteId = parseInt(req.params.id, 10);
  const index = notes.findIndex(note => note.id === noteId);

  if (index === -1) {
    return res.status(404).json({ message: 'Note not found' });
  }

  notes = notes.filter(note => note.id !== noteId);
  res.status(204).send();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    usersCount: users.length,
    uptime: process.uptime()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'API endpoint not found' 
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    message: 'Something went wrong!',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

// Start server with better error handling
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📚 API Endpoints:`);
  console.log(`   POST /api/login`);
  console.log(`   POST /api/signup`);
  console.log(`   POST /api/ai-help`);
  console.log(`   GET  /api/learning-activity`);
  console.log(`   GET  /api/users`);
  console.log(`   GET  /api/lectures`);
  console.log(`   GET  /api/lectures/:id`);
  console.log(`   GET  /api/health`);
}).on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`❌ Port ${PORT} is already in use. Please try a different port.`);
  } else {
    console.error(`❌ Server error: ${err.message}`);
  }
  process.exit(1);
});
