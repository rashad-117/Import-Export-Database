require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const { sequelize, models, seedAdmin } = require('./models');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static frontend
app.use(express.static(path.join(__dirname, 'public')));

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
