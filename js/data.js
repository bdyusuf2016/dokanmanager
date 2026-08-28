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

// Initial Seed Data
const defaultProducts = [
    { id: 'PROD-101', name: 'Baseus 20W Fast Charger', category: 'Chargers', buyPrice: 380, sellPrice: 550, stock: 18, barcode: '884920192', imei: [], propsText: '20W PD | Type-C to Type-C | 1 Meter | Color: White' },
    { id: 'PROD-102', name: 'Anker Type-C Braided Cable (1m)', category: 'Chargers', buyPrice: 220, sellPrice: 350, stock: 25, barcode: '884920193', imei: [], propsText: 'USB to Type-C | 1 Meter | Color: Braided Grey' },
    { id: 'PROD-103', name: 'Redmi Note 13 4G (8GB/256GB)', category: 'Phones', buyPrice: 19800, sellPrice: 21500, stock: 4, barcode: '884920194', imei: ['864501049281726', '864501049281727', '864501049281728', '864501049281729'], propsText: 'Xiaomi / Redmi | 8GB / 256GB | Color: Midnight Black' },
    { id: 'PROD-104', name: 'Samsung Galaxy A15 (6GB/128GB)', category: 'Phones', buyPrice: 17200, sellPrice: 18900, stock: 3, barcode: '884920195', imei: ['358920194827110', '358920194827111', '358920194827112'], propsText: 'Samsung | 6GB / 128GB | Color: Blue Black' },
    { id: 'PROD-105', name: 'Samsung A15 Tempered Glass 11D', category: 'Glass', buyPrice: 35, sellPrice: 120, stock: 45, barcode: '884920196', imei: [], propsText: '11D Tempered Glass | Color: Clear' },
    { id: 'PROD-106', name: 'Realme 33W SuperVOOC Charger', category: 'Chargers', buyPrice: 650, sellPrice: 950, stock: 5, barcode: '884920197', imei: [], propsText: '33W SuperVOOC | USB to Type-C | Color: White' },
    { id: 'PROD-107', name: 'Awei T13 TWS Wireless Earbuds', category: 'Audio', buyPrice: 820, sellPrice: 1250, stock: 8, barcode: '884920198', imei: [], propsText: 'TWS Wireless Earbuds | 20 Hours Playtime | Color: Black' },
    { id: 'PROD-108', name: 'Joyroom 10000mAh Power Bank', category: 'Power', buyPrice: 950, sellPrice: 1450, stock: 2, barcode: '884920199', imei: [], propsText: '10,000mAh | 22.5W Fast Charge | Color: Black' },
    { id: 'PROD-109', name: 'Grameenphone 4G SIM Card', category: 'SIM', buyPrice: 110, sellPrice: 200, stock: 30, barcode: '884920200', imei: [], propsText: 'GP 4G SIM Card | Nano SIM' },
    { id: 'PROD-110', name: 'Robi 4G SIM Card', category: 'SIM', buyPrice: 100, sellPrice: 180, stock: 22, barcode: '884920201', imei: [], propsText: 'Robi 4G SIM Card | Nano SIM' }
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
        const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(defaultProducts));
            return defaultProducts;
        }
        return JSON.parse(stored);
    },
    saveProducts(products, targetProduct = null) {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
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
        const stored = localStorage.getItem(STORAGE_KEYS.SALES);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(defaultSales));
            return defaultSales;
        }
        return JSON.parse(stored);
    },
    saveSales(sales, targetSale = null) {
        localStorage.setItem(STORAGE_KEYS.SALES, JSON.stringify(sales));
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
        const stored = localStorage.getItem(STORAGE_KEYS.RECHARGE);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.RECHARGE, JSON.stringify(defaultRecharges));
            return defaultRecharges;
        }
        return JSON.parse(stored);
    },
    saveRecharges(recharges, targetRecharge = null) {
        localStorage.setItem(STORAGE_KEYS.RECHARGE, JSON.stringify(recharges));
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
        const stored = localStorage.getItem(STORAGE_KEYS.DUES);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.DUES, JSON.stringify(defaultDues));
            return defaultDues;
        }
        return JSON.parse(stored);
    },
    saveDues(dues, targetDue = null) {
        localStorage.setItem(STORAGE_KEYS.DUES, JSON.stringify(dues));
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

    // REPAIRS
    getRepairs() {
        const stored = localStorage.getItem(STORAGE_KEYS.REPAIRS);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(defaultRepairs));
            return defaultRepairs;
        }
        return JSON.parse(stored);
    },
    saveRepairs(repairs, targetRepair = null) {
        localStorage.setItem(STORAGE_KEYS.REPAIRS, JSON.stringify(repairs));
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
        const stored = localStorage.getItem(STORAGE_KEYS.TRADEIN);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.TRADEIN, JSON.stringify(defaultTradeIns));
            return defaultTradeIns;
        }
        return JSON.parse(stored);
    },
    saveTradeIns(tradeIns, targetTradeIn = null) {
        localStorage.setItem(STORAGE_KEYS.TRADEIN, JSON.stringify(tradeIns));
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
        const stored = localStorage.getItem(STORAGE_KEYS.EXPENSES);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(defaultExpenses));
            return defaultExpenses;
        }
        return JSON.parse(stored);
    },
    saveExpenses(expenses, targetExpense = null) {
        localStorage.setItem(STORAGE_KEYS.EXPENSES, JSON.stringify(expenses));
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

    // SETTINGS
    getSettings() {
        const defaults = {
            shopName: 'লাকী টেলিকম',
            shopBranch: 'কালামপুর বাজার, ধামরাই, ঢাকা',
            hotline: '01911175276',
            receiptFooter: '*** ধন্যবাদ আবার আসবেন ***',
            defaultWarranty: '৭ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য',
            vatRate: 0,
            showDueSummary: 'yes',
            receiptPaperSize: '80mm',
            stickerSize: '50x25',
            lowStockLimit: 5,
            flexiRate: 2.7,
            mfsRate: 0.4,
            language: 'bn',
            theme: 'dark'
        };
        const stored = localStorage.getItem(STORAGE_KEYS.SETTINGS);
        if (!stored) {
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(defaults));
            return defaults;
        }
        const parsed = JSON.parse(stored);
        if (!parsed.shopName || parsed.shopName === 'যুগান্তর টেলিকম') {
            parsed.shopName = 'লাকী টেলিকম';
            parsed.shopBranch = 'কালামপুর বাজার, ধামরাই, ঢাকা';
            parsed.hotline = '01911175276';
            localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify({ ...defaults, ...parsed }));
        }
        return { ...defaults, ...parsed };
    },
    saveSettings(settings) {
        localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
        if (this.dbOnline) {
            fetch(`${API_BASE}/settings`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(settings)
            }).catch(e => console.warn(e));
        }
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.DataManager.init();
});
