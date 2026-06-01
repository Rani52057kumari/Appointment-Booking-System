const express = require('express');
const connectDB = require('./config/db');
const dotenv = require('dotenv');

dotenv.config();
const app = express();

// Database Connection
connectDB();

// Body Parser Middleware (Zaroori hai!)
app.use(express.json());

// Basic Logger Middleware
app.use((req, res, next) => {
    console.log(`${req.method} request on ${req.url}`);
    next();
});

// Routes Links
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/appointments', require('./routes/appointmentRoutes'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));