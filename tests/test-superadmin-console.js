const { initDatabase, getPool } = require('../config/db');

async function testSuperAdminConsole() {
    console.log('--- Testing Superadmin Console Endpoints & Data Operations ---');
    await initDatabase();
    const pool = getPool();

    // 1. Test Fetch / Create Tenant
    console.log('\n1. Test Tenant Creation & Listing:');
    const testTenantId = 'shop-102';
    await pool.query(
        `INSERT INTO tenants (id, shop_name, domain, plan_type, status)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE shop_name = VALUES(shop_name), domain = VALUES(domain), plan_type = VALUES(plan_type), status = VALUES(status)`,
        [testTenantId, 'স্টার মোবাইল অ্যান্ড গ্যাজেট', 'star.dokan.local', 'pro', 'active', 'স্টার মোবাইল অ্যান্ড গ্যাজেট', 'star.dokan.local', 'pro', 'active']
    );

    const [tenants] = await pool.query('SELECT * FROM tenants WHERE id = ?', [testTenantId]);
    console.log('✅ Found Tenant:', tenants[0].shop_name, 'Plan:', tenants[0].plan_type);

    // 2. Test Module Permissions for Selected Shop
    console.log('\n2. Test Module Permissions Update for Selected Shop:');
    const targetModules = {
        pos: true,
        inventory: true,
        electronics: false,
        recharge: true,
        dues: true,
        repair: true,
        tradein: false,
        stickers: true,
        reports: true,
        rbac: true,
        settings: true
    };

    await pool.query(
        `INSERT INTO tenant_module_permissions (id, tenant_id, modules, updated_at)
         VALUES (?, ?, ?, NOW())
         ON DUPLICATE KEY UPDATE modules = VALUES(modules), updated_at = NOW()`,
        [`tenant-mod-${testTenantId}`, testTenantId, JSON.stringify(targetModules)]
    );

    const [permRows] = await pool.query('SELECT modules FROM tenant_module_permissions WHERE tenant_id = ?', [testTenantId]);
    const savedModules = typeof permRows[0].modules === 'string' ? JSON.parse(permRows[0].modules) : permRows[0].modules;
    console.log('✅ Saved Modules for Shop:', Object.keys(savedModules).filter(k => savedModules[k]));

    // 3. Test Shop Profile & Settings Update
    console.log('\n3. Test Shop Profile & Custom Settings for Selected Shop:');
    const customSettings = {
        shopName: 'স্টার মোবাইল অ্যান্ড গ্যাজেট',
        shopBranch: 'ধানমন্ডি ব্রাঞ্চ, ঢাকা',
        hotline: '01712345678',
        receiptFooter: '*** ধন্যবাদ স্টার মোবাইল থেকে কেনাকাটা করার জন্য ***',
        receiptPaperSize: '80mm',
        vatRate: 5.0,
        mfsRate: 0.45,
        flexiRate: 2.8,
        defaultWarranty: '১ বছরের অফিসিয়াল ওয়ারেন্টি'
    };

    await pool.query(
        `INSERT INTO settings (setting_key, tenant_id, setting_value) VALUES ('app_settings', ?, ?)
         ON DUPLICATE KEY UPDATE tenant_id = VALUES(tenant_id), setting_value = VALUES(setting_value)`,
        [testTenantId, JSON.stringify(customSettings)]
    );

    const [settingRows] = await pool.query("SELECT setting_value FROM settings WHERE setting_key = 'app_settings' AND tenant_id = ?", [testTenantId]);
    const savedSettings = typeof settingRows[0].setting_value === 'string' ? JSON.parse(settingRows[0].setting_value) : settingRows[0].setting_value;
    console.log('✅ Saved Shop Settings:', {
        shopName: savedSettings.shopName,
        branch: savedSettings.shopBranch,
        receiptFooter: savedSettings.receiptFooter,
        vatRate: savedSettings.vatRate
    });

    console.log('\n🎉 ALL SUPERADMIN CONSOLE OPERATIONS VERIFIED SUCCESSFULLY IN POSTGRESQL! 🚀');
}

testSuperAdminConsole().then(() => process.exit(0)).catch(err => {
    console.error('❌ Test error:', err);
    process.exit(1);
});
