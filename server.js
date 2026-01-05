const express = require('express');
const app = express();

app.use(express.json());

let users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
];

// Get all users
app.get('/users', (req, res) => {
    return res.status(200).json(users);
});

// Get user by ID
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).send('User not found');
    }
    return res.status(200).json(user);
});

// Create new user
app.post('/users', (req, res) => {
    if (req.body.name && req.body.email) {
        const newUser = {
            id: users.length + 1,
            name: req.body.name,
            email: req.body.email
        };
        users.push(newUser);
        return res.status(201).json(newUser);
    } else {
        return res.status(400).send('Name and email fields are mandatory')
    }
});

// Update user
app.put('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).send('User not found');
    }
    if (req.body.name && req.body.email) {
        user.name = req.body.name;
        user.email = req.body.email;

        return res.status(201).json(user);
    } else {
        return res.status(400).send('Name and email fields are mandatory')
    }
});

// Delete user
app.delete('/users/:id', (req, res) => {
    const index = users.findIndex(u => u.id === parseInt(req.params.id));
    if (index != -1) {
        users.splice(index, 1);
        return res.status(200).send('User deleted');
    } else {
        return res.status(404).send('No user corresponding to the provided ID')
    }
});

// Search users
app.get('/search', (req, res) => {
    const query = req.query.q.toLowerCase();
    const results = users.filter(u =>
        u.name.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query)
    );
    return res.status(200).json(results);
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});