/* ==========================================================================
   Dokan Manager - Hybrid MySQL Database & LocalStorage Engine
   ========================================================================== */

const API_BASE = '/api';

const STORAGE_KEYS = {
    PRODUCTS: 'dokan_products_v1',
    SALES: 'dokan_sales_v1',
    RECHARGE: 'dokan_recharge_v1',
    DUES: 'dokan_dues_v1',
    REPAIRS: 'dokan_repairs_v1',
    TRADEIN: 'dokan_tradein_v1',
    EXPENSES: 'dokan_expenses_v1',
    SETTINGS: 'dokan_settings_v1'
};

function resolveSettingsStorageKey(tenantId) {
    const pool = tenantId && String(tenantId).trim() ? String(tenantId).trim() : 'default_shop';
    return `${STORAGE_KEYS.SETTINGS}_${pool}`;
}

function resolveTenantStorageKey(baseKey, tenantId) {
    const pool = tenantId && String(tenantId).trim() ? String(tenantId).trim() : 'default_shop';
    return `${baseKey}_${pool}`;
}

function resolveTenantModuleStorageKey(tenantId) {
    const pool = tenantId && String(tenantId).trim() ? String(tenantId).trim() : 'default_shop';
    return `dokan_tenant_perms_${pool}`;
}

// Initial Seed Data
// Initial Seed Data
const defaultProducts = [
    // Telecom Products (Unique 12-digit Barcodes)
    { id: 'PROD-101', module: 'telecom', name: 'Baseus 20W Fast Charger', category: 'Chargers', buyPrice: 380, sellPrice: 550, stock: 18, barcode: '880100000101', imei: [], propsText: '20W PD | Type-C to Type-C | 1 Meter | Color: White' },
    { id: 'PROD-102', module: 'telecom', name: 'Anker Type-C Braided Cable (1m)', category: 'Chargers', buyPrice: 220, sellPrice: 350, stock: 25, barcode: '880100000102', imei: [], propsText: 'USB to Type-C | 1 Meter | Color: Braided Grey' },
    { id: 'PROD-103', module: 'telecom', name: 'Redmi Note 13 4G (8GB/256GB)', category: 'Phones', buyPrice: 19800, sellPrice: 21500, stock: 4, barcode: '880100000103', imei: ['864501049281726', '864501049281727', '864501049281728', '864501049281729'], propsText: 'Xiaomi / Redmi | 8GB / 256GB | Color: Midnight Black' },
    { id: 'PROD-104', module: 'telecom', name: 'Samsung Galaxy A15 (6GB/128GB)', category: 'Phones', buyPrice: 17200, sellPrice: 18900, stock: 3, barcode: '880100000104', imei: ['358920194827110', '358920194827111', '358920194827112'], propsText: 'Samsung | 6GB / 128GB | Color: Blue Black' },
    { id: 'PROD-105', module: 'telecom', name: 'Samsung A15 Tempered Glass 11D', category: 'Glass', buyPrice: 35, sellPrice: 120, stock: 45, barcode: '880100000105', imei: [], propsText: '11D Tempered Glass | Color: Clear' },
    { id: 'PROD-106', module: 'telecom', name: 'Realme 33W SuperVOOC Charger', category: 'Chargers', buyPrice: 650, sellPrice: 950, stock: 5, barcode: '880100000106', imei: [], propsText: '33W SuperVOOC | USB to Type-C | Color: White' },
    { id: 'PROD-107', module: 'telecom', name: 'Awei T13 TWS Wireless Earbuds', category: 'Audio', buyPrice: 820, sellPrice: 1250, stock: 8, barcode: '880100000107', imei: [], propsText: 'TWS Wireless Earbuds | 20 Hours Playtime | Color: Black' },
    { id: 'PROD-108', module: 'telecom', name: 'Joyroom 10000mAh Power Bank', category: 'Power', buyPrice: 950, sellPrice: 1450, stock: 2, barcode: '880100000108', imei: [], propsText: '10,000mAh | 22.5W Fast Charge | Color: Black' },
    { id: 'PROD-109', module: 'telecom', name: 'Grameenphone 4G SIM Card', category: 'SIM', buyPrice: 110, sellPrice: 200, stock: 30, barcode: '880100000109', imei: [], propsText: 'GP 4G SIM Card | Nano SIM' },
    { id: 'PROD-110', module: 'telecom', name: 'Robi 4G SIM Card', category: 'SIM', buyPrice: 100, sellPrice: 180, stock: 22, barcode: '880100000110', imei: [], propsText: 'Robi 4G SIM Card | Nano SIM' },
    { id: 'PROD-111', module: 'telecom', name: 'Vivo Y27s (8GB/128GB)', category: 'Phones', buyPrice: 15500, sellPrice: 17200, stock: 5, barcode: '880100000111', imei: ['861102938475601'], propsText: 'Vivo | 8GB / 128GB | Color: Burgundy Black' },
    { id: 'PROD-112', module: 'telecom', name: 'iPhone 13 Privacy Glass Protector', category: 'Glass', buyPrice: 85, sellPrice: 250, stock: 30, barcode: '880100000112', imei: [], propsText: 'Privacy Anti-Spy Glass | Color: Tinted Black' },
    { id: 'PROD-113', module: 'telecom', name: 'Lenovo LP40 Pro TWS Earphones', category: 'Audio', buyPrice: 450, sellPrice: 750, stock: 14, barcode: '880100000113', imei: [], propsText: 'Bluetooth 5.1 | Low Latency | Color: White' },

    // Stationery Products (Unique 12-digit Barcodes)
    { id: 'PROD-201', module: 'stationery', name: 'Matador Hi-School Ballpen (Black)', category: 'Pens', buyPrice: 4, sellPrice: 5, stock: 150, barcode: '880200000201', imei: [], propsText: 'Brand: Matador | Pack: Single Piece | Color: Black' },
    { id: 'PROD-202', module: 'stationery', name: 'Fresh A4 Offset Paper 80GSM Ream', category: 'Paper', buyPrice: 330, sellPrice: 380, stock: 25, barcode: '880200000202', imei: [], propsText: 'Brand: Fresh | GSM: 80 GSM | Pack: Ream (500 Sheets)' },
    { id: 'PROD-203', module: 'stationery', name: 'Lecture Class 6 Math Guide Book', category: 'Books', buyPrice: 340, sellPrice: 420, stock: 12, barcode: '880200000203', imei: [], propsText: 'Publisher: লেকচার | Pages: 420 | Class: 6' },
    { id: 'PROD-204', module: 'stationery', name: 'Goodluck 120 Pages Practical Notebook', category: 'Notebooks', buyPrice: 48, sellPrice: 65, stock: 40, barcode: '880200000204', imei: [], propsText: 'Brand: Goodluck | Pages: 120 | Hard Cover' },
    { id: 'PROD-205', module: 'stationery', name: 'Faber-Castell 12 Color Pencil Set', category: 'Art', buyPrice: 140, sellPrice: 180, stock: 15, barcode: '880200000205', imei: [], propsText: 'Brand: Faber-Castell | Pack: 12 Colors' },
    { id: 'PROD-206', module: 'stationery', name: 'Casio FX-991EX Scientific Calculator', category: 'Office', buyPrice: 1550, sellPrice: 1850, stock: 8, barcode: '880200000206', imei: [], propsText: 'Brand: Casio | 552 Functions | Solar & Battery' },
    { id: 'PROD-207', module: 'stationery', name: 'Matador Pinpoint Gel Pen (Blue)', category: 'Pens', buyPrice: 5, sellPrice: 6, stock: 120, barcode: '880200000207', imei: [], propsText: 'Brand: Matador | 0.5mm Needle Point | Color: Blue' },
    { id: 'PROD-208', module: 'stationery', name: 'Bashundhara 200 Pages Spiral Binding Khata', category: 'Notebooks', buyPrice: 85, sellPrice: 115, stock: 35, barcode: '880200000208', imei: [], propsText: 'Brand: Bashundhara | Pages: 200 | Spiral Binder' },
    { id: 'PROD-209', module: 'stationery', name: 'Panjeree SSC Physics Test Paper 2026', category: 'Books', buyPrice: 380, sellPrice: 460, stock: 18, barcode: '880200000209', imei: [], propsText: 'Publisher: পাঞ্জেরী | Class: SSC (9-10)' },
    { id: 'PROD-210', module: 'stationery', name: 'Deli Heavy Duty Stapler 24/6', category: 'Office', buyPrice: 210, sellPrice: 290, stock: 10, barcode: '880200000210', imei: [], propsText: 'Brand: Deli | Heavy Duty Metal Body' },

    // Grocery Products (Unique 12-digit Barcodes)
    { id: 'PROD-301', module: 'grocery', name: 'Miniket Premium Rice (50kg Bag)', category: 'Staples', buyPrice: 3100, sellPrice: 3450, stock: 30, barcode: '880300000301', imei: [], propsText: 'Brand: Dinajpur Miniket | Weight: 50kg' },
    { id: 'PROD-302', module: 'grocery', name: 'Teer Fortified Soybean Oil (5 Liter)', category: 'Staples', buyPrice: 760, sellPrice: 810, stock: 15, barcode: '880300000302', imei: [], propsText: 'Brand: Teer | Volume: 5 Liter | Expiry: 2027-06-30' },
    { id: 'PROD-303', module: 'grocery', name: 'Bombay Sweets Premium Chanachur 150g', category: 'Snacks', buyPrice: 36, sellPrice: 45, stock: 50, barcode: '880300000303', imei: [], propsText: 'Brand: Bombay Sweets | Weight: 150g | Hot & Spicy' },
    { id: 'PROD-304', module: 'grocery', name: 'Coca-Cola 1.25 Liter Cold Bottle', category: 'Beverages', buyPrice: 75, sellPrice: 90, stock: 40, barcode: '880300000304', imei: [], propsText: 'Brand: Coca-Cola | Volume: 1.25L' },
    { id: 'PROD-305', module: 'grocery', name: 'Sunsilk Black Shine Shampoo 180ml', category: 'Toiletries', buyPrice: 185, sellPrice: 220, stock: 20, barcode: '880300000305', imei: [], propsText: 'Brand: Unilever Sunsilk | Volume: 180ml' },
    { id: 'PROD-306', module: 'grocery', name: 'Radhuni Pure Turmeric Powder 200g', category: 'Spices', buyPrice: 68, sellPrice: 85, stock: 35, barcode: '880300000306', imei: [], propsText: 'Brand: Radhuni | Weight: 200g' },
    { id: 'PROD-307', module: 'grocery', name: 'Rupchanda Pure Mustard Oil (1 Liter)', category: 'Staples', buyPrice: 280, sellPrice: 310, stock: 20, barcode: '880300000307', imei: [], propsText: 'Brand: Rupchanda | Volume: 1 Liter' },
    { id: 'PROD-308', module: 'grocery', name: 'PRAN Toast Biscuit 350g Pack', category: 'Snacks', buyPrice: 65, sellPrice: 80, stock: 40, barcode: '880300000308', imei: [], propsText: 'Brand: PRAN | Weight: 350g' },
    { id: 'PROD-309', module: 'grocery', name: 'Ispahani Mirzapore Tea Bag 200g', category: 'Beverages', buyPrice: 110, sellPrice: 135, stock: 25, barcode: '880300000309', imei: [], propsText: 'Brand: Ispahani Mirzapore | Weight: 200g' },
    { id: 'PROD-310', module: 'grocery', name: 'Aarong Dairy Liquid Milk (1 Liter)', category: 'Dairy', buyPrice: 82, sellPrice: 95, stock: 25, barcode: '880300000310', imei: [], propsText: 'Brand: Aarong Dairy | Volume: 1 Liter | Pasteurized' },
    { id: 'PROD-311', module: 'grocery', name: 'Prudential Farm Eggs (1 Dozen / 12 Pcs)', category: 'Dairy', buyPrice: 130, sellPrice: 150, stock: 40, barcode: '880300000311', imei: [], propsText: 'Farm Fresh Brown Eggs | Quantity: 1 Dozen' }
];

const defaultSales = [
    {
        id: 'INV-1001',
        customer: 'Cash Customer',
        date: new Date().toISOString().split('T')[0],
        time: '11:30 AM',
        items: [
            { id: 'PROD-101', name: 'Baseus 20W Fast Charger', qty: 1, price: 550, buyPrice: 380 }
        ],
        subtotal: 550,
        discount: 20,
        total: 530,
        payMethod: 'Cash'
    },
    {
        id: 'INV-1002',
        customer: 'আরিফ হোসেন (01711223344)',
        date: new Date().toISOString().split('T')[0],
        time: '02:15 PM',
        items: [
            { id: 'PROD-105', name: 'Samsung A15 Tempered Glass 11D', qty: 1, price: 120, buyPrice: 35 },
            { id: 'PROD-102', name: 'Anker Type-C Braided Cable (1m)', qty: 1, price: 350, buyPrice: 220 }
        ],
        subtotal: 470,
        discount: 20,
        total: 450,
        payMethod: 'bKash'
    }
];

const defaultRecharges = [
    { id: 'RCH-101', time: '10:15 AM', type: 'Flexiload (GP)', phone: '01712345678', amount: 100, commission: 2.70 },
    { id: 'RCH-102', time: '11:45 AM', type: 'bKash CashIn', phone: '01898765432', amount: 2000, commission: 8.00 },
    { id: 'RCH-103', time: '01:20 PM', type: 'Nagad CashOut', phone: '01611223344', amount: 1500, commission: 6.00 }
];

const defaultDues = [
    { id: 'DUE-101', name: 'রফিকুল ইসলাম', phone: '01819876543', address: 'ধানমন্ডি প্লাজা রোড', notes: 'চার্জার ও গ্লাস বাকি', amount: 670 },
    { id: 'DUE-102', name: 'তানভীর আহমেদ', phone: '01552334455', address: 'মিরপুর-১০, ঢাকা', notes: 'রেডমি হ্যান্ডসেট বাকি জমা', amount: 3500 }
];

const defaultRepairs = [
    { id: 'REP-101', customer: 'কামাল হোসেন', phone: '01733445566', model: 'Redmi Note 10', passcode: '1234', problem: 'ডিসপ্লে চেঞ্জ ও টাচ সমস্যা', estCost: 2400, advance: 500, status: 'Repairing', date: new Date().toISOString().split('T')[0] },
    { id: 'REP-102', customer: 'সাকিব মাহমুদ', phone: '01911223344', model: 'Samsung M31', passcode: 'L-Pattern', problem: 'চার্জিং পিন সকেট পরিবর্তন', estCost: 450, advance: 100, status: 'Ready', date: new Date().toISOString().split('T')[0] }
];

const defaultTradeIns = [
    { id: 'TRD-101', date: new Date().toISOString().split('T')[0], model: 'Realme 8 (8GB/128GB)', imei: '869201948271101', sellerName: 'মোঃ জসিম উদ্দিন', sellerPhone: '01812345678', sellerNid: '1992269123450011', price: 9500, condition: 'Used (Good condition, Box & Charger)' }
];

const defaultExpenses = [
    { id: 'EXP-101', type: 'দোকান ভাড়া', amount: 5000, note: 'মে মাসের অগ্রিম ভাড়া', date: new Date().toISOString().split('T')[0] },
    { id: 'EXP-102', type: 'কর্মচারীর নাস্তা', amount: 150, note: 'দুপুরের বিস্কুট ও চা', date: new Date().toISOString().split('T')[0] }
];

window.DataManager = {
    dbOnline: false,

    async init() {
        await this.checkBackendStatus();
        if (this.dbOnline) {
            await this.syncFromBackend();
        }
    },

    async checkBackendStatus() {
        try {
            const res = await fetch(`${API_BASE}/health`);
            if (res.ok) {
                const data = await res.json();
                this.dbOnline = data.mysqlConnected;
            } else {
                this.dbOnline = false;
            }
        } catch (err) {
            this.dbOnline = false;
        }
        this.updateDbStatusBadge();
    },

    updateDbStatusBadge() {
        const badge = document.getElementById('dbStatusBadge');
        if (badge) {
            if (this.dbOnline) {
                badge.className = 'badge badge-success';
                badge.innerHTML = '<i class="fa-solid fa-database"></i> MySQL Online';
                badge.title = 'MySQL Database Connected';
            } else {
                badge.className = 'badge badge-warning';
                badge.innerHTML = '<i class="fa-solid fa-hard-drive"></i> LocalStorage Mode';
                badge.title = 'MySQL offline. Operating on local storage.';
            }
        }
    },

    async syncFromBackend() {
        try {
            const [prods, sales, rchs, dues, rep, trade, exp, stg] = await Promise.all([
                fetch(`${API_BASE}/products`).then(r => r.json()),
                fetch(`${API_BASE}/sales`).then(r => r.json()),
                fetch(`${API_BASE}/recharges`).then(r => r.json()),
                fetch(`${API_BASE}/dues`).then(r => r.json()),
                fetch(`${API_BASE}/repairs`).then(r => r.json()),
                fetch(`${API_BASE}/tradeins`).then(r => r.json()),
                fetch(`${API_BASE}/expenses`).then(r => r.json()),
                fetch(`${API_BASE}/settings`).then(r => r.json())
            ]);

            if (prods && prods.length > 0) localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(prods));
            if (sales && sales.length > 0) localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
            if (rchs && rchs.length > 0) localStorage.setItem(STORAGE_KEYS.RECHARGE, JSON.stringify(rchs));
            if (dues && dues.length > 0) localStorage.setItem(STORAGE_KEYS.DUES, JSON.stringify(dues));
            if (rep && rep.length > 0) localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(rep));
            if (trade && trade.length > 0) localStorage.setItem(STORAGE_KEYS.TRADEIN, JSON.stringify(trade));
            if (exp && exp.length > 0) localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(exp));
            if (stg && Object.keys(stg).length > 0) localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(stg));
        } catch (err) {
            console.warn('Backend sync failed, using LocalStorage:', err);
        }
    },

    // Helper for Backend Deletion
    deleteFromBackend(endpoint, id) {
        if (this.dbOnline && id) {
            fetch(`${API_BASE}/${endpoint}/${id}`, {
                method: 'DELETE'
            }).catch(e => console.warn(`Backend delete failed for ${endpoint}/${id}:`, e));
        }
    },

    // PRODUCTS
    getProducts() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.PRODUCTS, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.PRODUCTS;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        let list = [];
        if (!stored) {
            list = [...defaultProducts];
            localStorage.setItem(storageKey, JSON.stringify(list));
        } else {
            try {
                list = JSON.parse(stored);
            } catch(e) {
                list = [...defaultProducts];
            }
        }

        // Ensure all default seeds exist for all modules
        let updated = false;
        defaultProducts.forEach(dp => {
            if (!list.some(p => p.id === dp.id)) {
                list.push(dp);
                updated = true;
            }
        });

        // Ensure module property mapping & unique barcodes for all items
        const seenBarcodes = new Set();
        list.forEach(p => {
            if (!p.module) {
                if (['Pens', 'Notebooks', 'Books', 'Paper', 'Art', 'Office'].includes(p.category)) {
                    p.module = 'stationery';
                } else if (['Staples', 'Snacks', 'Beverages', 'Toiletries', 'Spices', 'Dairy'].includes(p.category)) {
                    p.module = 'grocery';
                } else {
                    p.module = 'telecom';
                }
                updated = true;
            }

            if (!p.barcode || seenBarcodes.has(p.barcode)) {
                const seedMatch = defaultProducts.find(dp => dp.id === p.id);
                if (seedMatch && seedMatch.barcode && !seenBarcodes.has(seedMatch.barcode)) {
                    p.barcode = seedMatch.barcode;
                } else {
                    let uniqueCode;
                    do {
                        uniqueCode = '880' + Math.floor(100000000 + Math.random() * 900000000);
                    } while (seenBarcodes.has(uniqueCode));
                    p.barcode = uniqueCode;
                }
                updated = true;
            }
            seenBarcodes.add(p.barcode);
        });

        if (updated) {
            localStorage.setItem(storageKey, JSON.stringify(list));
        }

        return list;
    },
    saveProducts(products, targetProduct = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.PRODUCTS, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(products));
        if (this.dbOnline) {
            const itemsToSave = targetProduct ? [targetProduct] : products;
            itemsToSave.forEach(p => {
                fetch(`${API_BASE}/products`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(p)
                }).catch(e => console.warn(e));
            });
        }
    },
    deleteProduct(id) {
        let products = this.getProducts().filter(p => p.id !== id);
        this.saveProducts(products);
        this.deleteFromBackend('products', id);
    },

    // SALES
    getSales() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.SALES, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.SALES;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        if (!stored) {
            localStorage.setItem(storageKey, JSON.stringify(defaultSales));
            return defaultSales;
        }
        return JSON.parse(stored);
    },
    saveSales(sales, targetSale = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.SALES, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(sales));
        if (this.dbOnline) {
            const itemToSave = targetSale || (sales.length > 0 ? sales[0] : null);
            if (itemToSave) {
                fetch(`${API_BASE}/sales`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemToSave)
                }).catch(e => console.warn(e));
            }
        }
    },
    deleteSale(id) {
        let sales = this.getSales().filter(s => s.id !== id);
        this.saveSales(sales);
        this.deleteFromBackend('sales', id);
    },

    // RECHARGES
    getRecharges() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.RECHARGE, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.RECHARGE;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        if (!stored) {
            localStorage.setItem(storageKey, JSON.stringify(defaultRecharges));
            return defaultRecharges;
        }
        return JSON.parse(stored);
    },
    saveRecharges(recharges, targetRecharge = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.RECHARGE, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(recharges));
        if (this.dbOnline) {
            const itemToSave = targetRecharge || (recharges.length > 0 ? recharges[0] : null);
            if (itemToSave) {
                fetch(`${API_BASE}/recharges`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemToSave)
                }).catch(e => console.warn(e));
            }
        }
    },
    deleteRecharge(id) {
        let recharges = this.getRecharges().filter(r => r.id !== id);
        this.saveRecharges(recharges);
        this.deleteFromBackend('recharges', id);
    },

    // DUES
    getDues() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.DUES, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.DUES;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        let list = defaultDues;
        if (stored) {
            try { list = JSON.parse(stored); } catch(e) { list = defaultDues; }
        }

        const today = new Date().toISOString().split('T')[0];
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        list.forEach(d => {
            if (!Array.isArray(d.history) || d.history.length === 0) {
                d.history = [];
                if (d.amount > 0) {
                    d.history.push({
                        id: 'TXN-INIT-' + (d.id || Math.floor(100 + Math.random() * 900)),
                        date: d.date || today,
                        time: timeNow,
                        type: 'due_added',
                        description: 'প্রারম্ভিক বকেয়া (Opening Due)',
                        debit: parseFloat(d.amount),
                        credit: 0,
                        balance: parseFloat(d.amount),
                        note: d.notes || 'পূর্বের বাকি',
                        payMethod: '-'
                    });
                }
            }
        });

        return list;
    },
    saveDues(dues, targetDue = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.DUES, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(dues));
        if (this.dbOnline) {
            const itemsToSave = targetDue ? [targetDue] : dues;
            itemsToSave.forEach(d => {
                fetch(`${API_BASE}/dues`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(d)
                }).catch(e => console.warn(e));
            });
        }
    },
    deleteDue(id) {
        let dues = this.getDues().filter(d => d.id !== id);
        this.saveDues(dues);
        this.deleteFromBackend('dues', id);
    },
    addDueTransaction(dueId, transaction) {
        const dues = this.getDues();
        const due = dues.find(d => d.id === dueId);
        if (!due) return null;

        if (!Array.isArray(due.history)) due.history = [];

        const debit = parseFloat(transaction.debit) || 0;
        const credit = parseFloat(transaction.credit) || 0;

        if (transaction.type === 'due_added' || debit > 0) {
            due.amount += debit;
        } else if (transaction.type === 'payment' || credit > 0) {
            due.amount = Math.max(0, due.amount - credit);
        }

        const txnRecord = {
            id: transaction.id || ('TXN-' + Date.now() + '-' + Math.floor(Math.random() * 1000)),
            date: transaction.date || new Date().toISOString().split('T')[0],
            time: transaction.time || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: transaction.type || (debit > 0 ? 'due_added' : 'payment'),
            description: transaction.description || (debit > 0 ? 'নতুন বাকি' : 'বকেয়া জমা'),
            debit: debit,
            credit: credit,
            balance: due.amount,
            note: transaction.note || '',
            payMethod: transaction.payMethod || '-'
        };

        due.history.push(txnRecord);
        this.saveDues(dues, due);
        return due;
    },
    deleteDueTransaction(dueId, txnId) {
        const dues = this.getDues();
        const due = dues.find(d => d.id === dueId);
        if (!due || !Array.isArray(due.history)) return null;

        due.history = due.history.filter(t => t.id !== txnId);

        let currentBal = 0;
        due.history.forEach(t => {
            currentBal += (parseFloat(t.debit) || 0) - (parseFloat(t.credit) || 0);
            t.balance = Math.max(0, currentBal);
        });

        due.amount = Math.max(0, currentBal);
        this.saveDues(dues, due);
        return due;
    },

    // REPAIRS
    getRepairs() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.REPAIRS, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.REPAIRS;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        if (!stored) {
            localStorage.setItem(storageKey, JSON.stringify(defaultRepairs));
            return defaultRepairs;
        }
        return JSON.parse(stored);
    },
    saveRepairs(repairs, targetRepair = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.REPAIRS, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(repairs));
        if (this.dbOnline) {
            const itemToSave = targetRepair || (repairs.length > 0 ? repairs[0] : null);
            if (itemToSave) {
                fetch(`${API_BASE}/repairs`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemToSave)
                }).catch(e => console.warn(e));
            }
        }
    },
    deleteRepair(id) {
        let repairs = this.getRepairs().filter(r => r.id !== id);
        this.saveRepairs(repairs);
        this.deleteFromBackend('repairs', id);
    },

    // TRADE-INS
    getTradeIns() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.TRADEIN, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.TRADEIN;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        if (!stored) {
            localStorage.setItem(storageKey, JSON.stringify(defaultTradeIns));
            return defaultTradeIns;
        }
        return JSON.parse(stored);
    },
    saveTradeIns(tradeIns, targetTradeIn = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.TRADEIN, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(tradeIns));
        if (this.dbOnline) {
            const itemToSave = targetTradeIn || (tradeIns.length > 0 ? tradeIns[0] : null);
            if (itemToSave) {
                fetch(`${API_BASE}/tradeins`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemToSave)
                }).catch(e => console.warn(e));
            }
        }
    },
    deleteTradeIn(id) {
        let tradeIns = this.getTradeIns().filter(t => t.id !== id);
        this.saveTradeIns(tradeIns);
        this.deleteFromBackend('tradeins', id);
    },

    // EXPENSES
    getExpenses() {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.EXPENSES, this.getCurrentTenantId());
        const legacyStorageKey = STORAGE_KEYS.EXPENSES;
        const stored = localStorage.getItem(storageKey) || localStorage.getItem(legacyStorageKey);
        if (!stored) {
            localStorage.setItem(storageKey, JSON.stringify(defaultExpenses));
            return defaultExpenses;
        }
        return JSON.parse(stored);
    },
    saveExpenses(expenses, targetExpense = null) {
        const storageKey = resolveTenantStorageKey(STORAGE_KEYS.EXPENSES, this.getCurrentTenantId());
        localStorage.setItem(storageKey, JSON.stringify(expenses));
        if (this.dbOnline) {
            const itemToSave = targetExpense || (expenses.length > 0 ? expenses[0] : null);
            if (itemToSave) {
                fetch(`${API_BASE}/expenses`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(itemToSave)
                }).catch(e => console.warn(e));
            }
        }
    },
    deleteExpense(id) {
        let expenses = this.getExpenses().filter(e => e.id !== id);
        this.saveExpenses(expenses);
        this.deleteFromBackend('expenses', id);
    },

    // CATEGORIES MANAGEMENT
    getCategories() {
        const defaultCategories = [
            { id: 'cat-chargers', name: 'Chargers', titleBn: 'চার্জার ও ক্যাবল', icon: 'fa-bolt', isDefault: true },
            { id: 'cat-phones', name: 'Phones', titleBn: 'স্মার্টফোন (Handset)', icon: 'fa-mobile-screen-button', isDefault: true },
            { id: 'cat-glass', name: 'Glass', titleBn: 'গ্লাস ও কাভার', icon: 'fa-shield-halved', isDefault: true },
            { id: 'cat-audio', name: 'Audio', titleBn: 'ইয়ারফোন ও সাউন্ড', icon: 'fa-headphones', isDefault: true },
            { id: 'cat-power', name: 'Power', titleBn: 'পাওয়ার ব্যাংক', icon: 'fa-battery-full', isDefault: true },
            { id: 'cat-sim', name: 'SIM', titleBn: 'সিম ও মেমোরি কাভার', icon: 'fa-sim-card', isDefault: true }
        ];

        const stored = localStorage.getItem('dokan_categories_v1');
        if (!stored) {
            localStorage.setItem('dokan_categories_v1', JSON.stringify(defaultCategories));
            return defaultCategories;
        }
        try {
            return JSON.parse(stored);
        } catch(e) {
            return defaultCategories;
        }
    },

    saveCategories(categories) {
        localStorage.setItem('dokan_categories_v1', JSON.stringify(categories));
    },

    // PAYMENT METHODS MANAGEMENT
    getPaymentMethods() {
        const defaultPaymentMethods = [
            { id: 'pm-cash', name: 'Cash', labelBn: 'ক্যাশ (Cash)', icon: 'fa-money-bill-wave', enabled: true, isDefault: true, accountNumber: '' },
            { id: 'pm-bkash', name: 'bKash', labelBn: 'বিকাশ (bKash)', icon: 'fa-mobile-retro', enabled: true, isDefault: true, accountNumber: '01911175276' },
            { id: 'pm-nagad', name: 'Nagad', labelBn: 'নগদ (Nagad)', icon: 'fa-wallet', enabled: true, isDefault: true, accountNumber: '01911175276' },
            { id: 'pm-rocket', name: 'Rocket', labelBn: 'রকেট (Rocket)', icon: 'fa-paper-plane', enabled: true, isDefault: false, accountNumber: '' },
            { id: 'pm-card', name: 'Card', labelBn: 'কার্ড (POS Card)', icon: 'fa-credit-card', enabled: true, isDefault: false, accountNumber: '' },
            { id: 'pm-bank', name: 'Bank', labelBn: 'ব্যাংক ট্র্যান্সফার', icon: 'fa-building-columns', enabled: false, isDefault: false, accountNumber: '' },
            { id: 'pm-credit', name: 'Credit', labelBn: 'বাকিতে (Due Account)', icon: 'fa-book', enabled: true, isDefault: true, accountNumber: '' }
        ];

        const stored = localStorage.getItem('dokan_payment_methods_v1');
        if (!stored) {
            localStorage.setItem('dokan_payment_methods_v1', JSON.stringify(defaultPaymentMethods));
            return defaultPaymentMethods;
        }
        try {
            return JSON.parse(stored);
        } catch(e) {
            return defaultPaymentMethods;
        }
    },

    savePaymentMethods(methods) {
        localStorage.setItem('dokan_payment_methods_v1', JSON.stringify(methods));
    },

    // USER ROLES & PERMISSION MATRIX MANAGEMENT
    getRoles() {
        const defaultRoles = [
            {
                id: 'role-superadmin',
                name: 'System Admin',
                labelBn: 'সিস্টেম এডমিন (Super Admin)',
                isDefault: true,
                permissions: {
                    pos: { sell: true, discount: true, voidSale: true },
                    inventory: { view: true, viewBuyPrice: true, edit: true, delete: true },
                    reports: { viewProfit: true, export: true },
                    dues: { view: true, collect: true, delete: true },
                    repairs: { create: true, update: true, delete: true },
                    settings: { view: true, edit: true }
                }
            },
            {
                id: 'role-admin',
                name: 'Shop Admin',
                labelBn: 'দোকান মালিক (Shop Admin)',
                isDefault: true,
                permissions: {
                    pos: { sell: true, discount: true, voidSale: true },
                    inventory: { view: true, viewBuyPrice: true, edit: true, delete: true },
                    reports: { viewProfit: true, export: true },
                    dues: { view: true, collect: true, delete: true },
                    repairs: { create: true, update: true, delete: true },
                    settings: { view: true, edit: true }
                }
            },
            {
                id: 'role-manager',
                name: 'Manager',
                labelBn: 'ম্যানেজার (In-Charge)',
                isDefault: true,
                permissions: {
                    pos: { sell: true, discount: true, voidSale: false },
                    inventory: { view: true, viewBuyPrice: true, edit: true, delete: false },
                    reports: { viewProfit: false, export: true },
                    dues: { view: true, collect: true, delete: false },
                    repairs: { create: true, update: true, delete: false },
                    settings: { view: false, edit: false }
                }
            },
            {
                id: 'role-salesman',
                name: 'Salesman',
                labelBn: 'ক্যাশিয়ার (Cashier)',
                isDefault: true,
                permissions: {
                    pos: { sell: true, discount: false, voidSale: false },
                    inventory: { view: true, viewBuyPrice: false, edit: false, delete: false },
                    reports: { viewProfit: false, export: false },
                    dues: { view: true, collect: true, delete: false },
                    repairs: { create: true, update: false, delete: false },
                    settings: { view: false, edit: false }
                }
            },
            {
                id: 'role-technician',
                name: 'Technician',
                labelBn: 'সার্ভিসিং ইঞ্জিনিয়ার (Technician)',
                isDefault: true,
                permissions: {
                    pos: { sell: false, discount: false, voidSale: false },
                    inventory: { view: true, viewBuyPrice: false, edit: false, delete: false },
                    reports: { viewProfit: false, export: false },
                    dues: { view: false, collect: false, delete: false },
                    repairs: { create: true, update: true, delete: false },
                    settings: { view: false, edit: false }
                }
            }
        ];

        const stored = localStorage.getItem('dokan_roles_v1');
        if (!stored) {
            localStorage.setItem('dokan_roles_v1', JSON.stringify(defaultRoles));
            return defaultRoles;
        }
        try { return JSON.parse(stored); } catch(e) { return defaultRoles; }
    },

    saveRoles(roles) {
        localStorage.setItem('dokan_roles_v1', JSON.stringify(roles));
    },

    getUsers() {
        const defaultUsers = [
            {
                id: 'usr-sa',
                username: 'superadmin',
                name: 'System Super Admin (প্ল্যাটফর্ম মাস্টার)',
                roleId: 'role-superadmin',
                pin: '9999',
                phone: '01900000000',
                tenantId: null,
                active: true
            },
            {
                id: 'usr-1',
                username: 'admin',
                name: 'লাকী চৌধুরী (মালিক / Admin)',
                roleId: 'role-admin',
                pin: '1234',
                phone: '01911175276',
                tenantId: 'tenant-demo-001',
                active: true
            },
            {
                id: 'usr-2',
                username: 'manager',
                name: 'করিম আহমেদ (ম্যানেজার)',
                roleId: 'role-manager',
                pin: '2222',
                phone: '01811223344',
                tenantId: 'tenant-demo-001',
                active: true
            },
            {
                id: 'usr-3',
                username: 'cashier',
                name: 'সাকিব হাসান (ক্যাশিয়ার)',
                roleId: 'role-salesman',
                pin: '1111',
                phone: '01711223344',
                tenantId: 'tenant-demo-001',
                active: true
            },
            {
                id: 'usr-4',
                username: 'technician',
                name: 'তানভীর আহমেদ (সার্ভিসিং টেকনিশিয়ান)',
                roleId: 'role-technician',
                pin: '3333',
                phone: '01611223344',
                tenantId: 'tenant-demo-001',
                active: true
            }
        ];

        const stored = localStorage.getItem('dokan_users_v1');
        if (!stored) {
            localStorage.setItem('dokan_users_v1', JSON.stringify(defaultUsers));
            return defaultUsers;
        }

        try {
            const parsed = JSON.parse(stored);
            let validUsers = Array.isArray(parsed) ? parsed.filter(u => u && u.id && u.username) : [];
            if (!validUsers.length) {
                localStorage.setItem('dokan_users_v1', JSON.stringify(defaultUsers));
                return defaultUsers;
            }
            
            // Ensure default shop admin and superadmin exist in user list
            defaultUsers.forEach(du => {
                if (!validUsers.some(u => u.username === du.username || u.id === du.id)) {
                    validUsers.push(du);
                }
            });
            
            return validUsers;
        } catch(e) {
            localStorage.setItem('dokan_users_v1', JSON.stringify(defaultUsers));
            return defaultUsers;
        }
    },

    saveUsers(users) {
        localStorage.setItem('dokan_users_v1', JSON.stringify(users));
    },

    getStaffRules() {
        const defaultRules = {};
        const stored = localStorage.getItem('dokan_staff_rules_v1');

        if (!stored) {
            localStorage.setItem('dokan_staff_rules_v1', JSON.stringify(defaultRules));
            return defaultRules;
        }

        try {
            const parsed = JSON.parse(stored);
            return parsed && typeof parsed === 'object' ? parsed : defaultRules;
        } catch (e) {
            localStorage.setItem('dokan_staff_rules_v1', JSON.stringify(defaultRules));
            return defaultRules;
        }
    },

    saveStaffRules(rules) {
        localStorage.setItem('dokan_staff_rules_v1', JSON.stringify(rules || {}));
    },

    getUserStaffRule(userId) {
        const rules = this.getStaffRules();
        return rules && rules[userId] ? rules[userId] : {
            userId,
            tenantId: this.getCurrentTenantId(),
            allowedModules: [],
            blockedModules: [],
            permissionsOverride: {}
        };
    },

    getEffectiveUserPermissions(user) {
        const roles = this.getRoles();
        const activeRole = roles.find(r => r.id === user?.roleId) || roles[0] || {};
        const base = JSON.parse(JSON.stringify(activeRole.permissions || {}));
        const staffRule = this.getUserStaffRule(user?.id || '');
        const effective = JSON.parse(JSON.stringify(base));
        const allModules = ['pos', 'inventory', 'reports', 'dues', 'repair', 'settings', 'recharge', 'tradein'];

        allModules.forEach(moduleKey => {
            if (!effective[moduleKey]) effective[moduleKey] = {};
            if (Array.isArray(staffRule.blockedModules) && staffRule.blockedModules.includes(moduleKey)) {
                Object.keys(effective[moduleKey]).forEach(actionKey => {
                    effective[moduleKey][actionKey] = false;
                });
            }
            if (Array.isArray(staffRule.allowedModules) && staffRule.allowedModules.length) {
                if (!staffRule.allowedModules.includes(moduleKey)) {
                    Object.keys(effective[moduleKey]).forEach(actionKey => {
                        effective[moduleKey][actionKey] = false;
                    });
                }
            }
        });

        if (staffRule.permissionsOverride && typeof staffRule.permissionsOverride === 'object') {
            Object.entries(staffRule.permissionsOverride).forEach(([moduleKey, actions]) => {
                if (!effective[moduleKey]) effective[moduleKey] = {};
                Object.entries(actions || {}).forEach(([actionKey, value]) => {
                    effective[moduleKey][actionKey] = !!value;
                });
            });
        }

        return effective;
    },

    getCurrentUser() {
        const stored = localStorage.getItem('dokan_current_user_v1');
        const users = this.getUsers();
        if (stored) {
            const found = users.find(u => u.id === stored);
            if (found && found.active) return found;
        }
        return users[0]; // Default Admin
    },

    setCurrentUser(userId) {
        localStorage.setItem('dokan_current_user_v1', userId);

        const users = this.getUsers();
        const found = users.find(u => u.id === userId);
        if (found) {
            const tenantId = this.getTenantForUser(found);
            this.setCurrentTenant(tenantId);
        }
    },

    getTenantForUser(user) {
        const tenants = this.getTenantsForUser(user);
        return (tenants && tenants[0] && tenants[0].id) ? tenants[0].id : (this.getSaaSTenants()[0]?.id || 'default_shop');
    },

    getTenantsForUser(user) {
        if (!user) return this.getSaaSTenants();
        const allTenants = this.getSaaSTenants();
        const isSuperAdmin = user.roleId === 'role-superadmin' || this.isSuperAdminActive();
        if (isSuperAdmin) return allTenants;

        const userPhone = user.phone ? String(user.phone).replace(/\D/g, '') : '';
        const userUsername = user.username ? String(user.username).toLowerCase() : '';

        // Find all shops matching this owner/staff account
        const matched = allTenants.filter(t => {
            const tPhone = t.phone ? String(t.phone).replace(/\D/g, '') : '';
            const tOwnerUser = t.ownerUsername ? String(t.ownerUsername).toLowerCase() : '';
            return (userPhone && tPhone === userPhone) || 
                   (userUsername && tOwnerUser === userUsername) || 
                   (user.tenantId && user.tenantId === t.id);
        });

        if (matched.length > 0) return matched;

        if (user.tenantId) {
            const direct = allTenants.find(t => t.id === user.tenantId);
            if (direct) return [direct];
        }

        return allTenants.length ? [allTenants[0]] : [{ id: 'tenant-demo-001', shopName: 'প্রধান শাখা' }];
    },

    getUniqueShopOwners() {
        const tenants = this.getSaaSTenants();
        const map = new Map();
        tenants.forEach(t => {
            const key = t.phone || t.ownerName || t.id;
            if (!map.has(key)) {
                map.set(key, {
                    name: t.ownerName || 'দোকান মালিক',
                    phone: t.phone || '',
                    username: t.ownerUsername || (t.phone ? t.phone.replace(/\D/g, '') : 'admin'),
                    pin: t.ownerPin || '1234',
                    shops: []
                });
            }
            map.get(key).shops.push(t);
        });
        return Array.from(map.values());
    },

    isSuperAdminActive() {
        return localStorage.getItem('dokan_super_admin_v1') === 'true';
    },

    setSuperAdminActive(active) {
        if (active) {
            localStorage.setItem('dokan_super_admin_v1', 'true');
        } else {
            localStorage.removeItem('dokan_super_admin_v1');
        }
    },

    // CATEGORY DYNAMIC PROPERTIES MANAGEMENT
    getCategoryDynamicFields() {
        const defaultFields = {
            'Chargers': [
                { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Baseus, Anker, Remax' },
                { id: 'watt', label: 'ওয়াট / স্পিড (Wattage)', type: 'text', placeholder: 'যেমন: 20W Fast Charger, 65W GaN' },
                { id: 'port', label: 'পোর্ট / পিন টাইপ (Port)', type: 'text', placeholder: 'যেমন: Type-C, Lightning, Micro-USB' }
            ],
            'Phones': [
                { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Samsung, Xiaomi, iPhone' },
                { id: 'ramRom', label: 'র‍্যাম / স্টোরেজ (RAM/ROM)', type: 'text', placeholder: 'যেমন: 8GB / 128GB' },
                { id: 'color', label: 'রং / ভ্যারিয়েন্ট (Color)', type: 'text', placeholder: 'যেমন: Phantom Black, Pacific Blue' }
            ],
            'Glass': [
                { id: 'brand', label: 'ব্র্যান্ড / মোবাইল মডেল (Model)', type: 'text', placeholder: 'যেমন: iPhone 15 Pro, Galaxy S24' },
                { id: 'type', label: 'গ্লাস টাইপ (Type)', type: 'text', placeholder: 'যেমন: 11D Curved, Matte Privacy' }
            ],
            'Audio': [
                { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Realme, QCY, Haylou' },
                { id: 'type', label: 'হেডফোন টাইপ (Audio Type)', type: 'text', placeholder: 'যেমন: TWS Wireless, Wired 3.5mm' },
                { id: 'battery', label: 'ব্যাটারী ব্যাকআপ (Battery)', type: 'text', placeholder: 'যেমন: 30 Hours Playtime' }
            ],
            'Books': [
                { id: 'author', label: 'লেখক / প্রকাশনী (Author/Publisher)', type: 'text', placeholder: 'যেমন: হুমায়ূন আহমেদ, পাঞ্জেরী' },
                { id: 'edition', label: 'সংস্করণ (Edition)', type: 'text', placeholder: 'যেমন: ২০২৬ নতুন সংস্করণ' }
            ],
            'Grocery': [
                { id: 'brand', label: 'ব্র্যান্ড / কোম্পানি (Brand)', type: 'text', placeholder: 'যেমন: Pran, Teer, ACI' },
                { id: 'weight', label: 'ওজন / পরিমাপ (Weight/Volume)', type: 'text', placeholder: 'যেমন: 1 Kg, 500ml, 5 Kg' },
                { id: 'expiry', label: 'মেয়াদোত্তীর্ণের তারিখ (Expiry Date)', type: 'date', placeholder: '' }
            ]
        };

        const stored = localStorage.getItem('dokan_cat_dynamic_props_v1');
        if (!stored) {
            localStorage.setItem('dokan_cat_dynamic_props_v1', JSON.stringify(defaultFields));
            return defaultFields;
        }
        try { return JSON.parse(stored); } catch(e) { return defaultFields; }
    },

    saveCategoryDynamicFields(fieldsMap) {
        localStorage.setItem('dokan_cat_dynamic_props_v1', JSON.stringify(fieldsMap));
    },

    // SAAS TENANT MODULE PERMISSIONS MATRIX (SUPER ADMIN CONTROL)
    getAllTenantModulePermissions() {
        const stored = localStorage.getItem('dokan_saas_tenant_modules_v1');
        let map = {};
        if (stored) {
            try { map = JSON.parse(stored); } catch(e) { map = {}; }
        }

        const tenants = this.getSaaSTenants();
        tenants.forEach(t => {
            if (!map[t.id]) {
                map[t.id] = {
                    preset_telecom: true,
                    preset_stationery: true,
                    preset_grocery: true,
                    preset_electronics: true,
                    preset_hybrid: true,
                    telecom: true,
                    stationery: true,
                    grocery: true,
                    electronics: true,
                    flexiload: true,
                    repair: true,
                    tradein: true
                };
            }
        });
        return map;
    },

    saveAllTenantModulePermissions(map) {
        localStorage.setItem('dokan_saas_tenant_modules_v1', JSON.stringify(map));
    },

    // UNIVERSAL COMMON SETTINGS (SYSTEM ADMIN MASTER CONFIG)
    getUniversalCommonSettings() {
        const defaultSettings = {
            platformName: 'দোকান ম্যানেজার SaaS ERP',
            platformFooterText: 'Dokan Manager ERP System',
            supportPhone: '01900000000',
            supportEmail: 'support@dokanmanager.com',
            bkashRate: '1.85',
            nagadRate: '1.50',
            rocketRate: '1.80',
            sessionTimeout: '30',
            backupFreq: 'daily',
            maintenanceMode: 'off'
        };

        const stored = localStorage.getItem('dokan_universal_settings_v1');
        if (!stored) {
            localStorage.setItem('dokan_universal_settings_v1', JSON.stringify(defaultSettings));
            return defaultSettings;
        }
        try { return { ...defaultSettings, ...JSON.parse(stored) }; } catch(e) { return defaultSettings; }
    },

    saveUniversalCommonSettings(settings) {
        localStorage.setItem('dokan_universal_settings_v1', JSON.stringify(settings));
    },

    // BUSINESS MODULES & INDUSTRY PRESETS MANAGEMENT
    getBusinessModules() {
        return [
            {
                id: 'telecom',
                name: 'Telecom & Mobile Accessories',
                titleBn: '📱 টেলিকম ও গ্যাজেট শপ',
                icon: 'fa-mobile-screen-button',
                desc: 'স্মার্টফোন, চার্জার, ক্যাবল, হেডফোন, সিম, ফ্লেক্সিলোড ও সার্ভিসিং ম্যানেজমেন্ট',
                categories: [
                    { id: 'cat-chargers', name: 'Chargers', titleBn: 'চার্জার ও ক্যাবল', icon: 'fa-bolt', isDefault: true },
                    { id: 'cat-phones', name: 'Phones', titleBn: 'স্মার্টফোন (Handset)', icon: 'fa-mobile-screen-button', isDefault: true },
                    { id: 'cat-glass', name: 'Glass', titleBn: 'গ্লাস ও কাভার', icon: 'fa-shield-halved', isDefault: true },
                    { id: 'cat-audio', name: 'Audio', titleBn: 'ইয়ারফোন ও সাউন্ড', icon: 'fa-headphones', isDefault: true },
                    { id: 'cat-power', name: 'Power', titleBn: 'পাওয়ার ব্যাংক', icon: 'fa-battery-full', isDefault: true },
                    { id: 'cat-sim', name: 'SIM', titleBn: 'সিম ও মেমোরি কাভার', icon: 'fa-sim-card', isDefault: true }
                ]
            },
            {
                id: 'stationery',
                name: 'Stationery & Bookshop',
                titleBn: '📚 স্টেশনারি, বই ও বুকশপ',
                icon: 'fa-pen-ruler',
                desc: 'কলম, খাতা, ডায়েরি, বই, ফাইল, পেপার, আর্ট সামগ্রী ও অফিস স্টেশনারি',
                categories: [
                    { id: 'cat-pens', name: 'Pens', titleBn: 'কলম ও পেন্সিল', icon: 'fa-pen', isDefault: true },
                    { id: 'cat-notebooks', name: 'Notebooks', titleBn: 'খাতা ও ডায়েরি', icon: 'fa-book-open', isDefault: true },
                    { id: 'cat-books', name: 'Books', titleBn: 'বই ও প্রকাশনী', icon: 'fa-book', isDefault: true },
                    { id: 'cat-paper', name: 'Paper', titleBn: 'পেপার, ফাইল ও রেজিস্টার', icon: 'fa-file-lines', isDefault: true },
                    { id: 'cat-art', name: 'Art', titleBn: 'আর্ট ও রঙ সামগ্রী', icon: 'fa-palette', isDefault: true },
                    { id: 'cat-office', name: 'Office', titleBn: 'অফিস স্টেশনারি ও ক্যালকুলেটর', icon: 'fa-calculator', isDefault: true }
                ]
            },
            {
                id: 'grocery',
                name: 'Grocery & Super Shop',
                titleBn: '🛒 গ্রোসারি, মুদি ও সুপার শপ',
                icon: 'fa-basket-shopping',
                desc: 'চাল, ডাল, তেল, বিস্কুট, কোল্ড ড্রিংকস, টয়লেট্রিজ ও মেয়াদোত্তীর্ণ মেয়াদী পণ্য',
                categories: [
                    { id: 'cat-staples', name: 'Staples', titleBn: 'চাল, ডাল, চিনি ও তেল', icon: 'fa-wheat-awn', isDefault: true },
                    { id: 'cat-snacks', name: 'Snacks', titleBn: 'স্ন্যাকস, বিস্কুট ও ড্রাই ফুড', icon: 'fa-cookie-bite', isDefault: true },
                    { id: 'cat-beverages', name: 'Beverages', titleBn: 'কোল্ড ড্রিংকস, জুস ও চা', icon: 'fa-wine-bottle', isDefault: true },
                    { id: 'cat-toiletries', name: 'Toiletries', titleBn: 'টয়লেট্রিজ, সাবান ও শ্যাম্পু', icon: 'fa-soap', isDefault: true },
                    { id: 'cat-spices', name: 'Spices', titleBn: 'মসলা ও প্যাকেটজাত পণ্য', icon: 'fa-pepper-hot', isDefault: true },
                    { id: 'cat-dairy', name: 'Dairy', titleBn: 'দুগ্ধজাত পণ্য ও ডিম', icon: 'fa-egg', isDefault: true }
                ]
            },
            {
                id: 'hybrid',
                name: 'Multi-Purpose General Store',
                titleBn: '🏬 মাল্টি-পারপাস জেনারেল শপ',
                icon: 'fa-store',
                desc: 'টেলিকম, স্টেশনারি ও গ্রোসারি সব ধরণের ক্যাটালগ একসাথে মেলাবার সুবিধা',
                categories: [
                    { id: 'cat-gadgets', name: 'Gadgets', titleBn: 'গ্যাজেট ও ইলেকট্রনিক্স', icon: 'fa-plug', isDefault: true },
                    { id: 'cat-pens', name: 'Pens', titleBn: 'স্টেশনারি ও খাতা', icon: 'fa-pen', isDefault: true },
                    { id: 'cat-grocery', name: 'Grocery', titleBn: 'গ্রোসারি ও প্যাকেট পণ্য', icon: 'fa-basket-shopping', isDefault: true },
                    { id: 'cat-personal', name: 'PersonalCare', titleBn: 'পার্সোনাল কেয়ার', icon: 'fa-sparkles', isDefault: true }
                ]
            },
            {
                id: 'electronics',
                name: 'Electronics & Home Appliances',
                titleBn: '⚡ ইলেকট্রনিক্স ও হোম অ্যাপ্লায়েন্স',
                icon: 'fa-tv',
                desc: 'স্মার্ট টিভি, রেফ্রিজারেটর, এসি, ওয়াশিং মেশিন, সিয়াল নম্বর ট্র্যাকিং, গ্যারান্টি ভাউচার ও ইএমআই কিস্তি ক্যাটালগ',
                categories: [
                    { id: 'cat-tv', name: 'TV & Smart LED', titleBn: 'স্মার্ট টিভি ও এলইডি (Smart TV/LED)', icon: 'fa-tv', isDefault: true },
                    { id: 'cat-fridge', name: 'Refrigerator & Freezer', titleBn: 'রেফ্রিজারেটর ও ডিপ ফ্রিজ', icon: 'fa-box-open', isDefault: true },
                    { id: 'cat-ac', name: 'AC & Air Cooler', titleBn: 'এসি ও এয়ার কুলার (Air Conditioner)', icon: 'fa-fan', isDefault: true },
                    { id: 'cat-washing', name: 'Washing Machine', titleBn: 'ওয়াশিং মেশিন ও ড্রায়ার', icon: 'fa-shirt', isDefault: true },
                    { id: 'cat-kitchen', name: 'Kitchen Appliances', titleBn: 'ওভেন, মাইক্রোওয়েভ ও ব্লেন্ডার', icon: 'fa-fire-burner', isDefault: true },
                    { id: 'cat-fans', name: 'Fans & Stabilizers', titleBn: 'ফ্যান, ভোল্টেজ স্ট্যাবিলাইজার ও আইপিএস', icon: 'fa-car-battery', isDefault: true }
                ]
            }
        ];
    },

    getActiveBusinessModule() {
        const list = this.getActiveBusinessModules();
        return list[0] || 'telecom';
    },

    getActiveBusinessModules() {
        const stored = localStorage.getItem('dokan_active_modules_v1');
        if (stored) {
            try {
                const parsed = JSON.parse(stored);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            } catch(e) {}
        }
        const legacy = localStorage.getItem('dokan_active_module_v1');
        return legacy ? [legacy] : ['telecom'];
    },

    setActiveBusinessModule(moduleKey) {
        this.setActiveBusinessModules([moduleKey]);
    },

    setActiveBusinessModules(moduleKeys) {
        const keys = Array.isArray(moduleKeys) && moduleKeys.length > 0 ? moduleKeys : ['telecom'];
        localStorage.setItem('dokan_active_modules_v1', JSON.stringify(keys));
        localStorage.setItem('dokan_active_module_v1', keys[0]);

        const allModules = this.getBusinessModules();
        let mergedCats = [];
        keys.forEach(k => {
            const m = allModules.find(item => item.id === k);
            if (m && Array.isArray(m.categories)) {
                m.categories.forEach(c => {
                    if (!mergedCats.includes(c)) mergedCats.push(c);
                });
            }
        });
        if (mergedCats.length) {
            this.saveCategories(mergedCats);
        }
    },

    // TENANT SAAS MODULE PERMISSIONS MANAGEMENT
    getTenantModulePermissions() {
        const tenantId = this.getCurrentTenantId();
        const storageKey = resolveTenantModuleStorageKey(tenantId);
        const defaultPerms = {
            tenantId,
            planName: 'Enterprise SaaS Plan',
            modules: {
                pos: true,
                inventory: true,
                recharge: true,
                dues: true,
                repair: true,
                tradein: true,
                stickers: true,
                reports: true,
                rbac: true,
                settings: true
            }
        };

        const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(storageKey) : null;
        const legacyStored = typeof localStorage !== 'undefined' ? localStorage.getItem('dokan_tenant_perms_v1') : null;
        const source = stored || legacyStored;
        if (!source) {
            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(storageKey, JSON.stringify(defaultPerms));
            }
            return defaultPerms;
        }

        try {
            const parsed = JSON.parse(source);
            const normalized = {
                ...defaultPerms,
                ...parsed,
                tenantId: parsed.tenantId || tenantId,
                modules: { ...defaultPerms.modules, ...(parsed.modules || {}) }
            };

            if (typeof localStorage !== 'undefined') {
                localStorage.setItem(storageKey, JSON.stringify(normalized));
            }
            return normalized;
        } catch(e) {
            return defaultPerms;
        }
    },

    saveTenantModulePermissions(perms) {
        const tenantId = (perms && perms.tenantId && String(perms.tenantId).trim()) || this.getCurrentTenantId();
        const normalized = {
            ...perms,
            tenantId,
            modules: {
                pos: true,
                inventory: true,
                recharge: true,
                dues: true,
                repair: true,
                tradein: true,
                stickers: true,
                reports: true,
                rbac: true,
                settings: true,
                ...(perms && perms.modules ? perms.modules : {})
            }
        };

        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(resolveTenantModuleStorageKey(tenantId), JSON.stringify(normalized));
            localStorage.setItem('dokan_tenant_perms_v1', JSON.stringify(normalized));
        }

        if (typeof fetch === 'function' && window && window.location && window.location.protocol !== 'file:') {
            fetch(`/api/tenants/${encodeURIComponent(tenantId)}/modules`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ modules: normalized.modules || {} })
            }).catch(() => {});
        }
    },

    // SAAS SYSTEM ADMIN SUBSCRIPTION MANAGEMENT
    getSaaSPlans() {
        return [
            { id: 'plan-basic', name: 'Basic Plan', titleBn: '🥉 বেসিক প্যাকেজ', priceMonthly: 999, desc: 'POS কুইক বিলিং + স্টক ইনভেন্টরি + সাধারণ চালান রসিদ' },
            { id: 'plan-pro', name: 'Pro Plan', titleBn: '🥈 প্রো প্যাকেজ', priceMonthly: 1999, desc: 'বেসিক + মাল্টি-ইন্ডাস্ট্রি মডিউল (টেলিকম/স্টেশনারি/গ্রোসারি) + বাকির খাতা + MFS' },
            { id: 'plan-enterprise', name: 'Enterprise SaaS Plan', titleBn: '👑 এন্টারপ্রাইজ প্যাকেজ', priceMonthly: 3999, desc: 'প্রো + মোবাইল সার্ভিসিং + ট্রেড-ইন + বারকোড স্টিকার হাব + RBAC পারমিশন' }
        ];
    },

    getSaaSTenants() {
        const defaultTenants = [
            {
                id: 'tenant-demo-001',
                shopName: 'লাকী টেলিকম',
                domain: 'demo.dokan.local',
                ownerName: 'লাকী চৌধুরী',
                phone: '01911175276',
                industry: 'telecom',
                planId: 'plan-enterprise',
                plan: 'Enterprise SaaS Plan',
                planName: '👑 এন্টারপ্রাইজ প্যাকেজ',
                status: 'active',
                expiryDate: '2027-12-31',
                paymentStatus: 'paid',
                monthlyFee: 3999,
                discountAmount: 499,
                netFee: 3500,
                billingCycle: 'monthly',
                discountReason: 'লয়াল্টি অফার',
                assignedModules: ['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'rbac', 'settings']
            },
            {
                id: 'shop-102',
                shopName: 'স্টার মোবাইল অ্যান্ড গ্যাজেট',
                domain: 'star.dokan.local',
                ownerName: 'রফিকুল ইসলাম',
                phone: '01712345678',
                industry: 'hybrid',
                planId: 'plan-pro',
                plan: 'Pro Plan',
                planName: '🥈 প্রো প্যাকেজ',
                status: 'active',
                expiryDate: '2026-11-30',
                paymentStatus: 'paid',
                monthlyFee: 1999,
                discountAmount: 0,
                netFee: 1999,
                billingCycle: 'monthly',
                discountReason: '',
                assignedModules: ['pos', 'inventory', 'recharge', 'dues', 'tradein', 'reports', 'settings']
            },
            {
                id: 'shop-103',
                shopName: 'আল-মদিনা টেলিকম অ্যান্ড স্টেশনারি',
                domain: 'medina.dokan.local',
                ownerName: 'তানভীর আহমেদ',
                phone: '01899887766',
                industry: 'stationery',
                planId: 'plan-basic',
                plan: 'Basic Plan',
                planName: '🥉 বেসিক প্যাকেজ',
                status: 'active',
                expiryDate: '2026-10-15',
                paymentStatus: 'paid',
                monthlyFee: 999,
                discountAmount: 0,
                netFee: 999,
                billingCycle: 'monthly',
                discountReason: '',
                assignedModules: ['pos', 'inventory', 'recharge', 'dues', 'reports', 'settings']
            }
        ];

        const stored = localStorage.getItem('dokan_saas_tenants_v1');
        if (!stored) {
            localStorage.setItem('dokan_saas_tenants_v1', JSON.stringify(defaultTenants));
            return defaultTenants;
        }
        try {
            const parsed = JSON.parse(stored);
            const sanitized = Array.isArray(parsed) && parsed.length > 0
                ? parsed.filter(tenant => tenant && tenant.id)
                : defaultTenants;
            localStorage.setItem('dokan_saas_tenants_v1', JSON.stringify(sanitized));
            return sanitized.map(tenant => ({
                monthlyFee: 1500,
                discountAmount: 0,
                netFee: 1500,
                billingCycle: 'monthly',
                discountReason: '',
                ...tenant,
                assignedModules: Array.isArray(tenant.assignedModules) && tenant.assignedModules.length
                    ? tenant.assignedModules
                    : ['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'rbac', 'settings']
            }));
        } catch(e) {
            localStorage.setItem('dokan_saas_tenants_v1', JSON.stringify(defaultTenants));
            return defaultTenants;
        }
    },

    saveSaaSTenants(tenants) {
        localStorage.setItem('dokan_saas_tenants_v1', JSON.stringify(tenants));
        if (this.dbOnline) {
            // Also sync tenants to backend DB
            tenants.forEach(t => {
                fetch(`${API_BASE}/tenants`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        id: t.id,
                        shopName: t.shopName,
                        domain: t.domain || '',
                        planType: t.planId || t.plan || 'basic',
                        status: t.status || 'active'
                    })
                }).catch(() => {});
            });
        }
    },

    getAvailableTenantModules() {
        return [
            { key: 'pos', label: 'POS Billing', labelBn: 'POS কুইক বিলিং', icon: 'fa-cart-shopping' },
            { key: 'inventory', label: 'Inventory Management', labelBn: 'স্টক ও ইনভেন্টরি', icon: 'fa-boxes-stacked' },
            { key: 'electronics', label: 'Electronics', labelBn: 'ইলেকট্রনিক্স', icon: 'fa-tv' },
            { key: 'recharge', label: 'Flexiload & MFS', labelBn: 'ফ্লেক্সিলোড ও MFS', icon: 'fa-bolt' },
            { key: 'dues', label: 'Customer Dues', labelBn: 'কাস্টমার বাকির খাতা', icon: 'fa-book' },
            { key: 'repair', label: 'Repair Management', labelBn: 'মোবাইল সার্ভিসিং', icon: 'fa-screwdriver-wrench' },
            { key: 'tradein', label: 'Trade-in', labelBn: 'পুরাতন ফোন লেনদেন', icon: 'fa-handshake' },
            { key: 'stickers', label: 'Barcode & Stickers', labelBn: 'বারকোড ও স্টিকার', icon: 'fa-barcode' },
            { key: 'reports', label: 'Reports', labelBn: 'লাভ-ক্ষতি ও রিপোর্ট', icon: 'fa-file-invoice-dollar' },
            { key: 'rbac', label: 'RBAC Access', labelBn: 'স্টাফ ও পারমিশন', icon: 'fa-user-shield' },
            { key: 'settings', label: 'Settings & SaaS Control', labelBn: 'দোকান সেটিংস', icon: 'fa-gear' }
        ];
    },

    // SETTINGS
    getCurrentTenantId() {
        if (typeof localStorage === 'undefined') return 'default_shop';
        const stored = localStorage.getItem('dokan_current_tenant_v1');
        return stored && stored.trim() ? stored.trim() : 'tenant-demo-001';
    },

    setCurrentTenant(tenantId) {
        if (typeof localStorage === 'undefined') return;
        if (tenantId && String(tenantId).trim()) {
            localStorage.setItem('dokan_current_tenant_v1', String(tenantId).trim());
        }
    },

    getTenantSettings(tenantId) {
        const targetId = tenantId || this.getCurrentTenantId();
        const tenantKey = resolveSettingsStorageKey(targetId);
        const storedTenant = typeof localStorage !== 'undefined' ? localStorage.getItem(tenantKey) : null;
        
        const tenantInfo = this.getSaaSTenants().find(t => t.id === targetId);
        const defaults = {
            shopName: tenantInfo ? tenantInfo.shopName : 'লাকী টেলিকম',
            shopBranch: 'কালামপুর বাজার, ধামরাই, ঢাকা',
            hotline: tenantInfo ? tenantInfo.phone : '01911175276',
            receiptFooter: '*** ধন্যবাদ আবার আসবেন ***',
            defaultWarranty: '৭ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য',
            vatRate: 0,
            showDueSummary: 'yes',
            receiptPaperSize: '80mm',
            stickerSize: '50x25',
            lowStockLimit: 5,
            flexiRate: 2.7,
            mfsRate: 0.4,
            autoScannerFocus: true,
            language: 'bn',
            theme: 'dark'
        };

        if (!storedTenant) {
            return defaults;
        }
        try {
            return { ...defaults, ...JSON.parse(storedTenant) };
        } catch(e) {
            return defaults;
        }
    },

    saveTenantSettings(tenantId, settings) {
        const targetId = tenantId || this.getCurrentTenantId();
        const tenantKey = resolveSettingsStorageKey(targetId);
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(tenantKey, JSON.stringify(settings));
        }
        if (this.dbOnline) {
            fetch(`${API_BASE}/tenants/${encodeURIComponent(targetId)}/settings`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            }).catch(e => console.warn(e));
        }
    },

    getSettings() {
        return this.getTenantSettings(this.getCurrentTenantId());
    },

    saveSettings(settings) {
        this.saveTenantSettings(this.getCurrentTenantId(), settings);
        if (typeof localStorage !== 'undefined') {
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
        }
    }
};

if (typeof window !== 'undefined') {
    window.DataManager = window.DataManager || DataManager;
    document.addEventListener('DOMContentLoaded', () => {
        window.DataManager.init();
    });
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        resolveSettingsStorageKey,
        getCurrentTenantIdForTest: () => 'default_shop'
    };
}
