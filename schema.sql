-- ==========================================================================
-- Dokan Manager (লাকী টেলিকম) - MySQL Database Schema & Table Structure
-- ==========================================================================

CREATE DATABASE IF NOT EXISTS dokan_manager_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE dokan_manager_db;

-- 1. Products Table (হ্যান্ডসেট ও এক্সেসরিজ ইনভেন্টরি)
CREATE TABLE IF NOT EXISTS products (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    buy_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    sell_price DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    stock INT NOT NULL DEFAULT 0,
    barcode VARCHAR(100) UNIQUE NOT NULL,
    props_text VARCHAR(255) DEFAULT '',
    imei_list JSON DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Sales Invoices Table (বিক্রয় মেমো ইনভয়েস)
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

-- 3. Recharges & MFS Table (ফ্লেক্সিলোড ও বিকাশ/নগদ রেজিস্টার)
CREATE TABLE IF NOT EXISTS recharges (
    id VARCHAR(50) PRIMARY KEY,
    time VARCHAR(20) NOT NULL,
    type VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    commission DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Customer Dues Table (কাস্টমার বাকির খাতা)
CREATE TABLE IF NOT EXISTS dues (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address VARCHAR(255) DEFAULT '',
    notes VARCHAR(255) DEFAULT '',
    amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Repairs Table (মোবাইল সার্ভিসিং ও জবশিট)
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
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Trade-Ins Table (পুরাতন ফোন ক্রয় রেকর্ড ও NID ট্র্যাকার)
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

-- 7. Expenses Table (দোকানের খরচ রেকর্ড)
CREATE TABLE IF NOT EXISTS expenses (
    id VARCHAR(50) PRIMARY KEY,
    type VARCHAR(100) NOT NULL,
    amount DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    note VARCHAR(255) DEFAULT '',
    date DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 8. Shop Settings Table (দোকান প্রোফাইল ও কনফিগারেশন)
CREATE TABLE IF NOT EXISTS settings (
    setting_key VARCHAR(100) PRIMARY KEY,
    setting_value JSON NOT NULL,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 9. RBAC / SaaS Tenant Security Tables
CREATE TABLE IF NOT EXISTS tenants (
    id VARCHAR(50) PRIMARY KEY,
    shop_name VARCHAR(255) NOT NULL,
    domain VARCHAR(100),
    plan_type VARCHAR(50) DEFAULT 'basic',
    status VARCHAR(20) DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(50),
    password_hash VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_users_tenant (tenant_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS roles (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    is_system BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_roles_tenant_name (tenant_id, name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS permissions (
    permission_key VARCHAR(100) PRIMARY KEY,
    label VARCHAR(200) NOT NULL,
    category VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS role_permissions (
    role_id VARCHAR(50) NOT NULL,
    permission_key VARCHAR(100) NOT NULL,
    PRIMARY KEY (role_id, permission_key),
    FOREIGN KEY (role_id) REFERENCES roles(id),
    FOREIGN KEY (permission_key) REFERENCES permissions(permission_key)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS user_roles (
    user_id VARCHAR(50) NOT NULL,
    role_id VARCHAR(50) NOT NULL,
    PRIMARY KEY (user_id, role_id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (role_id) REFERENCES roles(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS sessions (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    tenant_id VARCHAR(50) NOT NULL,
    token_hash VARCHAR(255) NOT NULL,
    expires_at TIMESTAMP NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(50) PRIMARY KEY,
    tenant_id VARCHAR(50) NOT NULL,
    user_id VARCHAR(50),
    action VARCHAR(200) NOT NULL,
    resource VARCHAR(200) NOT NULL,
    resource_id VARCHAR(100),
    metadata JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_audit_tenant (tenant_id),
    INDEX idx_audit_user (user_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO permissions (permission_key, label, category) VALUES
('products:read', 'View Products', 'inventory'),
('products:create', 'Create Products', 'inventory'),
('products:update', 'Update Products', 'inventory'),
('products:delete', 'Delete Products', 'inventory'),
('sales:read', 'View Sales', 'sales'),
('sales:create', 'Create Sales', 'sales'),
('sales:refund', 'Refund Sales', 'sales'),
('recharges:read', 'View Recharge Entries', 'finance'),
('recharges:create', 'Create Recharge Entries', 'finance'),
('dues:read', 'View Due Ledger', 'finance'),
('dues:create', 'Create Due Entries', 'finance'),
('dues:collect', 'Collect Due Payments', 'finance'),
('repairs:read', 'View Repair Jobs', 'repair'),
('repairs:create', 'Create Repair Jobs', 'repair'),
('repairs:update', 'Update Repair Status', 'repair'),
('tradeins:read', 'View Trade-In Records', 'tradein'),
('tradeins:create', 'Create Trade-In Records', 'tradein'),
('reports:view', 'View Reports', 'reports'),
('settings:read', 'Read Settings', 'settings'),
('settings:manage', 'Manage Settings', 'settings'),
('users:read', 'View Users', 'admin'),
('users:create', 'Create Users', 'admin'),
('users:update', 'Update Users', 'admin'),
('users:delete', 'Delete Users', 'admin'),
('tenants:read', 'View Tenants', 'platform'),
('tenants:manage', 'Manage Tenants', 'platform')
ON DUPLICATE KEY UPDATE label=VALUES(label), category=VALUES(category);
