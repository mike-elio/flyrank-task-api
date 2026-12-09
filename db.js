require('dotenv').config({ path: '.env.local' });

const { Pool } = require('pg');

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is missing');
}

const db = new Pool({
    connectionString: process.env.DATABASE_URL
});

module.exports = db;