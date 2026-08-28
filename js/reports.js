/* ==========================================================================
   Dokan Manager - Reports & Financial Profit/Loss Engine
   ========================================================================== */

window.ReportsManager = {
    init() {
        this.renderExpenses();
        this.calculateProfit();
        this.bindEvents();
    },

    bindEvents() {
        const form = document.getElementById('expenseForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addExpense();
            });
        }

        const dateFilter = document.getElementById('reportDateFilter');
        if (dateFilter) {
            dateFilter.addEventListener('change', () => {
                this.calculateProfit();
            });
        }
    },

    renderExpenses() {
        const list = document.getElementById('expenseList');
        if (!list) return;

        const expenses = DataManager.getExpenses();

        if (expenses.length === 0) {
            list.innerHTML = `<li style="padding: 1rem; color: var(--text-muted); text-align: center;">কোনো খরচের এনট্রি নেই।</li>`;
            return;
        }

        list.innerHTML = expenses.map(e => `
            <li style="display:flex; justify-content:space-between; align-items:center; padding:0.6rem 0; border-bottom:1px solid var(--border-color); font-size:0.88rem;">
                <div>
                    <strong>${e.type}</strong> <small style="color:var(--text-muted);">(${e.note || ''})</small>
                </div>
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <span style="color:var(--accent-rose); font-weight:700;">-৳${e.amount}</span>
                    <button class="btn-text-danger" onclick="ReportsManager.deleteExpense('${e.id}')"><i class="fa-solid fa-trash"></i></button>
                </div>
            </li>
        `).join('');
    },

    addExpense() {
        const type = document.getElementById('expenseType').value;
        const amount = parseFloat(document.getElementById('expenseAmount').value) || 0;
        const note = document.getElementById('expenseNote').value.trim();

        const newExp = {
            id: 'EXP-' + Math.floor(100 + Math.random() * 900),
            type: type,
            amount: amount,
            note: note,
            date: new Date().toISOString().split('T')[0]
        };

        const expenses = DataManager.getExpenses();
        expenses.unshift(newExp);
        DataManager.saveExpenses(expenses, newExp);

        document.getElementById('expenseForm').reset();
        this.renderExpenses();
        this.calculateProfit();
        if (window.App) window.App.refreshDashboard();
    },

    deleteExpense(id) {
        if (!confirm('খরচের বিবরণটি মুছে ফেলতে চান?')) return;
        DataManager.deleteExpense(id);

        this.renderExpenses();
        this.calculateProfit();
        if (window.App) window.App.refreshDashboard();
    },

    isDateInRange(dateStr, filterRange) {
        if (!dateStr || filterRange === 'all') return true;

        const now = new Date();
        const itemDate = new Date(dateStr);
        const todayStr = now.toISOString().split('T')[0];

        if (filterRange === 'today') {
            return dateStr === todayStr;
        } else if (filterRange === 'week') {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(now.getDate() - 7);
            return itemDate >= sevenDaysAgo && itemDate <= now;
        } else if (filterRange === 'month') {
            const currentYearMonth = now.toISOString().slice(0, 7);
            return dateStr.startsWith(currentYearMonth);
        }
        return true;
    },

    calculateProfit() {
        const sales = DataManager.getSales();
        const recharges = DataManager.getRecharges();
        const expenses = DataManager.getExpenses();

        const filterRange = document.getElementById('reportDateFilter')?.value || 'today';

        // Filter Sales
        const filteredSales = sales.filter(s => this.isDateInRange(s.date, filterRange));
        const totalSalesAmt = filteredSales.reduce((sum, s) => sum + s.total, 0);

        // Gross Profit (Sell - Buy)
        let grossProfit = 0;
        filteredSales.forEach(s => {
            s.items.forEach(i => {
                const buy = i.buyPrice || 0;
                grossProfit += (i.price - buy) * i.qty;
            });
            grossProfit -= (s.discount || 0);
        });

        // Filter Recharges
        const filteredRecharges = recharges.filter(r => {
            // Recharges may not have a date field, fallback to true if absent or check created_at
            return r.date ? this.isDateInRange(r.date, filterRange) : true;
        });
        const totalCommission = filteredRecharges.reduce((sum, r) => sum + (r.commission || 0), 0);

        // Filter Expenses
        const filteredExpenses = expenses.filter(e => this.isDateInRange(e.date, filterRange));
        const totalExpenses = filteredExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);

        // Net Profit Formula
        const netProfit = (grossProfit + totalCommission) - totalExpenses;

        // Render Report Elements
        document.getElementById('repTotalSales').textContent = totalSalesAmt.toLocaleString();
        document.getElementById('repGrossProfit').textContent = grossProfit.toLocaleString();
        document.getElementById('repTotalCommission').textContent = totalCommission.toFixed(1);
        document.getElementById('repTotalExpenses').textContent = totalExpenses.toLocaleString();
        document.getElementById('repFinalNetProfit').textContent = netProfit.toFixed(1);
    }
};
