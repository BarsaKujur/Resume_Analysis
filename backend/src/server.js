require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure data directories exist
const dataDir = path.join(__dirname, '../data');
const resumesDir = path.join(dataDir, 'resumes');
const analysisDir = path.join(dataDir, 'analysis');

// Create directories if they don't exist
[dataDir, resumesDir, analysisDir].forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`Created directory: ${dir}`);
  }
});

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, resumesDir);
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`;
    cb(null, uniqueName);
  }
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx|txt/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    if (extname) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, DOCX, TXT files allowed'));
    }
  },
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

// Health check route (before other routes)
app.get('/health', (req, res) => {
  res.json({ 
    status: 'healthy', 
    database: process.env.USE_MONGODB === 'true' ? 'MongoDB' : 'File-based',
    timestamp: new Date().toISOString()
  });
});

// Initialize database
let db;
try {
  db = require('./config/database');
  console.log('Database module loaded');
} catch (error) {
  console.error('Failed to load database module:', error.message);
  process.exit(1);
}

// Import controllers (with error handling)
let resumeController, skillController, careerController, analyticsController;

try {
  resumeController = require('./controllers/resumeController');
  console.log('Resume controller loaded');
} catch (error) {
  console.error('Failed to load resume controller:', error.message);
}

try {
  skillController = require('./controllers/skillController');
  console.log('Skill controller loaded');
} catch (error) {
  console.error('Failed to load skill controller:', error.message);
}

try {
  careerController = require('./controllers/careerController');
  console.log('Career controller loaded');
} catch (error) {
  console.error('❌Failed to load career controller:', error.message);
}

try {
  analyticsController = require('./controllers/analyticsController');
  console.log('Analytics controller loaded');
} catch (error) {
  console.error('Failed to load analytics controller:', error.message);
}

// Routes (only add if controller exists)
if (resumeController) {
  app.post('/api/upload-resume', upload.single('resume'), resumeController.uploadResume);
  app.get('/api/user/:userId', resumeController.getUserProfile);
}

if (skillController) {
  app.post('/api/analyze-skills', skillController.analyzeSkills);
}

if (careerController) {
  app.post('/api/predict-career', careerController.predictCareer);
  app.post('/api/forecast-salary', careerController.forecastSalary);
  app.get('/api/recommendations/:userId', careerController.getRecommendations);
  app.get('/api/export/powerbi', careerController.exportPowerBI);
}

if (analyticsController) {
  app.get('/api/analytics/dashboard/:userId', analyticsController.getDashboardAnalytics);
}

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!', 
    message: err.message 
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

(async () => {
  try {
    await db.initialize();
    app.listen(PORT, () => {
      console.log('');
      console.log(`Server running on http://localhost:${PORT}`);
      console.log(`Database: ${process.env.USE_MONGODB === 'true' ? 'MongoDB' : 'File-based'}`);
      console.log('');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
})();

module.exports = app;