const { initDatabase, getPool, isDbConnected, getActiveEngine } = require('../config/db');

async function runTests() {
    console.log('--- 1. Testing Database Initialization & Migration ---');
    await initDatabase();

    if (!isDbConnected()) {
        throw new Error('Database failed to connect!');
    }
    console.log(`Engine: ${getActiveEngine()}, Connected: ${isDbConnected()}`);

    const pool = getPool();

    console.log('\n--- 2. Testing Roles & Permissions query with ? placeholder ---');
    const [roles] = await pool.query('SELECT * FROM roles WHERE tenant_id = ? ORDER BY created_at DESC', ['tenant-demo-001']);
    console.log(`Found ${roles.length} roles:`, roles.map(r => r.name));

    console.log('\n--- 3. Testing Product Insert (UPSERT) & Retrieval ---');
    const testProductId = `prod-test-${Date.now()}`;
    await pool.query(
        `INSERT INTO products (id, tenant_id, name, category, buy_price, sell_price, stock, barcode, props_text, imei_list)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
         tenant_id=?, name=?, category=?, buy_price=?, sell_price=?, stock=?, barcode=?, props_text=?, imei_list=?`,
        [
            testProductId, 'tenant-demo-001', 'Samsung Galaxy A55', 'Mobile', 35000, 42000, 5, '8801234567890', '8/128GB Awesome Navy', JSON.stringify(['354890123456781', '354890123456782']),
            'tenant-demo-001', 'Samsung Galaxy A55', 'Mobile', 35000, 42000, 5, '8801234567890', '8/128GB Awesome Navy', JSON.stringify(['354890123456781', '354890123456782'])
        ]
    );

    const [products] = await pool.query('SELECT * FROM products WHERE id = ?', [testProductId]);
    console.log('Inserted Product:', products[0].name, 'Stock:', products[0].stock, 'Barcode:', products[0].barcode);

    console.log('\n--- 4. Testing Sales Insert & Query ---');
    const testSaleId = `sale-test-${Date.now()}`;
    await pool.query(
        `INSERT INTO sales (id, tenant_id, customer, date, time, subtotal, discount, total, pay_method, items)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [testSaleId, 'tenant-demo-001', 'Rahim Uddin', '2026-08-29', '06:20 PM', 42000, 500, 41500, 'Bkash', JSON.stringify([{ productId: testProductId, name: 'Samsung Galaxy A55', qty: 1, price: 42000 }])]
    );
    const [sales] = await pool.query('SELECT * FROM sales WHERE id = ?', [testSaleId]);
    console.log('Inserted Sale:', sales[0].customer, 'Total:', sales[0].total);

    console.log('\n--- 5. Testing Dues Upsert & Query ---');
    const testDueId = `due-test-${Date.now()}`;
    await pool.query(
        `INSERT INTO dues (id, tenant_id, name, phone, address, notes, amount, history)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE tenant_id=VALUES(tenant_id), name=VALUES(name), phone=VALUES(phone), address=VALUES(address), notes=VALUES(notes), amount=VALUES(amount), history=VALUES(history)`,
        [testDueId, 'tenant-demo-001', 'Karim Mia', '01812345678', 'Chittagong', 'Phone purchase due', 5000, JSON.stringify([{ date: '2026-08-29', note: 'Initial due', amount: 5000 }])]
    );
    const [dues] = await pool.query('SELECT * FROM dues WHERE id = ?', [testDueId]);
    console.log('Inserted Due:', dues[0].name, 'Amount:', dues[0].amount);

    console.log('\n--- 6. Clean up test records ---');
    await pool.query('DELETE FROM dues WHERE id = ?', [testDueId]);
    await pool.query('DELETE FROM sales WHERE id = ?', [testSaleId]);
    await pool.query('DELETE FROM products WHERE id = ?', [testProductId]);
    console.log('Test records cleaned up.');

    console.log('\n🎉 ALL POSTGRESQL TESTS PASSED SUCCESSFULLY! 🚀');
}

runTests().then(() => {
    process.exit(0);
}).catch(err => {
    console.error('❌ Test failed:', err);
    process.exit(1);
});
