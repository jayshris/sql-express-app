const express = require('express');
const db = require('./config/database');

const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json());

// User routes
app.use('/users', userRoutes);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});