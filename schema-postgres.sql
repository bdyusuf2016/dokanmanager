-- ==========================================================================
-- Dokan Manager (লাকী টেলিকম) - PostgreSQL Database Schema & SaaS Tables
-- ==========================================================================

-- 1. Create Database (Run if database does not exist)
-- CREATE DATABASE dokan_manager_db;

-- 2. Tenants Table (মাল্টি-টেন্যান্ট শপ)
CREATE TABLE IF NOT EXISTS tenants (
    id VARCHAR(50) PRIMARY KEY,
    shop_name VARCHAR(255) NOT NULL,
    domain VARCHAR(100),
    plan_type VARCHAR(50) DEFAULT 'basic',
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Products Table (হ্যান্ডসেট ও এক্সেসরিজ ইনভেন্টরি)
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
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

-- 4. Sales Table (বিক্রয় মেমো ইনভয়েস)
CREATE TABLE IF NOT EXISTS sales (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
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

-- 5. Recharges Table (ফ্লেক্সিলোড ও বিকাশ/নগদ রেজিস্টার)
CREATE TABLE IF NOT EXISTS recharges (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
    time VARCHAR(20) NOT NULL,
    type VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    commission DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Customer Dues Table (কাস্টমার বাকির খাতা)
CREATE TABLE IF NOT EXISTS dues (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(255) DEFAULT '',
    notes VARCHAR(255) DEFAULT '',
    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    history JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Repairs Table (মোবাইল সার্ভিসিং ও জবশিট)
CREATE TABLE IF NOT EXISTS repairs (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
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

-- 8. Trade-Ins Table (পুরাতন ফোন ক্রয় রেকর্ড ও NID ট্র্যাকার)
CREATE TABLE IF NOT EXISTS tradeins (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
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

-- 9. Expenses Table (দোকানের খরচ রেকর্ড)
CREATE TABLE IF NOT EXISTS expenses (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
    type VARCHAR(100) NOT NULL,
    amount DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    note VARCHAR(255) DEFAULT '',
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 10. Shop Settings Table (দোকান কনফিগারেশন)
CREATE TABLE IF NOT EXISTS settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    tenant_id VARCHAR(50) DEFAULT 'tenant-demo-001' REFERENCES tenants(id) ON DELETE CASCADE,
    setting_value JSONB NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. Tenant Module Permissions
CREATE TABLE IF NOT EXISTS tenant_module_permissions (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL UNIQUE REFERENCES tenants(id) ON DELETE CASCADE,
    modules JSONB NOT NULL DEFAULT '{}'::jsonb,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 12. Users Table (সিস্টেম ইউজার্স)
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50),
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 13. Roles Table (রোল ও পারমিশন)
CREATE TABLE IF NOT EXISTS roles (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_system BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (tenant_id, name)
);

-- 14. Permissions Table
CREATE TABLE IF NOT EXISTS permissions (
    permission_key VARCHAR(100) PRIMARY KEY,
    label VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL
);

-- 15. Role Permissions Junction Table
CREATE TABLE IF NOT EXISTS role_permissions (
    role_id VARCHAR(50) NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    permission_key VARCHAR(100) NOT NULL REFERENCES permissions(permission_key) ON DELETE CASCADE,
    PRIMARY KEY (role_id, permission_key)
);

-- 16. User Roles Junction Table
CREATE TABLE IF NOT EXISTS user_roles (
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id VARCHAR(50) NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);

-- 17. Sessions Table
CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    tenant_id VARCHAR(50) NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 18. Audit Logs Table
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
    user_id VARCHAR(50),
    action VARCHAR(200) NOT NULL,
    resource VARCHAR(200) NOT NULL,
    resource_id VARCHAR(100),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexing for performance
CREATE INDEX IF NOT EXISTS idx_products_tenant ON products(tenant_id);
CREATE INDEX IF NOT EXISTS idx_products_barcode ON products(barcode);
CREATE INDEX IF NOT EXISTS idx_sales_tenant ON sales(tenant_id);
CREATE INDEX IF NOT EXISTS idx_sales_date ON sales(date);
CREATE INDEX IF NOT EXISTS idx_dues_tenant ON dues(tenant_id);
CREATE INDEX IF NOT EXISTS idx_repairs_tenant ON repairs(tenant_id);
CREATE INDEX IF NOT EXISTS idx_users_tenant ON users(tenant_id);
