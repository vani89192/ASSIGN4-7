const express = require('express');
const app = express();
const todosRouter = require('./routes/todos.routes');
const loggerMiddleware = require('./middleware/logger.middleware');

app.use(express.json());          // To parse JSON request bodies
app.use(loggerMiddleware);        // App-level middleware

app.use('/todos', todosRouter);   // Attach Todo router

app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000');
});
