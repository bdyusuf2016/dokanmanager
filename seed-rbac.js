const bcrypt = require('bcryptjs');
const { getPool, isDbConnected } = require('./config/db');

async function seedRbac() {
  const pool = getPool();
  if (!pool || !isDbConnected()) {
    console.warn('Database not connected. RBAC seed skipped.');
    return;
  }

  const tenantId = 'tenant-demo-001';
  const roleMap = {
    tenant_admin: 'Tenant Admin',
    manager: 'Manager',
    cashier: 'Cashier',
    inventory_manager: 'Inventory Manager',
    repair_technician: 'Repair Technician',
    viewer: 'Viewer'
  };

  const permissions = [
    'products:read','products:create','products:update','products:delete',
    'sales:read','sales:create','sales:refund',
    'recharges:read','recharges:create',
    'dues:read','dues:create','dues:collect',
    'repairs:read','repairs:create','repairs:update',
    'tradeins:read','tradeins:create',
    'reports:view',
    'settings:read','settings:manage',
    'users:read','users:create','users:update','users:delete',
    'tenants:read','tenants:manage'
  ];

  // 1. Tenant
  const [tenantExists] = await pool.query('SELECT 1 FROM tenants WHERE id = ?', [tenantId]);
  if (!tenantExists || tenantExists.length === 0) {
    await pool.query(
      'INSERT INTO tenants (id, shop_name, domain, plan_type, status) VALUES (?, ?, ?, ?, ?)',
      [tenantId, 'লাকী টেলিকম (Demo Dokan)', 'demo.dokan.local', 'pro', 'active']
    );
  }

  // 2. Roles & Permissions
  for (const roleKey of Object.keys(roleMap)) {
    const roleId = `${roleKey}-${tenantId}`;
    const roleName = roleMap[roleKey];
    await pool.query(
      `INSERT INTO roles (id, tenant_id, name, description, is_system)
       VALUES (?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE name = VALUES(name)`,
      [roleId, tenantId, roleName, `${roleName} access role`, true]
    );

    const permissionsForRole = {
      tenant_admin: permissions,
      manager: ['products:read','products:create','products:update','sales:read','sales:create','recharges:read','recharges:create','dues:read','dues:create','repairs:read','repairs:create','repairs:update','tradeins:read','tradeins:create','reports:view'],
      cashier: ['products:read','sales:read','sales:create','dues:read','reports:view'],
      inventory_manager: ['products:read','products:create','products:update','reports:view'],
      repair_technician: ['repairs:read','repairs:update','reports:view'],
      viewer: ['products:read','sales:read','dues:read','repairs:read','reports:view']
    };

    for (const perm of permissionsForRole[roleKey] || []) {
      await pool.query(
        `INSERT INTO role_permissions (role_id, permission_key) VALUES (?, ?)
         ON DUPLICATE KEY UPDATE permission_key = VALUES(permission_key)`,
        [roleId, perm]
      );
    }
  }

  // 3. User
  const email = 'owner@dokan.local';
  const hashed = await bcrypt.hash('admin123', 10);

  const [userExists] = await pool.query('SELECT 1 FROM users WHERE email = ?', [email]);
  if (!userExists || userExists.length === 0) {
    const userId = 'user-demo-owner';
    await pool.query(
      `INSERT INTO users (id, tenant_id, full_name, email, phone, password_hash, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [userId, tenantId, 'Shop Owner', email, '01700000000', hashed, true]
    );

    const adminRoleId = `tenant_admin-${tenantId}`;
    await pool.query(
      `INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE user_id = VALUES(user_id)`,
      [userId, adminRoleId]
    );
  }

  console.log('RBAC seed completed successfully.');
}

module.exports = { seedRbac };
