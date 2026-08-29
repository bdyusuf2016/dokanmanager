const express = require('express');
const router = express.Router();
const { requireAuth, requireTenantAccess, requirePermission } = require('../auth/middleware');

router.get('/profile', requireAuth, requireTenantAccess, (req, res) => {
  res.json({
    user: {
      id: req.user.id,
      tenantId: req.user.tenantId,
      roles: req.user.roles,
      permissions: req.user.permissions
    }
  });
});

router.get('/products', requireAuth, requireTenantAccess, requirePermission('products:read'), (req, res) => {
  res.json({ success: true, message: 'Products list accessible', tenantId: req.tenantId });
});

router.post('/products', requireAuth, requireTenantAccess, requirePermission('products:create'), (req, res) => {
  res.json({ success: true, message: 'Product created', tenantId: req.tenantId });
});

router.get('/reports', requireAuth, requireTenantAccess, requirePermission('reports:view'), (req, res) => {
  res.json({ success: true, message: 'Reports visible', tenantId: req.tenantId });
});

module.exports = router;
