const { Client } = require('pg');
const dotenv = require('dotenv');
dotenv.config();

async function test() {
    const c = new Client({
        host: process.env.DB_HOST || 'localhost',
        port: parseInt(process.env.DB_PORT) || 5432,
        user: process.env.DB_USER || 'postgres',
        password: process.env.DB_PASSWORD || '123456',
        database: 'postgres'
    });
    await c.connect();
    const res = await c.query('SELECT $1::text as val', ['test_success']);
    console.log('Test result:', res.rows);
    await c.end();
}

test().catch(err => {
    console.error('Test error:', err);
    process.exit(1);
});
