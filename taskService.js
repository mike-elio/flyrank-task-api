const repository = require('./postgresRepository.js');

function createError(message, status) {
    const error = new Error(message);
    error.status = status;
    return error;
}

function isObjectBody(body) {
    return body && typeof body === 'object'
        && !Array.isArray(body);
}

function validateId(id) {
    if (!Number.isInteger(id) ||
        id < 1 || id > 2147483647) {
        throw createError('Task not found', 404);
    }
}

// GET ALL
async function getAll() {
    return repository.getAll();
}

// GET BY ID
async function getById(id) {
    validateId(id);

    const task = await repository.getById(id);

    if (!task) {
        throw createError('Task not found', 404);
    }

    return task;
}

// CREATE
async function create(body) {
    const { title } = body || {};

    if (typeof title !== 'string' || !title.trim()) {
        throw createError(
            'title is required and must be a non-empty string',
            400
        );
    }

    return repository.create(title.trim());
}

// PUT
async function update(id, body) {
    await getById(id);

    if (!isObjectBody(body)) {
        throw createError(
            'Request body must be a JSON object', 400
        );
    }

    if (
        typeof body.title !== 'string' ||
        !body.title.trim() ||
        typeof body.done !== 'boolean'
    ) {
        throw createError(
            'PUT requires a non-empty title and a boolean done value',
            400
        );
    }

    const task = await repository.update(
        id,
        body.title.trim(),
        body.done
    );

    if (!task) {
        throw createError('Task not found', 404);
    }

    return task;
}

// PATCH
async function patch(id, body) {
    const existingTask = await getById(id);

    if (!isObjectBody(body)) {
        throw createError(
            'Request body must be a JSON object', 400
        );
    }

    const hasTitle = Object.hasOwn(body, 'title');
    const hasDone = Object.hasOwn(body, 'done');

    if (!hasTitle && !hasDone) {
        throw createError(
            'Provide a title and/or done field to update',
            400
        );
    }

    if (
        hasTitle &&
        (typeof body.title !== 'string' || !body.title.trim())
    ) {
        throw createError(
            'title must be a non-empty string', 400
        );
    }

    if (hasDone && typeof body.done !== 'boolean') {
        throw createError('done must be a boolean', 400);
    }

    const title = hasTitle
        ? body.title.trim()
        : existingTask.title;

    const done = hasDone
        ? body.done
        : existingTask.done;

    const task = await repository.update(id, title, done);

    if (!task) {
        throw createError('Task not found', 404);
    }

    return task;
}

// DELETE
async function remove(id) {
    validateId(id);

    const deleted = await repository.remove(id);

    if (!deleted) {
        throw createError('Task not found', 404);
    }

    return deleted;
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    patch,
    remove
};