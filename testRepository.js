const repository = require('./postgresRepository');
const db = require('./db');

async function main() {
    try {
        // GET ALL
        const tasks = await repository.getAll();
        console.log('GET ALL:', tasks);

        // CREATE
        const task = await repository.create('Test Task');
        console.log('CREATE:', task);

        // GET BY ID
        const found = await repository.getById(task.id);
        console.log('GET BY ID:', found);

        // UPDATE
        const updated = await repository.update(
            task.id,
            'Updated Task',
            true
        );
        console.log('UPDATE:', updated);

        // DELETE
        const deleted = await repository.remove(task.id);
        console.log('DELETE:', deleted);

        // VERIFY DELETE
        const removedTask = await repository.getById(task.id);
        console.log('VERIFY DELETE:', removedTask);

    } catch (error) {
        console.error(error.message);
    } finally {
        await db.end();
    }
}

main();