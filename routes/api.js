const express = require('express');
const router = express.Router();
const { getPool, isDbConnected } = require('../config/db');

// Health Check
router.get('/health', (req, res) => {
    res.json({
        status: 'OK',
        mysqlConnected: isDbConnected(),
        timestamp: new Date().toISOString()
    });
});

/* ==========================================
   1. PRODUCTS CRUD
   ========================================== */
router.get('/products', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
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

router.post('/products', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const p = req.body;
        await pool.query(
            `INSERT INTO products (id, name, category, buy_price, sell_price, stock, barcode, props_text, imei_list)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
             name=?, category=?, buy_price=?, sell_price=?, stock=?, barcode=?, props_text=?, imei_list=?`,
            [
                p.id, p.name, p.category, p.buyPrice, p.sellPrice, p.stock, p.barcode, p.propsText || '', JSON.stringify(p.imei || []),
                p.name, p.category, p.buyPrice, p.sellPrice, p.stock, p.barcode, p.propsText || '', JSON.stringify(p.imei || [])
            ]
        );
        res.json({ success: true, product: p });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/products/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM products WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   2. SALES CRUD
   ========================================== */
router.get('/sales', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM sales ORDER BY created_at DESC');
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

router.post('/sales', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const s = req.body;
        await pool.query(
            `INSERT INTO sales (id, customer, date, time, subtotal, discount, total, pay_method, items)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [s.id, s.customer, s.date, s.time, s.subtotal, s.discount, s.total, s.payMethod, JSON.stringify(s.items)]
        );
        res.json({ success: true, sale: s });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/sales/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM sales WHERE id = ?', [req.params.id]);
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
router.get('/dues', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM dues ORDER BY created_at DESC');
        const formatted = rows.map(r => ({
            id: r.id,
            name: r.name,
            phone: r.phone,
            address: r.address || '',
            notes: r.notes || '',
            amount: parseFloat(r.amount)
        }));
        res.json(formatted);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/dues', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const d = req.body;
        await pool.query(
            `INSERT INTO dues (id, name, phone, address, notes, amount)
             VALUES (?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE name=?, phone=?, address=?, notes=?, amount=?`,
            [
                d.id, d.name, d.phone, d.address || '', d.notes || '', d.amount,
                d.name, d.phone, d.address || '', d.notes || '', d.amount
            ]
        );
        res.json({ success: true, due: d });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/dues/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM dues WHERE id = ?', [req.params.id]);
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ==========================================
   5. REPAIRS CRUD
   ========================================== */
router.get('/repairs', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query('SELECT * FROM repairs ORDER BY created_at DESC');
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

router.post('/repairs', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const r = req.body;
        await pool.query(
            `INSERT INTO repairs (id, customer, phone, model, passcode, problem, est_cost, advance, status, date)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE status=?, advance=?`,
            [
                r.id, r.customer, r.phone, r.model, r.passcode || '', r.problem, r.estCost, r.advance, r.status, r.date,
                r.status, r.advance
            ]
        );
        res.json({ success: true, repair: r });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/repairs/:id', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        await pool.query('DELETE FROM repairs WHERE id = ?', [req.params.id]);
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
router.get('/settings', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const [rows] = await pool.query("SELECT setting_value FROM settings WHERE setting_key = 'app_settings'");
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

router.post('/settings', async (req, res) => {
    if (!isDbConnected()) return res.status(503).json({ error: 'Database disconnected' });
    try {
        const pool = getPool();
        const settings = req.body;
        await pool.query(
            `INSERT INTO settings (setting_key, setting_value) VALUES ('app_settings', ?)
             ON DUPLICATE KEY UPDATE setting_value = ?`,
            [JSON.stringify(settings), JSON.stringify(settings)]
        );
        res.json({ success: true, settings });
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
