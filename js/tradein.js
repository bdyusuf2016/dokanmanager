/* ==========================================================================
   Dokan Manager - Used Phone Buy/Sell & NID Registry Manager
   ========================================================================== */

window.TradeInManager = {
    init() {
        this.renderTradeInTable();
        this.bindEvents();
    },

    bindEvents() {
        const form = document.getElementById('addTradeInForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addTradeIn();
            });
        }
    },

    renderTradeInTable() {
        const tbody = document.getElementById('tradeinTbody');
        if (!tbody) return;

        const tradeIns = DataManager.getTradeIns();
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (tradeIns.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center" style="padding: 2rem; color: var(--text-muted);">${isEn ? 'No secondhand phone purchase entries found!' : 'কোনো ব্যবহৃত মোবাইল ক্রয়ের এনট্রি নেই!'}</td></tr>`;
            return;
        }

        tbody.innerHTML = tradeIns.map(t => `
            <tr>
                <td>${t.date}</td>
                <td><strong>${t.model}</strong><br><small style="color:var(--text-muted);">${t.condition || 'Used'}</small></td>
                <td><span style="font-family:monospace; color:var(--accent-cyan);">${t.imei}</span></td>
                <td>${t.sellerName}<br><small style="color:var(--text-secondary);">${t.sellerPhone}</small></td>
                <td><span class="badge badge-telecom" title="NID Verified"><i class="fa-solid fa-id-card"></i> ${t.sellerNid}</span></td>
                <td style="font-weight:700;">৳${t.price}</td>
                <td><span class="badge badge-success">${isEn ? 'Stored in Stock' : 'স্টকে সংরক্ষিত'}</span></td>
                <td>
                    <button class="btn btn-outline btn-xs" onclick="TradeInManager.pushToInventory('${t.id}')" title="${isEn ? 'Push item to inventory stock' : 'ইনভেন্টরি স্টকে নতুন ফোন হিসাবে যুক্ত করুন'}">
                        <i class="fa-solid fa-plus"></i> ${isEn ? 'Add to Stock' : 'স্টকে তুলুন'}
                    </button>
                    <button class="btn-text-danger" onclick="TradeInManager.deleteTradeIn('${t.id}')" style="margin-left:4px;"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    addTradeIn() {
        const model = document.getElementById('tradeModel').value.trim();
        const imei = document.getElementById('tradeImei').value.trim();
        const sellerName = document.getElementById('tradeSellerName').value.trim();
        const sellerPhone = document.getElementById('tradeSellerPhone').value.trim();
        const sellerNid = document.getElementById('tradeSellerNid').value.trim();
        const price = parseFloat(document.getElementById('tradePrice').value) || 0;
        const condition = document.getElementById('tradeCondition').value.trim();

        const tradeRecord = {
            id: 'TRD-' + Math.floor(100 + Math.random() * 900),
            date: new Date().toISOString().split('T')[0],
            model: model,
            imei: imei,
            sellerName: sellerName,
            sellerPhone: sellerPhone,
            sellerNid: sellerNid,
            price: price,
            condition: condition
        };

        const tradeIns = DataManager.getTradeIns();
        tradeIns.unshift(tradeRecord);
        DataManager.saveTradeIns(tradeIns, tradeRecord);

        document.getElementById('addTradeInForm').reset();
        const modal = document.getElementById('addTradeInModal');
        if (modal) modal.classList.remove('active');

        this.renderTradeInTable();
        if (window.App) window.App.refreshDashboard();
    },

    pushToInventory(tradeId) {
        const tradeIns = DataManager.getTradeIns();
        const t = tradeIns.find(item => item.id === tradeId);
        if (!t) return;

        const sellPrice = prompt(`${t.model} এর বিক্রয় মূল্য কত দিতে চান? (ক্রয় মূল্য: ৳${t.price})`, t.price + 1500);
        if (sellPrice === null) return;

        const newProd = {
            id: 'PROD-U' + Math.floor(100 + Math.random() * 900),
            name: `${t.model} (Used/Pre-owned)`,
            category: 'Phones',
            buyPrice: t.price,
            sellPrice: parseFloat(sellPrice) || (t.price + 1500),
            stock: 1,
            barcode: t.imei.slice(0, 10),
            imei: [t.imei]
        };

        const products = DataManager.getProducts();
        products.unshift(newProd);
        DataManager.saveProducts(products, newProd);

        alert(`${t.model} সাফল্যজনকভাবে স্টকে যোগ করা হয়েছে!`);
        if (window.InventoryManager) window.InventoryManager.renderInventoryTable();
        if (window.PosEngine) window.PosEngine.renderCatalog();
    },

    deleteTradeIn(tradeId) {
        if (!confirm('রেকর্ডটি মুছে ফেলতে চান?')) return;
        DataManager.deleteTradeIn(tradeId);

        this.renderTradeInTable();
    }
};
