const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
let mysql = null;
let pg = null;

try { mysql = require('mysql2/promise'); } catch(e) {}
try { pg = require('pg'); } catch(e) {}

dotenv.config();

const dbType = (process.env.DB_TYPE || 'postgres').toLowerCase();

// Database connection config
const config = {
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || (dbType === 'postgres' ? 'postgres' : 'root'),
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'dokan_manager_db',
    port: parseInt(process.env.DB_PORT) || (dbType === 'postgres' ? 5432 : 3306)
};

let rawPool = null;
let wrappedPool = null;
let isConnected = false;
let activeEngine = 'localstorage';

/**
 * Transforms a MySQL-style query (with ? parameter placeholders and optional ON DUPLICATE KEY UPDATE)
 * into a PostgreSQL-compatible query with $1, $2... placeholders and proper ON CONFLICT clauses.
 */
function adaptSqlForPostgres(sql, params = []) {
    let text = sql.trim();

    // 1. Convert ON DUPLICATE KEY UPDATE for known tables
    if (/ON\s+DUPLICATE\s+KEY\s+UPDATE/i.test(text)) {
        if (/INSERT\s+INTO\s+products/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET tenant_id = EXCLUDED.tenant_id, name = EXCLUDED.name, category = EXCLUDED.category, buy_price = EXCLUDED.buy_price, sell_price = EXCLUDED.sell_price, stock = EXCLUDED.stock, barcode = EXCLUDED.barcode, props_text = EXCLUDED.props_text, imei_list = EXCLUDED.imei_list');
        } else if (/INSERT\s+INTO\s+sales/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET customer = EXCLUDED.customer, date = EXCLUDED.date, time = EXCLUDED.time, subtotal = EXCLUDED.subtotal, discount = EXCLUDED.discount, total = EXCLUDED.total, pay_method = EXCLUDED.pay_method, items = EXCLUDED.items');
        } else if (/INSERT\s+INTO\s+dues/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET tenant_id = EXCLUDED.tenant_id, name = EXCLUDED.name, phone = EXCLUDED.phone, address = EXCLUDED.address, notes = EXCLUDED.notes, amount = EXCLUDED.amount, history = EXCLUDED.history');
        } else if (/INSERT\s+INTO\s+repairs/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET tenant_id = EXCLUDED.tenant_id, status = EXCLUDED.status, advance = EXCLUDED.advance');
        } else if (/INSERT\s+INTO\s+settings/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (setting_key) DO UPDATE SET tenant_id = EXCLUDED.tenant_id, setting_value = EXCLUDED.setting_value, updated_at = NOW()');
        } else if (/INSERT\s+INTO\s+tenant_module_permissions/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (tenant_id) DO UPDATE SET modules = EXCLUDED.modules, updated_at = NOW()');
        } else if (/INSERT\s+INTO\s+roles/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description');
        } else if (/INSERT\s+INTO\s+permissions/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (permission_key) DO UPDATE SET label = EXCLUDED.label, category = EXCLUDED.category');
        } else if (/INSERT\s+INTO\s+tenants/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET shop_name = EXCLUDED.shop_name, domain = EXCLUDED.domain, plan_type = EXCLUDED.plan_type, status = EXCLUDED.status');
        } else if (/INSERT\s+INTO\s+users/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (id) DO UPDATE SET full_name = EXCLUDED.full_name, phone = EXCLUDED.phone, password_hash = EXCLUDED.password_hash, is_active = EXCLUDED.is_active');
        } else if (/INSERT\s+INTO\s+user_roles/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (user_id, role_id) DO NOTHING');
        } else if (/INSERT\s+INTO\s+role_permissions/i.test(text)) {
            text = text.replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE[\s\S]*$/i,
                'ON CONFLICT (role_id, permission_key) DO NOTHING');
        }
    }

    // 2. Convert ? parameter placeholders to $1, $2, $3...
    let paramIndex = 1;
    let adaptedText = '';
    let inSingleQuote = false;
    let inDoubleQuote = false;

    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        if (char === "'" && !inDoubleQuote) {
            inSingleQuote = !inSingleQuote;
            adaptedText += char;
        } else if (char === '"' && !inSingleQuote) {
            inDoubleQuote = !inDoubleQuote;
            adaptedText += char;
        } else if (char === '?' && !inSingleQuote && !inDoubleQuote) {
            adaptedText += `$${paramIndex}`;
            paramIndex++;
        } else {
            adaptedText += char;
        }
    }

    // Slice params if caller supplied extra params for removed ON DUPLICATE KEY UPDATE clause
    const finalParams = params.slice(0, paramIndex - 1);
    return { text: adaptedText, params: finalParams };
}

/**
 * Creates a unified query wrapper around PostgreSQL pg.Pool
 * so that callers can use `const [rows] = await pool.query(sql, params)` interchangeably.
 */
function createPgPoolWrapper(pgPool) {
    return {
        rawPool: pgPool,
        async query(sql, params = []) {
            if (typeof sql !== 'string') {
                return pgPool.query(sql, params);
            }

            const { text, params: adaptedParams } = adaptSqlForPostgres(sql, params);
            const res = await pgPool.query(text, adaptedParams);

            const rows = res.rows || [];
            // Create a MySQL-compatible return object [rows, fields]
            const resultTuple = [rows, res.fields || []];
            resultTuple.rows = rows;
            resultTuple.rowCount = res.rowCount;
            resultTuple.fields = res.fields || [];
            return resultTuple;
        },
        async end() {
            return pgPool.end();
        }
    };
}

async function seedDefaultData(pool) {
    try {
        const tenantId = 'tenant-demo-001';
        
        // 1. Seed Tenant
        await pool.query(
            `INSERT INTO tenants (id, shop_name, domain, plan_type, status)
             VALUES ($1, $2, $3, $4, $5)
             ON CONFLICT (id) DO UPDATE SET shop_name = EXCLUDED.shop_name`,
            [tenantId, 'লাকী টেলিকম (Demo Dokan)', 'demo.dokan.local', 'pro', 'active']
        );

        // 2. Seed Permissions
        const permissions = [
            ['products:read', 'View Products', 'inventory'],
            ['products:create', 'Create Products', 'inventory'],
            ['products:update', 'Update Products', 'inventory'],
            ['products:delete', 'Delete Products', 'inventory'],
            ['sales:read', 'View Sales', 'sales'],
            ['sales:create', 'Create Sales', 'sales'],
            ['sales:refund', 'Refund Sales', 'sales'],
            ['recharges:read', 'View Recharge Entries', 'finance'],
            ['recharges:create', 'Create Recharge Entries', 'finance'],
            ['dues:read', 'View Due Ledger', 'finance'],
            ['dues:create', 'Create Due Entries', 'finance'],
            ['dues:collect', 'Collect Due Payments', 'finance'],
            ['repairs:read', 'View Repair Jobs', 'repair'],
            ['repairs:create', 'Create Repair Jobs', 'repair'],
            ['repairs:update', 'Update Repair Status', 'repair'],
            ['tradeins:read', 'View Trade-In Records', 'tradein'],
            ['tradeins:create', 'Create Trade-In Records', 'tradein'],
            ['reports:view', 'View Reports', 'reports'],
            ['settings:read', 'Read Settings', 'settings'],
            ['settings:manage', 'Manage Settings', 'settings'],
            ['users:read', 'View Users', 'admin'],
            ['users:create', 'Create Users', 'admin'],
            ['users:update', 'Update Users', 'admin'],
            ['users:delete', 'Delete Users', 'admin'],
            ['tenants:read', 'View Tenants', 'platform'],
            ['tenants:manage', 'Manage Tenants', 'platform']
        ];

        for (const [key, label, cat] of permissions) {
            await pool.query(
                `INSERT INTO permissions (permission_key, label, category)
                 VALUES ($1, $2, $3)
                 ON CONFLICT (permission_key) DO UPDATE SET label = EXCLUDED.label, category = EXCLUDED.category`,
                [key, label, cat]
            );
        }

        // 3. Seed Roles & Role Permissions
        const roleMap = {
            tenant_admin: 'Tenant Admin',
            manager: 'Manager',
            cashier: 'Cashier',
            inventory_manager: 'Inventory Manager',
            repair_technician: 'Repair Technician',
            viewer: 'Viewer'
        };

        const permissionsForRole = {
            tenant_admin: permissions.map(p => p[0]),
            manager: ['products:read','products:create','products:update','sales:read','sales:create','recharges:read','recharges:create','dues:read','dues:create','repairs:read','repairs:create','repairs:update','tradeins:read','tradeins:create','reports:view'],
            cashier: ['products:read','sales:read','sales:create','dues:read','reports:view'],
            inventory_manager: ['products:read','products:create','products:update','reports:view'],
            repair_technician: ['repairs:read','repairs:update','reports:view'],
            viewer: ['products:read','sales:read','dues:read','repairs:read','reports:view']
        };

        for (const roleKey of Object.keys(roleMap)) {
            const roleId = `${roleKey}-${tenantId}`;
            const roleName = roleMap[roleKey];
            await pool.query(
                `INSERT INTO roles (id, tenant_id, name, description, is_system)
                 VALUES ($1, $2, $3, $4, $5)
                 ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name`,
                [roleId, tenantId, roleName, `${roleName} access role`, true]
            );

            for (const perm of permissionsForRole[roleKey] || []) {
                await pool.query(
                    `INSERT INTO role_permissions (role_id, permission_key)
                     VALUES ($1, $2)
                     ON CONFLICT (role_id, permission_key) DO NOTHING`,
                    [roleId, perm]
                );
            }
        }

        // 4. Seed Default Admin User
        const adminEmail = 'owner@dokan.local';
        const hashed = await bcrypt.hash('admin123', 10);
        const adminUserId = 'user-demo-owner';

        await pool.query(
            `INSERT INTO users (id, tenant_id, full_name, email, phone, password_hash, is_active)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             ON CONFLICT (id) DO UPDATE SET password_hash = EXCLUDED.password_hash`,
            [adminUserId, tenantId, 'Shop Owner', adminEmail, '01700000000', hashed, true]
        );

        const adminRoleId = `tenant_admin-${tenantId}`;
        await pool.query(
            `INSERT INTO user_roles (user_id, role_id)
             VALUES ($1, $2)
             ON CONFLICT (user_id, role_id) DO NOTHING`,
            [adminUserId, adminRoleId]
        );

        // 5. Seed default shop settings if not existing
        const defaultSettings = {
            shopName: 'লাকী টেলিকম',
            shopTagline: 'মোবাইল সেলস, সার্ভিসিং ও এক্সেসরিজ',
            shopPhone: '01700-000000',
            shopAddress: 'মেইন রোড, বাজার',
            taxRate: 0,
            currency: '৳'
        };
        await pool.query(
            `INSERT INTO settings (setting_key, tenant_id, setting_value)
             VALUES ($1, $2, $3::jsonb)
             ON CONFLICT (setting_key) DO NOTHING`,
            ['app_settings', tenantId, JSON.stringify(defaultSettings)]
        );

        console.log('✅ PostgreSQL Schema & Default RBAC Data Initialized Successfully.');
    } catch (err) {
        console.warn('⚠️ Seeding warning:', err.message);
    }
}

async function initDatabase() {
    if (dbType === 'postgres' && pg) {
        try {
            // 1. Connect to Postgres root/postgres DB to check/create target database
            const rootClient = new pg.Client({
                host: config.host,
                user: config.user,
                password: config.password,
                port: config.port,
                database: 'postgres'
            });
            await rootClient.connect();
            
            const res = await rootClient.query(`SELECT 1 FROM pg_database WHERE datname = $1`, [config.database]);
            if (res.rowCount === 0) {
                await rootClient.query(`CREATE DATABASE "${config.database}"`);
                console.log(`✅ Created PostgreSQL Database: ${config.database}`);
            }
            await rootClient.end();

            // 2. Create PostgreSQL Pool to target database
            rawPool = new pg.Pool({
                host: config.host,
                user: config.user,
                password: config.password,
                database: config.database,
                port: config.port,
                max: 20
            });

            // Test pool connection
            const client = await rawPool.connect();
            client.release();

            // 3. Create all tables in PostgreSQL
            await rawPool.query(`
                CREATE TABLE IF NOT EXISTS tenants (
                    id VARCHAR(50) PRIMARY KEY,
                    shop_name VARCHAR(255) NOT NULL,
                    domain VARCHAR(100),
                    plan_type VARCHAR(50) DEFAULT 'basic',
                    status VARCHAR(20) DEFAULT 'active',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS products (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    name VARCHAR(255) NOT NULL,
                    category VARCHAR(100) NOT NULL,
                    buy_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    sell_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    stock INT NOT NULL DEFAULT 0,
                    barcode VARCHAR(100) NOT NULL,
                    props_text VARCHAR(255) DEFAULT '',
                    imei_list JSONB DEFAULT '[]'::jsonb,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS sales (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    customer VARCHAR(255) NOT NULL DEFAULT 'Cash Customer',
                    date DATE NOT NULL,
                    time VARCHAR(20) NOT NULL,
                    subtotal DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    discount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    pay_method VARCHAR(50) NOT NULL DEFAULT 'Cash',
                    items JSONB NOT NULL DEFAULT '[]'::jsonb,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS recharges (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    time VARCHAR(20) NOT NULL,
                    type VARCHAR(100) NOT NULL,
                    phone VARCHAR(20) NOT NULL,
                    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    commission DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS dues (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    name VARCHAR(255) NOT NULL,
                    phone VARCHAR(20) NOT NULL,
                    address VARCHAR(255) DEFAULT '',
                    notes VARCHAR(255) DEFAULT '',
                    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    history JSONB DEFAULT '[]'::jsonb,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS repairs (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    customer VARCHAR(255) NOT NULL,
                    phone VARCHAR(20) NOT NULL,
                    model VARCHAR(255) NOT NULL,
                    passcode VARCHAR(100) DEFAULT '',
                    problem TEXT NOT NULL,
                    est_cost DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    advance DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    status VARCHAR(50) NOT NULL DEFAULT 'Pending',
                    date DATE NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS tradeins (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    date DATE NOT NULL,
                    model VARCHAR(255) NOT NULL,
                    imei VARCHAR(100) NOT NULL,
                    seller_name VARCHAR(255) NOT NULL,
                    seller_phone VARCHAR(20) NOT NULL,
                    seller_nid VARCHAR(50) NOT NULL,
                    price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    phone_condition VARCHAR(255) DEFAULT 'Used',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS expenses (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    type VARCHAR(100) NOT NULL,
                    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    note VARCHAR(255) DEFAULT '',
                    date DATE NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS settings (
                    setting_key VARCHAR(100) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    setting_value JSONB NOT NULL,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS tenant_module_permissions (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL UNIQUE,
                    modules JSONB NOT NULL DEFAULT '{}'::jsonb,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS users (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL,
                    full_name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) NOT NULL UNIQUE,
                    phone VARCHAR(50),
                    password_hash VARCHAR(255) NOT NULL,
                    is_active BOOLEAN DEFAULT TRUE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS roles (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL,
                    name VARCHAR(100) NOT NULL,
                    description TEXT,
                    is_system BOOLEAN DEFAULT FALSE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    UNIQUE (tenant_id, name)
                );

                CREATE TABLE IF NOT EXISTS permissions (
                    permission_key VARCHAR(100) PRIMARY KEY,
                    label VARCHAR(200) NOT NULL,
                    category VARCHAR(100) NOT NULL
                );

                CREATE TABLE IF NOT EXISTS role_permissions (
                    role_id VARCHAR(50) NOT NULL,
                    permission_key VARCHAR(100) NOT NULL,
                    PRIMARY KEY (role_id, permission_key)
                );

                CREATE TABLE IF NOT EXISTS user_roles (
                    user_id VARCHAR(50) NOT NULL,
                    role_id VARCHAR(50) NOT NULL,
                    PRIMARY KEY (user_id, role_id)
                );

                CREATE TABLE IF NOT EXISTS sessions (
                    id VARCHAR(50) PRIMARY KEY,
                    user_id VARCHAR(50) NOT NULL,
                    tenant_id VARCHAR(50) NOT NULL,
                    token_hash VARCHAR(255) NOT NULL,
                    expires_at TIMESTAMP NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS audit_logs (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL,
                    user_id VARCHAR(50),
                    action VARCHAR(200) NOT NULL,
                    resource VARCHAR(200) NOT NULL,
                    resource_id VARCHAR(100),
                    metadata JSONB,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `);

            wrappedPool = createPgPoolWrapper(rawPool);
            isConnected = true;
            activeEngine = 'postgresql';
            console.log('🐘 Connected to PostgreSQL Database successfully & SaaS tables initialized!');

            // Seed default permissions and initial owner/roles
            await seedDefaultData(rawPool);
            return;
        } catch (err) {
            console.warn('⚠️ PostgreSQL Connection Failed:', err.message);
        }
    }

    // Fallback to MySQL if configured or if PostgreSQL is not active
    if (mysql) {
        try {
            const mysqlConfig = {
                host: config.host,
                user: process.env.DB_USER || 'root',
                password: config.password,
                port: parseInt(process.env.DB_PORT) || 3306
            };
            const rootConn = await mysql.createConnection(mysqlConfig);
            await rootConn.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`);
            await rootConn.end();

            rawPool = mysql.createPool({ ...mysqlConfig, database: config.database });
            await rawPool.query(`SELECT 1`);

            await rawPool.query(`
                CREATE TABLE IF NOT EXISTS tenants (
                    id VARCHAR(50) PRIMARY KEY,
                    shop_name VARCHAR(255) NOT NULL,
                    domain VARCHAR(100),
                    plan_type VARCHAR(50) DEFAULT 'basic',
                    status VARCHAR(20) DEFAULT 'active',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS products (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    name VARCHAR(255) NOT NULL,
                    category VARCHAR(100) NOT NULL,
                    buy_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    sell_price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    stock INT NOT NULL DEFAULT 0,
                    barcode VARCHAR(100) NOT NULL,
                    props_text VARCHAR(255) DEFAULT '',
                    imei_list JSON DEFAULT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS sales (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    customer VARCHAR(255) NOT NULL DEFAULT 'Cash Customer',
                    date DATE NOT NULL,
                    time VARCHAR(20) NOT NULL,
                    subtotal DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    discount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    total DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    pay_method VARCHAR(50) NOT NULL DEFAULT 'Cash',
                    items JSON NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS recharges (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    time VARCHAR(20) NOT NULL,
                    type VARCHAR(100) NOT NULL,
                    phone VARCHAR(20) NOT NULL,
                    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    commission DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS dues (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    name VARCHAR(255) NOT NULL,
                    phone VARCHAR(20) NOT NULL,
                    address VARCHAR(255) DEFAULT '',
                    notes VARCHAR(255) DEFAULT '',
                    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    history JSON DEFAULT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS repairs (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    customer VARCHAR(255) NOT NULL,
                    phone VARCHAR(20) NOT NULL,
                    model VARCHAR(255) NOT NULL,
                    passcode VARCHAR(100) DEFAULT '',
                    problem TEXT NOT NULL,
                    est_cost DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    advance DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    status VARCHAR(50) NOT NULL DEFAULT 'Pending',
                    date DATE NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS tradeins (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    date DATE NOT NULL,
                    model VARCHAR(255) NOT NULL,
                    imei VARCHAR(100) NOT NULL,
                    seller_name VARCHAR(255) NOT NULL,
                    seller_phone VARCHAR(20) NOT NULL,
                    seller_nid VARCHAR(50) NOT NULL,
                    price DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    phone_condition VARCHAR(255) DEFAULT 'Used',
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS expenses (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    type VARCHAR(100) NOT NULL,
                    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
                    note VARCHAR(255) DEFAULT '',
                    date DATE NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS settings (
                    setting_key VARCHAR(100) PRIMARY KEY,
                    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001',
                    setting_value JSON NOT NULL,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS tenant_module_permissions (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL UNIQUE,
                    modules JSON NOT NULL,
                    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS users (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL,
                    full_name VARCHAR(255) NOT NULL,
                    email VARCHAR(255) NOT NULL UNIQUE,
                    phone VARCHAR(50),
                    password_hash VARCHAR(255) NOT NULL,
                    is_active BOOLEAN DEFAULT TRUE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS roles (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL,
                    name VARCHAR(100) NOT NULL,
                    description TEXT,
                    is_system BOOLEAN DEFAULT FALSE,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    UNIQUE KEY uq_roles_tenant_name (tenant_id, name)
                );

                CREATE TABLE IF NOT EXISTS permissions (
                    permission_key VARCHAR(100) PRIMARY KEY,
                    label VARCHAR(200) NOT NULL,
                    category VARCHAR(100) NOT NULL
                );

                CREATE TABLE IF NOT EXISTS role_permissions (
                    role_id VARCHAR(50) NOT NULL,
                    permission_key VARCHAR(100) NOT NULL,
                    PRIMARY KEY (role_id, permission_key)
                );

                CREATE TABLE IF NOT EXISTS user_roles (
                    user_id VARCHAR(50) NOT NULL,
                    role_id VARCHAR(50) NOT NULL,
                    PRIMARY KEY (user_id, role_id)
                );

                CREATE TABLE IF NOT EXISTS sessions (
                    id VARCHAR(50) PRIMARY KEY,
                    user_id VARCHAR(50) NOT NULL,
                    tenant_id VARCHAR(50) NOT NULL,
                    token_hash VARCHAR(255) NOT NULL,
                    expires_at TIMESTAMP NOT NULL,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );

                CREATE TABLE IF NOT EXISTS audit_logs (
                    id VARCHAR(50) PRIMARY KEY,
                    tenant_id VARCHAR(50) NOT NULL,
                    user_id VARCHAR(50),
                    action VARCHAR(200) NOT NULL,
                    resource VARCHAR(200) NOT NULL,
                    resource_id VARCHAR(100),
                    metadata JSON,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `);

            wrappedPool = rawPool;
            isConnected = true;
            activeEngine = 'mysql';
            console.log('🐬 Connected to MySQL Database successfully!');
            return;
        } catch (err) {
            console.warn('⚠️ MySQL Connection Failed:', err.message);
        }
    }

    isConnected = false;
    activeEngine = 'localstorage';
    console.warn('💡 Database offline. Dokan Manager operating in LocalStorage mode.');
}

function getPool() {
    return wrappedPool || rawPool;
}

function isDbConnected() {
    return isConnected;
}

function getActiveEngine() {
    return activeEngine;
}

module.exports = {
    initDatabase,
    getPool,
    isDbConnected,
    getActiveEngine
};
