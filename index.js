const express = require('express');
const app = express();
const homeRoutes = require('./routes/homeRoutes');
const taskRoutes = require('./routes/taskRoutes');
const myLogger = require('./middlewares/logger');
const authRoutes = require('./routes/authRoutes');
const mongoose = require('mongoose');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect('mongodb://localhost:27017/todoDB')
    .then(() => console.log('Connected to MongoDB successfully'))
    .catch((err) => console.error('Database connection error:', err));

app.use('/', homeRoutes);
app.use('/api', taskRoutes);
app.use('/auth', authRoutes);

const PORT = 8001;
app.listen(PORT, () => {
  console.log(`  http://localhost:${PORT}`);
});