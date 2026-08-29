const DEFAULT_PERMISSIONS = {
  super_admin: [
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
  ],
  tenant_admin: [
    'products:read','products:create','products:update','products:delete','products:view_cost',
    'sales:read','sales:create','sales:refund','sales:void',
    'recharges:read','recharges:create',
    'dues:read','dues:create','dues:collect','dues:delete',
    'repairs:read','repairs:create','repairs:update','repairs:delete',
    'tradeins:read','tradeins:create','tradeins:delete',
    'reports:view','reports:profit','reports:export',
    'settings:read','settings:manage',
    'users:read','users:create','users:update'
  ],
  manager: [
    'products:read','products:create','products:update','products:view_cost',
    'sales:read','sales:create',
    'recharges:read','recharges:create',
    'dues:read','dues:create','dues:collect',
    'repairs:read','repairs:create','repairs:update',
    'tradeins:read','tradeins:create',
    'reports:view','reports:export',
    'settings:read'
  ],
  cashier: [
    'products:read',
    'sales:read','sales:create',
    'dues:read',
    'reports:view'
  ],
  inventory_manager: [
    'products:read','products:create','products:update',
    'reports:view'
  ],
  repair_technician: [
    'repairs:read','repairs:update',
    'reports:view'
  ],
  viewer: [
    'products:read',
    'sales:read',
    'dues:read',
    'repairs:read',
    'reports:view'
  ]
};

const ROLE_HIERARCHY = {
  super_admin: ['tenant_admin', 'manager', 'cashier', 'inventory_manager', 'repair_technician', 'viewer'],
  tenant_admin: ['manager', 'cashier', 'inventory_manager', 'repair_technician', 'viewer'],
  manager: ['cashier', 'inventory_manager', 'repair_technician', 'viewer'],
  cashier: [],
  inventory_manager: [],
  repair_technician: [],
  viewer: []
};

function getPermissionsForRole(role) {
  const normalized = String(role || '').trim().toLowerCase();
  return DEFAULT_PERMISSIONS[normalized] || [];
}

function buildPermissionSet(roleLists = []) {
  const perms = new Set();
  roleLists.forEach(list => {
    if (!Array.isArray(list)) return;
    list.forEach(permission => {
      if (permission) perms.add(String(permission).trim());
    });
  });
  return perms;
}

function hasPermission(permissionSet, permission) {
  if (!permissionSet || !(permissionSet instanceof Set)) return false;
  return permissionSet.has(String(permission).trim());
}

function flattenRolePermissions(roles = []) {
  const all = [];
  roles.forEach(role => {
    const perms = getPermissionsForRole(role);
    all.push(perms);
  });
  return buildPermissionSet(all);
}

module.exports = {
  DEFAULT_PERMISSIONS,
  ROLE_HIERARCHY,
  getPermissionsForRole,
  buildPermissionSet,
  hasPermission,
  flattenRolePermissions
};
