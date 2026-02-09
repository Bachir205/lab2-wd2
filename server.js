const express = require('express');
const app = express();
const tasks = require('./tasks');

app.use(express.json())

// GET /tasks?completed=true
// GET /tasks?priority=high
app.get('/tasks', (req, res) => {
    let result = tasks;
   
    if (req.query.completed) {
        result = result.filter(b =>
            b.completed.toLowerCase().includes(req.query.completed.toLowerCase())
        );
    }

    if (req.query.priority) {
        result = result.filter(b =>
            b.priority.toLowerCase().includes(req.query.priority.toLowerCase())
        );
    } //don't know yet how to adapt this part to my code

    res.json({
        success: true,
        count: result.length,
        data: result
    });
});     // Read



app.post('/tasks', (req, res) => {
    const { title, completed, priority } = req.body;

    // Basic validation
    if (!title || !completed) {
        return res.status(400).json({
            success: false,
            message: 'Title and completed required'
        });
    }

    const newTask = {
        id: tasks.length + 1,
        title,
        completed,
        priority: priority || new Date().getFullYear() //same problem
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        data: newTask
    });
});   // Create

app.put('/tasks/:id', (req, res) => {
    const { title, completed, priority } = req.body;

    // Must provide ALL fields
    if (!title || !completed || !priority) {
        return res.status(400).json({
            message: 'PUT requires all fields'
        });
    }

    // Replace completely
    tasks[index] = { id: taskId, title, completed, priority };
    res.json({ success: true, data: tasks[index] });
});  // Update (full)

app.patch('/tasks/:id', (req, res) => {
    // Only update provided fields
    const updates = req.body;
    const task = tasks.find(b => b.id === taskId);

    Object.assign(task, updates);
    res.json({ success: true, data: task });
}); // Update (partial)

app.delete('/tasks/:id', (req, res) => {
    const taskId = parseInt(req.params.id);
    const index = tasks.findIndex(b => b.id === taskId);

    if (index === -1) {
        return res.status(404).json({
            success: false,
            message: 'Task not found'
        });
    }

    tasks.splice(index, 1);

    res.status(204).send(); // 204 = No Content
    // Or return confirmation:
    // res.json({ success: true, message: 'Task deleted' });
}); // Delete

// Auth middleware
const requireAuth = (req, res, next) => {
    const token = req.headers['authorization'];

    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    if (token !== 'Bearer secret123') {
        return res.status(403).json({ message: 'Invalid token' });
    }

    next(); // Token valid, continue
};

// Public route
app.get('/tasks', (req, res) => {
    res.json({ data: tasks });
});

// Protected routes
app.post('/tasks', requireAuth, (req, res) => {
    // Only runs if requireAuth calls next()
});
  
app.delete('/tasks/:id', requireAuth, (req, res) => {
    // Also protected
});

app.listen(3000);