require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const { sequelize, models, seedAdmin } = require('../database');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve dashboard as root and static frontend assets
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'dashboard.html'));
});
// Ensure direct requests to /dashboard.html resolve correctly
app.get('/dashboard.html', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'public', 'dashboard.html'));
});
app.use(express.static(path.join(__dirname, '..', 'frontend', 'public')));

// Auth and API routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api', require('./routes/api'));
app.use('/api/export', require('./routes/export'));

const PORT = process.env.PORT || 3000;

async function start(){
  await sequelize.authenticate();
  await sequelize.sync({ alter: true });
  await seedAdmin();
  app.listen(PORT, ()=> console.log(`Server running on http://localhost:${PORT}`));
}

start().catch(err=>{
  console.error('Failed to start server', err);
});
