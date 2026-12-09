const express = require('express');
const service = require('./taskService');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// HOME
app.get('/', (req, res) => {
    res.json({
        name: 'Task API',
        version: '1.0',
        endpoints: ['/tasks']
    });
});

// HEALTH
app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
});

// GET ALL
app.get('/tasks', async (req, res) => {
    const tasks = await service.getAll();
    res.json(tasks);
});

// GET BY ID
app.get('/tasks/:id', async (req, res) => {
    const id = Number(req.params.id);
    const task = await service.getById(id);
    res.json(task);
});

// CREATE
app.post('/tasks', async (req, res) => {
    const task = await service.create(req.body);
    res.status(201).json(task);
});

// PUT
app.put('/tasks/:id', async (req, res) => {
    const id = Number(req.params.id);
    const task = await service.update(id, req.body);
    res.json(task);
});

// PATCH
app.patch('/tasks/:id', async (req, res) => {
    const id = Number(req.params.id);
    const task = await service.patch(id, req.body);
    res.json(task);
});

// DELETE
app.delete('/tasks/:id', async (req, res) => {
    const id = Number(req.params.id);
    await service.remove(id);
    res.status(204).end();
});
// ROUTE NOT FOUND
app.use((req, res) => {
    res.status(404).json({
        error: 'Route not found'
    });
});



// GLOBAL ERROR HANDLER
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    if (
        error instanceof SyntaxError &&
        error.status === 400 &&
        'body' in error
    ) {
        return res.status(400).json({
            error: 'Request body must contain valid JSON'
        });
    }

    if ([400, 404].includes(error.status)) {
        return res.status(error.status).json({
            error: error.message
        });
    }

    console.error(error);

    res.status(500).json({
        error: 'Internal Server Error'
    });
});

// START SERVER
app.listen(port, () => {
    console.log(`Task API listening at http://localhost:${port}`);
});