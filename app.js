const express = require('express');
const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = 3000;

// DB connection
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/api', orderRoutes);

// Server start
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
