const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: parseInt(process.env.DB_PORT) || 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
};

let pool = null;
let isConnected = false;

async function initDatabase() {
    try {
        // 1. Initial connection without specifying DB to ensure DB exists
        const rootConn = await mysql.createConnection({
            host: dbConfig.host,
            user: dbConfig.user,
            password: dbConfig.password,
            port: dbConfig.port
        });

        const dbName = process.env.DB_NAME || 'dokan_manager_db';
        await rootConn.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
        await rootConn.end();

        // 2. Create Connection Pool with target DB
        pool = mysql.createPool({
            ...dbConfig,
            database: dbName
        });

        // 3. Auto Create Required Tables
        await pool.query(`
            CREATE TABLE IF NOT EXISTS products (
                id VARCHAR(50) PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                category VARCHAR(100) NOT NULL,
                buy_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                sell_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                stock INT NOT NULL DEFAULT 0,
                barcode VARCHAR(100) NOT NULL,
                props_text VARCHAR(255) DEFAULT '',
                imei_list JSON DEFAULT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS sales (
                id VARCHAR(50) PRIMARY KEY,
                customer VARCHAR(255) NOT NULL DEFAULT 'Cash Customer',
                date DATE NOT NULL,
                time VARCHAR(20) NOT NULL,
                subtotal DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                discount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                pay_method VARCHAR(50) NOT NULL DEFAULT 'Cash',
                items JSON NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS recharges (
                id VARCHAR(50) PRIMARY KEY,
                time VARCHAR(20) NOT NULL,
                type VARCHAR(100) NOT NULL,
                phone VARCHAR(20) NOT NULL,
                amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                commission DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS dues (
                id VARCHAR(50) PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                phone VARCHAR(20) NOT NULL,
                address VARCHAR(255) DEFAULT '',
                notes VARCHAR(255) DEFAULT '',
                amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS repairs (
                id VARCHAR(50) PRIMARY KEY,
                customer VARCHAR(255) NOT NULL,
                phone VARCHAR(20) NOT NULL,
                model VARCHAR(255) NOT NULL,
                passcode VARCHAR(100) DEFAULT '',
                problem TEXT NOT NULL,
                est_cost DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                advance DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                status VARCHAR(50) NOT NULL DEFAULT 'Pending',
                date DATE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS tradeins (
                id VARCHAR(50) PRIMARY KEY,
                date DATE NOT NULL,
                model VARCHAR(255) NOT NULL,
                imei VARCHAR(100) NOT NULL,
                seller_name VARCHAR(255) NOT NULL,
                seller_phone VARCHAR(20) NOT NULL,
                seller_nid VARCHAR(50) NOT NULL,
                price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                phone_condition VARCHAR(255) DEFAULT 'Used',
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS expenses (
                id VARCHAR(50) PRIMARY KEY,
                type VARCHAR(100) NOT NULL,
                amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
                note VARCHAR(255) DEFAULT '',
                date DATE NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        await pool.query(`
            CREATE TABLE IF NOT EXISTS settings (
                setting_key VARCHAR(100) PRIMARY KEY,
                setting_value JSON NOT NULL,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
        `);

        isConnected = true;
        console.log('✅ Connected to MySQL Database successfully & all tables initialized!');
    } catch (error) {
        isConnected = false;
        console.warn('⚠️ MySQL Database Connection Error:', error.message);
        console.warn('💡 App will operate with LocalStorage fallback mode.');
    }
}

function getPool() {
    return pool;
}

function isDbConnected() {
    return isConnected;
}

module.exports = {
    initDatabase,
    getPool,
    isDbConnected
};
