const db = require('./db');

function mapTask(row) {
    if (!row) return null;

    return {
        ...row,
        done: Boolean(row.done)
    };
}

// GET ALL
async function getAll() {
    const result = await db.query(
        'SELECT * FROM tasks ORDER BY id'
    );

    return result.rows.map(mapTask);
}

// GET BY ID
async function getById(id) {
    const result = await db.query(
        'SELECT * FROM tasks WHERE id = $1',
        [id]
    );

    return mapTask(result.rows[0]);
}

// CREATE
async function create(title) {
    const result = await db.query(
        `INSERT INTO tasks (title, done)
         VALUES ($1, $2)
         RETURNING *`,
        [title, 0]
    );

    return mapTask(result.rows[0]);
}

// UPDATE
async function update(id, title, done) {
    const result = await db.query(
        `UPDATE tasks
         SET title = $1, done = $2
         WHERE id = $3
         RETURNING *`,
        [title, done ? 1 : 0, id]
    );

    return mapTask(result.rows[0]);
}

// DELETE
async function remove(id) {
    const result = await db.query(
        'DELETE FROM tasks WHERE id = $1',
        [id]
    );

    return result.rowCount > 0;
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};