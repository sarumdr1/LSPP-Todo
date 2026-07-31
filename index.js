const express = require('express');
// require('dotenv').config();
const connectDB = require('./config/db');
const todoRoutes = require('./routes/todo.routes');

const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api/todos', todoRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong on the server' });
});


// const PORT = process.env.PORT || 3000;
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {  
      res.send('Welcome to the Todo API! Use /api/todos to manage your todos.');
});