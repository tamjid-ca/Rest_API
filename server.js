const express = require('express');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Temporary in-memory database
let users = [
    {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        age: 25
    },
    {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        age: 28
    }
];

// ============================================
// GET /
// Check if the API is running
// ============================================
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'User API is running'
    });
});

// ============================================
// GET /users
// Get all users
// ============================================
app.get('/users', (req, res) => {
    res.status(200).json({
        success: true,
        count: users.length,
        users
    });
});

// ============================================
// GET /users/:id
// Get a single user
// ============================================
app.get('/users/:id', (req, res) => {
    const userId = Number(req.params.id);

    const user = users.find(user => user.id === userId);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    res.status(200).json({
        success: true,
        user
    });
});

// ============================================
// POST /users
// Create a new user
// ============================================
app.post('/users', (req, res) => {
    const { name, email, age } = req.body;

    // Basic validation
    if (!name || !email || !age) {
        return res.status(400).json({
            success: false,
            message: 'Name, email and age are required'
        });
    }

    // Check if email already exists
    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'Email already exists'
        });
    }

    // Create new user
    const newUser = {
        id: users.length + 1,
        name,
        email,
        age
    };

    users.push(newUser);

    res.status(201).json({
        success: true,
        message: 'User created successfully',
        user: newUser
    });
});

// ============================================
// PUT /users/:id
// Update an existing user
// ============================================
app.put('/users/:id', (req, res) => {
    const userId = Number(req.params.id);

    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    const { name, email, age } = req.body;

    if (!name || !email || !age) {
        return res.status(400).json({
            success: false,
            message: 'Name, email and age are required'
        });
    }

    users[userIndex] = {
        id: userId,
        name,
        email,
        age
    };

    res.status(200).json({
        success: true,
        message: 'User updated successfully',
        user: users[userIndex]
    });
});

// ============================================
// DELETE /users/:id
// Delete a user
// ============================================
app.delete('/users/:id', (req, res) => {
    const userId = Number(req.params.id);

    const userIndex = users.findIndex(user => user.id === userId);

    if (userIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'User not found'
        });
    }

    const deletedUser = users.splice(userIndex, 1);

    res.status(200).json({
        success: true,
        message: 'User deleted successfully',
        user: deletedUser[0]
    });
});

// ============================================
// Handle unknown routes
// ============================================
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found'
    });
});

// ============================================
// Start server
// ============================================
app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});