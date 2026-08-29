const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { getPool, isDbConnected } = require('../config/db');
const { requireAuth, requireTenantAccess, requirePermission } = require('../auth/middleware');

async function createAuditEntry(pool, { tenantId, userId, action, resource, resourceId = null, metadata = {} }) {
    if (!pool || !tenantId || !action || !resource) return;
    try {
        const id = `audit-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
        await pool.query(
            `INSERT INTO audit_logs (id, tenant_id, user_id, action, resource, resource_id, metadata, created_at)
             VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
            [id, tenantId, userId || null, action, resource, resourceId, JSON.stringify(metadata || {})]
        );
    } catch (err) {
        console.warn('Audit log create failed:', err.message);
    }
}

// Health Check
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        mysqlConnected: isDbConnected(),
        timestamp: new Date().toISOString()
    });
});

router.get('/roles', requireAuth, requireTenantAccess, requirePermission('users:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM roles WHERE tenant_id = ? ORDER BY created_at DESC', [req.tenantId]);
        res.json(rows.map(row => ({
            id: row.id,
            name: row.name,
            description: row.description || '',
            isSystem: !!row.is_system
        })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/users', requireAuth, requireTenantAccess, requirePermission('users:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM users WHERE tenant_id = ? ORDER BY created_at DESC', [req.tenantId]);
        const enriched = await Promise.all(rows.map(async user => {
            const [roleRows] = await pool.query(
                `SELECT r.id, r.name
                 FROM user_roles ur
                 JOIN roles r ON r.id = ur.role_id
                 WHERE ur.user_id = ? AND r.tenant_id = ?`,
                [user.id, req.tenantId]
            );
            return {
                id: user.id,
                fullName: user.full_name,
                email: user.email,
                phone: user.phone || '',
                isActive: !!user.is_active,
                roles: (roleRows || []).map(r => ({ id: r.id, name: r.name }))
            };
        }));
        res.json(enriched);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/users', requireAuth, requireTenantAccess, requirePermission('users:create'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const user = req.body || {};
        const id = user.id || `user-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
        const email = (user.email || '').trim();
        const fullName = (user.fullName || user.full_name || user.name || 'New User').trim();
        const phone = (user.phone || '').trim();
        const password = user.password || 'Welcome123';
        const isActive = user.isActive !== undefined ? !!user.isActive : true;

        if (!email) {
            return res.status(400).json({ error: 'Email is required' });
        }

        const [existing] = await pool.query('SELECT id FROM users WHERE email = ? AND tenant_id = ?', [email, req.tenantId]);
        if (existing.length > 0) {
            return res.status(409).json({ error: 'User already exists in this tenant' });
        }

        const roleQuery = user.roleId ? 'SELECT id FROM roles WHERE id = ? AND tenant_id = ? LIMIT 1' : 'SELECT id FROM roles WHERE tenant_id = ? ORDER BY created_at ASC LIMIT 1';
        const roleParams = user.roleId ? [user.roleId, req.tenantId] : [req.tenantId];
        const [roleRows] = await pool.query(roleQuery, roleParams);
        const assignedRoleId = (roleRows && roleRows[0] && roleRows[0].id) || null;
        const hashed = await bcrypt.hash(password, 10);

        await pool.query(
            `INSERT INTO users (id, tenant_id, full_name, email, phone, password_hash, is_active)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [id, req.tenantId, fullName, email, phone, hashed, isActive]
        );

        if (assignedRoleId) {
            await pool.query(
                `INSERT INTO user_roles (user_id, role_id) VALUES (?, ?)
                 ON DUPLICATE KEY UPDATE user_id = VALUES(user_id)`,
                [id, assignedRoleId]
            );
        }

        await createAuditEntry(pool, {
            tenantId: req.tenantId,
            userId: req.user && req.user.id ? req.user.id : null,
            action: 'users:create',
            resource: 'users',
            resourceId: id,
            metadata: { email, fullName, isActive }
        });

        res.status(201).json({ success: true, user: { id, fullName, email, phone, isActive, roleId: assignedRoleId } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   1. PRODUCTS CRUD
   ========================================== */
router.get('/products', requireAuth, requireTenantAccess, requirePermission('products:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM products WHERE tenant_id = ? ORDER BY created_at DESC', [req.tenantId]);
        const formatted = rows.map(r => ({
            id: r.id,
            name: r.name,
            category: r.category,
            buyPrice: parseFloat(r.buy_price),
            sellPrice: parseFloat(r.sell_price),
            stock: r.stock,
            barcode: r.barcode,
            propsText: r.props_text || '',
            imei: typeof r.imei_list === 'string' ? JSON.parse(r.imei_list || '[]') : (r.imei_list || [])
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/products', requireAuth, requireTenantAccess, requirePermission('products:create'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const p = req.body;
        await pool.query(
            `INSERT INTO products (id, tenant_id, name, category, buy_price, sell_price, stock, barcode, props_text, imei_list)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
             tenant_id=?, name=?, category=?, buy_price=?, sell_price=?, stock=?, barcode=?, props_text=?, imei_list=?`,
            [
                p.id, req.tenantId, p.name, p.category, p.buyPrice, p.sellPrice, p.stock, p.barcode, p.propsText || '', JSON.stringify(p.imei || []),
                req.tenantId, p.name, p.category, p.buyPrice, p.sellPrice, p.stock, p.barcode, p.propsText || '', JSON.stringify(p.imei || [])
            ]
        );
        res.json({ success: true, product: { ...p, tenantId: req.tenantId } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/products/:id', requireAuth, requireTenantAccess, requirePermission('products:delete'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM products WHERE id = ? AND tenant_id = ?', [req.params.id, req.tenantId]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   2. SALES CRUD
   ========================================== */
router.get('/sales', requireAuth, requireTenantAccess, requirePermission('sales:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM sales WHERE tenant_id = ? ORDER BY created_at DESC', [req.tenantId]);
        const formatted = rows.map(r => ({
            id: r.id,
            customer: r.customer,
            date: r.date,
            time: r.time,
            subtotal: parseFloat(r.subtotal),
            discount: parseFloat(r.discount),
            total: parseFloat(r.total),
            payMethod: r.pay_method,
            items: typeof r.items === 'string' ? JSON.parse(r.items) : r.items
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/sales', requireAuth, requireTenantAccess, requirePermission('sales:create'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const s = req.body;
        await pool.query(
            `INSERT INTO sales (id, tenant_id, customer, date, time, subtotal, discount, total, pay_method, items)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [s.id, req.tenantId, s.customer, s.date, s.time, s.subtotal, s.discount, s.total, s.payMethod, JSON.stringify(s.items)]
        );
        res.json({ success: true, sale: { ...s, tenantId: req.tenantId } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/sales/:id', requireAuth, requireTenantAccess, requirePermission('sales:refund'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM sales WHERE id = ? AND tenant_id = ?', [req.params.id, req.tenantId]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   3. RECHARGES CRUD
   ========================================== */
router.get('/recharges', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM recharges ORDER BY created_at DESC');
        const formatted = rows.map(r => ({
            id: r.id,
            time: r.time,
            type: r.type,
            phone: r.phone,
            amount: parseFloat(r.amount),
            commission: parseFloat(r.commission)
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/recharges', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const r = req.body;
        await pool.query(
            `INSERT INTO recharges (id, time, type, phone, amount, commission) VALUES (?, ?, ?, ?, ?, ?)`,
            [r.id, r.time, r.type, r.phone, r.amount, r.commission]
        );
        res.json({ success: true, recharge: r });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/recharges/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM recharges WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   4. DUES CRUD
   ========================================== */
router.get('/dues', requireAuth, requireTenantAccess, requirePermission('dues:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM dues WHERE tenant_id = ? ORDER BY created_at DESC', [req.tenantId]);
        const formatted = rows.map(r => ({
            id: r.id,
            name: r.name,
            phone: r.phone,
            address: r.address || '',
            notes: r.notes || '',
            amount: parseFloat(r.amount),
            history: typeof r.history === 'string' ? JSON.parse(r.history || '[]') : (r.history || [])
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/dues', requireAuth, requireTenantAccess, requirePermission('dues:create'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const d = req.body;
        const historyJson = JSON.stringify(d.history || []);
        if (process.env.DB_TYPE === 'postgres') {
            await pool.query(
                `INSERT INTO dues (id, tenant_id, name, phone, address, notes, amount, history)
                 VALUES ($1, $2, $3, $4, $5, $6, $7, $8::jsonb)
                 ON CONFLICT (id)
                 DO UPDATE SET tenant_id=EXCLUDED.tenant_id, name=EXCLUDED.name, phone=EXCLUDED.phone, address=EXCLUDED.address, notes=EXCLUDED.notes, amount=EXCLUDED.amount, history=EXCLUDED.history`,
                [d.id, req.tenantId, d.name, d.phone, d.address || '', d.notes || '', d.amount, historyJson]
            );
        } else {
            await pool.query(
                `INSERT INTO dues (id, tenant_id, name, phone, address, notes, amount, history)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                 ON DUPLICATE KEY UPDATE tenant_id=VALUES(tenant_id), name=VALUES(name), phone=VALUES(phone), address=VALUES(address), notes=VALUES(notes), amount=VALUES(amount), history=VALUES(history)`,
                [
                    d.id, req.tenantId, d.name, d.phone, d.address || '', d.notes || '', d.amount, historyJson
                ]
            );
        }
        res.json({ success: true, due: { ...d, tenantId: req.tenantId } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/dues/:id', requireAuth, requireTenantAccess, requirePermission('dues:collect'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM dues WHERE id = ? AND tenant_id = ?', [req.params.id, req.tenantId]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   5. REPAIRS CRUD
   ========================================== */
router.get('/repairs', requireAuth, requireTenantAccess, requirePermission('repairs:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM repairs WHERE tenant_id = ? ORDER BY created_at DESC', [req.tenantId]);
        const formatted = rows.map(r => ({
            id: r.id,
            customer: r.customer,
            phone: r.phone,
            model: r.model,
            passcode: r.passcode || '',
            problem: r.problem,
            estCost: parseFloat(r.est_cost),
            advance: parseFloat(r.advance),
            status: r.status,
            date: r.date
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/repairs', requireAuth, requireTenantAccess, requirePermission('repairs:create'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const r = req.body;
        await pool.query(
            `INSERT INTO repairs (id, tenant_id, customer, phone, model, passcode, problem, est_cost, advance, status, date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE tenant_id=?, status=?, advance=?`,
            [
                r.id, req.tenantId, r.customer, r.phone, r.model, r.passcode || '', r.problem, r.estCost, r.advance, r.status, r.date,
                req.tenantId, r.status, r.advance
            ]
        );
        res.json({ success: true, repair: { ...r, tenantId: req.tenantId } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/repairs/:id', requireAuth, requireTenantAccess, requirePermission('repairs:update'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM repairs WHERE id = ? AND tenant_id = ?', [req.params.id, req.tenantId]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   6. TRADE-INS CRUD
   ========================================== */
router.get('/tradeins', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM tradeins ORDER BY created_at DESC');
        const formatted = rows.map(r => ({
            id: r.id,
            date: r.date,
            model: r.model,
            imei: r.imei,
            sellerName: r.seller_name,
            sellerPhone: r.seller_phone,
            sellerNid: r.seller_nid,
            price: parseFloat(r.price),
            condition: r.phone_condition || 'Used'
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/tradeins', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const t = req.body;
        await pool.query(
            `INSERT INTO tradeins (id, date, model, imei, seller_name, seller_phone, seller_nid, price, phone_condition)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [t.id, t.date, t.model, t.imei, t.sellerName, t.sellerPhone, t.sellerNid, t.price, t.condition || 'Used']
        );
        res.json({ success: true, tradeIn: t });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/tradeins/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM tradeins WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   7. EXPENSES CRUD
   ========================================== */
router.get('/expenses', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM expenses ORDER BY created_at DESC');
        const formatted = rows.map(r => ({
            id: r.id,
            type: r.type,
            amount: parseFloat(r.amount),
            note: r.note || '',
            date: r.date
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/expenses', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const e = req.body;
        await pool.query(
            `INSERT INTO expenses (id, type, amount, note, date) VALUES (?, ?, ?, ?, ?)`,
            [e.id, e.type, e.amount, e.note || '', e.date]
        );
        res.json({ success: true, expense: e });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/expenses/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM expenses WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   8. SETTINGS CRUD
   ========================================== */
router.get('/settings', requireAuth, requireTenantAccess, requirePermission('settings:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query("SELECT setting_value FROM settings WHERE setting_key = 'app_settings' AND tenant_id = ?", [req.tenantId]);
        if (rows.length > 0) {
            const val = typeof rows[0].setting_value === 'string' ? JSON.parse(rows[0].setting_value) : rows[0].setting_value;
            res.json(val);
        } else {
            res.json({});
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/settings', requireAuth, requireTenantAccess, requirePermission('settings:manage'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const settings = req.body;
        await pool.query(
            `INSERT INTO settings (setting_key, tenant_id, setting_value) VALUES ('app_settings', ?, ?)
             ON DUPLICATE KEY UPDATE tenant_id = VALUES(tenant_id), setting_value = VALUES(setting_value)`,
            [req.tenantId, JSON.stringify(settings)]
        );
        await createAuditEntry(pool, {
            tenantId: req.tenantId,
            userId: req.user && req.user.id ? req.user.id : null,
            action: 'settings:update',
            resource: 'settings',
            resourceId: 'app_settings',
            metadata: { updatedKeys: Object.keys(settings || {}) }
        });
        res.json({ success: true, settings });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/audit-logs', requireAuth, requireTenantAccess, requirePermission('settings:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query(
            'SELECT * FROM audit_logs WHERE tenant_id = ? ORDER BY created_at DESC LIMIT 100',
            [req.tenantId]
        );
        const formatted = rows.map(row => ({
            id: row.id,
            action: row.action,
            resource: row.resource,
            resourceId: row.resource_id,
            userId: row.user_id,
            metadata: typeof row.metadata === 'string' ? JSON.parse(row.metadata || '{}') : (row.metadata || {}),
            createdAt: row.created_at
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/tenants', requireAuth, requireTenantAccess, requirePermission('tenants:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM tenants ORDER BY created_at DESC');
        res.json(rows.map(t => ({
            id: t.id,
            shopName: t.shop_name,
            domain: t.domain || '',
            planType: t.plan_type || 'basic',
            status: t.status || 'active',
            createdAt: t.created_at
        })));
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/tenants', requireAuth, requireTenantAccess, requirePermission('tenants:manage'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const t = req.body || {};
        const id = t.id || `tenant-${Date.now()}`;
        const shopName = t.shopName || t.shop_name || 'New Shop';
        const domain = t.domain || '';
        const planType = t.planType || t.plan_type || 'pro';
        const status = t.status || 'active';

        await pool.query(
            `INSERT INTO tenants (id, shop_name, domain, plan_type, status)
             VALUES (?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE shop_name = VALUES(shop_name), domain = VALUES(domain), plan_type = VALUES(plan_type), status = VALUES(status)`,
            [id, shopName, domain, planType, status, shopName, domain, planType, status]
        );

        await createAuditEntry(pool, {
            tenantId: req.tenantId,
            userId: req.user && req.user.id ? req.user.id : null,
            action: 'tenants:create',
            resource: 'tenants',
            resourceId: id,
            metadata: { shopName, planType, status }
        });

        res.status(201).json({ success: true, tenant: { id, shopName, domain, planType, status } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/tenants/:tenantId', requireAuth, requireTenantAccess, requirePermission('tenants:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const tenantId = req.params.tenantId;
        const [rows] = await pool.query('SELECT * FROM tenants WHERE id = ? LIMIT 1', [tenantId]);
        if (!rows || rows.length === 0) {
            return res.status(404).json({ error: 'Tenant not found' });
        }
        const t = rows[0];
        res.json({
            id: t.id,
            shopName: t.shop_name,
            domain: t.domain || '',
            planType: t.plan_type || 'basic',
            status: t.status || 'active',
            createdAt: t.created_at
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/tenants/:tenantId', requireAuth, requireTenantAccess, requirePermission('tenants:manage'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const tenantId = req.params.tenantId;
        const t = req.body || {};
        const shopName = t.shopName || t.shop_name;
        const domain = t.domain;
        const planType = t.planType || t.plan_type;
        const status = t.status;

        await pool.query(
            `UPDATE tenants SET
                shop_name = COALESCE(?, shop_name),
                domain = COALESCE(?, domain),
                plan_type = COALESCE(?, plan_type),
                status = COALESCE(?, status)
             WHERE id = ?`,
            [shopName || null, domain || null, planType || null, status || null, tenantId]
        );

        await createAuditEntry(pool, {
            tenantId: req.tenantId,
            userId: req.user && req.user.id ? req.user.id : null,
            action: 'tenants:update',
            resource: 'tenants',
            resourceId: tenantId,
            metadata: { shopName, planType, status }
        });

        res.json({ success: true, tenantId });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/tenants/:tenantId/settings', requireAuth, requireTenantAccess, requirePermission('settings:read'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const tenantId = req.params.tenantId || req.tenantId;
        const [rows] = await pool.query("SELECT setting_value FROM settings WHERE setting_key = 'app_settings' AND tenant_id = ?", [tenantId]);
        if (rows && rows.length > 0) {
            const val = typeof rows[0].setting_value === 'string' ? JSON.parse(rows[0].setting_value) : rows[0].setting_value;
            res.json(val);
        } else {
            res.json({});
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/tenants/:tenantId/settings', requireAuth, requireTenantAccess, requirePermission('settings:manage'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const tenantId = req.params.tenantId || req.tenantId;
        const settings = req.body || {};
        await pool.query(
            `INSERT INTO settings (setting_key, tenant_id, setting_value) VALUES ('app_settings', ?, ?)
             ON DUPLICATE KEY UPDATE tenant_id = VALUES(tenant_id), setting_value = VALUES(setting_value)`,
            [tenantId, JSON.stringify(settings)]
        );
        await createAuditEntry(pool, {
            tenantId: req.tenantId,
            userId: req.user && req.user.id ? req.user.id : null,
            action: 'settings:update_tenant',
            resource: 'settings',
            resourceId: `tenant-${tenantId}`,
            metadata: { tenantId, updatedKeys: Object.keys(settings || {}) }
        });
        res.json({ success: true, tenantId, settings });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/tenants/:tenantId/modules', requireAuth, requireTenantAccess, requirePermission('tenants:manage'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const tenantId = req.params.tenantId || req.tenantId;
        const [rows] = await pool.query('SELECT modules FROM tenant_module_permissions WHERE tenant_id = ? LIMIT 1', [tenantId]);
        const row = rows && rows.length ? rows[0] : null;
        const modules = row && row.modules ? (typeof row.modules === 'string' ? JSON.parse(row.modules) : row.modules) : {};
        res.json({ tenantId, modules });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/tenants/:tenantId/modules', requireAuth, requireTenantAccess, requirePermission('tenants:manage'), async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const tenantId = req.params.tenantId || req.tenantId;
        const modules = req.body && req.body.modules ? req.body.modules : {};
        const payload = JSON.stringify(modules);

        await pool.query(
            `INSERT INTO tenant_module_permissions (id, tenant_id, modules, updated_at)
             VALUES (?, ?, ?, NOW())
             ON DUPLICATE KEY UPDATE modules = VALUES(modules), updated_at = NOW()`,
            [`tenant-mod-${tenantId}`, tenantId, payload]
        );

        res.json({ success: true, tenantId, modules });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   9. DATABASE BACKUP EXPORT & IMPORT
   ========================================== */
router.get('/backup/export', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [products] = await pool.query('SELECT * FROM products');
        const [sales] = await pool.query('SELECT * FROM sales');
        const [recharges] = await pool.query('SELECT * FROM recharges');
        const [dues] = await pool.query('SELECT * FROM dues');
        const [repairs] = await pool.query('SELECT * FROM repairs');
        const [tradeIns] = await pool.query('SELECT * FROM tradeins');
        const [expenses] = await pool.query('SELECT * FROM expenses');
        const [settingsRows] = await pool.query("SELECT setting_value FROM settings WHERE setting_key = 'app_settings'");

        let settings = {};
        if (settingsRows.length > 0) {
            settings = typeof settingsRows[0].setting_value === 'string' ? JSON.parse(settingsRows[0].setting_value) : settingsRows[0].setting_value;
        }

        res.json({
            exportDate: new Date().toISOString(),
            products: products.map(r => ({
                id: r.id, name: r.name, category: r.category, buyPrice: parseFloat(r.buy_price), sellPrice: parseFloat(r.sell_price),
                stock: r.stock, barcode: r.barcode, propsText: r.props_text || '',
                imei: typeof r.imei_list === 'string' ? JSON.parse(r.imei_list || '[]') : (r.imei_list || [])
            })),
            sales: sales.map(r => ({
                id: r.id, customer: r.customer, date: r.date, time: r.time, subtotal: parseFloat(r.subtotal),
                discount: parseFloat(r.discount), total: parseFloat(r.total), payMethod: r.pay_method,
                items: typeof r.items === 'string' ? JSON.parse(r.items) : r.items
            })),
            recharges: recharges.map(r => ({ id: r.id, time: r.time, type: r.type, phone: r.phone, amount: parseFloat(r.amount), commission: parseFloat(r.commission) })),
            dues: dues.map(r => ({ id: r.id, name: r.name, phone: r.phone, address: r.address || '', notes: r.notes || '', amount: parseFloat(r.amount) })),
            repairs: repairs.map(r => ({ id: r.id, customer: r.customer, phone: r.phone, model: r.model, passcode: r.passcode || '', problem: r.problem, estCost: parseFloat(r.est_cost), advance: parseFloat(r.advance), status: r.status, date: r.date })),
            tradeIns: tradeIns.map(r => ({ id: r.id, date: r.date, model: r.model, imei: r.imei, sellerName: r.seller_name, sellerPhone: r.seller_phone, sellerNid: r.seller_nid, price: parseFloat(r.price), condition: r.phone_condition || 'Used' })),
            expenses: expenses.map(r => ({ id: r.id, type: r.type, amount: parseFloat(r.amount), note: r.note || '', date: r.date })),
            settings: settings
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/backup/import', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const data = req.body;

        if (data.products && Array.isArray(data.products)) {
            for (const p of data.products) {
                await pool.query(
                    `INSERT INTO products (id, name, category, buy_price, sell_price, stock, barcode, props_text, imei_list)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                     ON DUPLICATE KEY UPDATE name=?, category=?, buy_price=?, sell_price=?, stock=?, barcode=?, props_text=?, imei_list=?`,
                    [p.id, p.name, p.category, p.buyPrice, p.sellPrice, p.stock, p.barcode, p.propsText || '', JSON.stringify(p.imei || []),
                     p.name, p.category, p.buyPrice, p.sellPrice, p.stock, p.barcode, p.propsText || '', JSON.stringify(p.imei || [])]
                );
            }
        }
        if (data.sales && Array.isArray(data.sales)) {
            for (const s of data.sales) {
                await pool.query(
                    `INSERT INTO sales (id, customer, date, time, subtotal, discount, total, pay_method, items)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                     ON DUPLICATE KEY UPDATE customer=?, date=?, time=?, subtotal=?, discount=?, total=?, pay_method=?, items=?`,
                    [s.id, s.customer, s.date, s.time, s.subtotal, s.discount, s.total, s.payMethod, JSON.stringify(s.items),
                     s.customer, s.date, s.time, s.subtotal, s.discount, s.total, s.payMethod, JSON.stringify(s.items)]
                );
            }
        }
        if (data.dues && Array.isArray(data.dues)) {
            for (const d of data.dues) {
                await pool.query(
                    `INSERT INTO dues (id, name, phone, address, notes, amount)
                     VALUES (?, ?, ?, ?, ?, ?)
                     ON DUPLICATE KEY UPDATE name=?, phone=?, address=?, notes=?, amount=?`,
                    [d.id, d.name, d.phone, d.address || '', d.notes || '', d.amount,
                     d.name, d.phone, d.address || '', d.notes || '', d.amount]
                );
            }
        }
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
