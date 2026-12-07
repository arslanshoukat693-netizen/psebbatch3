
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Home Route
app.get('/', (req, res) => {
    res.send('Welcome to Node.js and Express!');
});

// About Route
app.get('/about', (req, res) => {
    res.send('This is the About Page');
});

// About Route
app.get('/signup', (req, res) => {
    res.send('This is the Signup Page');
});

// API Route
app.get('/api/users', (req, res) => {
    res.json([
        { id: 1, name: 'Ali' },
        { id: 2, name: 'Ahmed' },
        { id: 3, name: 'Usman' }
    ]);
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
