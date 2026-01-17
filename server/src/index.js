const express = require('express');
const cors = require('cors');
const { connectDB, sequelize } = require('./config/db');
const authRoutes = require('./routes/authRoutes');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/users', require('./routes/userRoutes'));
app.use('/matches', require('./routes/matchRoutes'));
app.use('/messages', require('./routes/messageRoutes'));

// Basic Route
app.get('/', (req, res) => {
    res.send('LinguaLink API is running');
});

// Database Connection & Sync
const startServer = async () => {
    await connectDB();
    try {
        await sequelize.sync();
        console.log('Database Synced');
    } catch (err) {
        console.error('Sync Error:', err);
    }

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
