const express = require('express');
const morgan = require('morgan');
const tasksRouter = require('./routes/tasks');

const app = express();

app.use(morgan('dev'));
app.use(express.json());

app.use('/api/tasks', tasksRouter);

// 404 for unknown routes
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ message: err.message || 'Internal Server Error' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Task API listening on port ${PORT}`);
});
