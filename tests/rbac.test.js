const test = require('node:test');
const assert = require('node:assert/strict');

const { buildPermissionSet, hasPermission } = require('../config/rbac');

test('buildPermissionSet creates a unique permission set from mixed role permissions', () => {
  const perms = buildPermissionSet([
    ['products:read', 'sales:create'],
    ['products:read', 'settings:manage'],
    ['sales:create']
  ]);

  assert.deepEqual(perms, new Set(['products:read', 'sales:create', 'settings:manage']));
});

test('hasPermission returns true when permission is available', () => {
  const perms = new Set(['products:create', 'sales:read']);
  assert.equal(hasPermission(perms, 'products:create'), true);
  assert.equal(hasPermission(perms, 'settings:manage'), false);
});
