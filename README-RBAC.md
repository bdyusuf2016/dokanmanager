# Dokan Manager RBAC Implementation

This project now includes a SaaS-style RBAC foundation for multi-tier access control.

## Included

- role definitions
- permission definitions
- JWT auth
- tenant-aware middleware
- protected demo routes
- database schema for RBAC tables
- RBAC seed script

## Roles

- super_admin
- tenant_admin
- manager
- cashier
- inventory_manager
- repair_technician
- viewer

## Example login

POST /api/auth/login

Request body:

```json
{
  "email": "owner@dokan.local",
  "password": "admin123",
  "tenantId": "tenant-demo-001"
}
```

## Example protected routes

- GET /api/rbac/profile
- GET /api/rbac/products
- POST /api/rbac/products
- GET /api/rbac/reports

## Notes

For production, replace the demo user and JWT logic with database-backed authentication and real tenant membership data.
