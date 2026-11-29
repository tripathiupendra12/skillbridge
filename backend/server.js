const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const fs = require('fs');
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads');

const app = express();

// Middleware
const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

const isAllowed = (origin) =>
  !origin ||
  allowedOrigins.includes(origin) ||
  /^https:\/\/skillbridge[a-z0-9-]*\.vercel\.app$/.test(origin);

app.use(
  cors({
   origin: (origin, callback) => callback(null, isAllowed(origin)),
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get('/', (req, res) => {
  res.send('SkillBridge API is running...');
});

app.get('/version', (req, res) => {
  res.json({ cors: 'v2' });
});

// Routes (uncomment as you build them)
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/resume', require('./routes/resumeRoutes'));
app.use('/api/analysis', require('./routes/analysisRoutes'));
app.use('/api/history', require('./routes/historyRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));