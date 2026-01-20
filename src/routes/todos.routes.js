const express = require('express');
const fs = require('fs');
const router = express.Router();
const rateLimiter = require('../middleware/rateLimiter.middleware');
const validateTodo = require('../middleware/validateTodo.middleware');

const DB_FILE = './src/db.json';

function readTodos() {
    return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function writeTodos(todos) {
    fs.writeFileSync(DB_FILE, JSON.stringify(todos, null, 2));
}

// Create Todo
router.post('/add', validateTodo, (req, res) => {
    const todos = readTodos();
    const newTodo = { id: Date.now(), title: req.body.title };
    todos.push(newTodo);
    writeTodos(todos);
    res.status(201).json(newTodo);
});

// Get All Todos (with rate limiter)
router.get('/', rateLimiter, (req, res) => {
    const todos = readTodos();
    res.json(todos);
});

// Get Single Todo
router.get('/:todoId', (req, res) => {
    const todos = readTodos();
    const todo = todos.find(t => t.id == req.params.todoId);
    res.json(todo || {});
});

// Update Todo
router.put('/update/:todoId', (req, res) => {
    const todos = readTodos();
    const index = todos.findIndex(t => t.id == req.params.todoId);
    if (index !== -1) {
        todos[index].title = req.body.title || todos[index].title;
        writeTodos(todos);
        return res.json(todos[index]);
    }
    res.status(404).json({ error: "Todo not found" });
});

// Delete Todo
router.delete('/delete/:todoId', (req, res) => {
    let todos = readTodos();
    todos = todos.filter(t => t.id != req.params.todoId);
    writeTodos(todos);
    res.json({ message: "Todo deleted successfully" });
});

module.exports = router;
