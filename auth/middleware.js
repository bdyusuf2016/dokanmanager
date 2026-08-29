const { verifyToken } = require('./jwt');
const { flattenRolePermissions, hasPermission } = require('../config/rbac');

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: missing token' });
  }

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized: invalid token' });
  }
}

function requireTenantAccess(req, res, next) {
  if (!req.user || !req.user.tenantId) {
    return res.status(403).json({ error: 'Forbidden: tenant context missing' });
  }
  req.tenantId = req.user.tenantId;
  next();
}

function requirePermission(permissionName) {
  return (req, res, next) => {
    const permissions = req.user && req.user.permissions ? req.user.permissions : [];
    const permissionSet = new Set(permissions);

    if (!hasPermission(permissionSet, permissionName)) {
      return res.status(403).json({ error: `Forbidden: missing permission '${permissionName}'` });
    }

    next();
  };
}

function requireAnyPermission(permissionList = []) {
  return (req, res, next) => {
    const perms = req.user && req.user.permissions ? req.user.permissions : [];
    const permissionSet = new Set(perms);

    const allowed = permissionList.some((permission) => hasPermission(permissionSet, permission));
    if (!allowed) {
      return res.status(403).json({ error: 'Forbidden: insufficient permissions' });
    }

    next();
  };
}

function buildUserContextFromRoles(roles = []) {
  return {
    permissions: Array.from(flattenRolePermissions(roles))
  };
}

module.exports = {
  requireAuth,
  requireTenantAccess,
  requirePermission,
  requireAnyPermission,
  buildUserContextFromRoles
};
