/* ==========================================================================
   Dokan Manager - Advanced Multi-Category Reports, Analytics & Export Hub
   ========================================================================== */

window.ReportsManager = {
    activeTab: 'overview',
    searchQuery: '',

    init() {
        this.activeTab = 'overview';
        this.searchQuery = '';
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
    },

    onDateFilterChange(filterVal) {
        const customWrap = document.getElementById('reportCustomDateWrap');
        if (customWrap) {
            customWrap.style.display = filterVal === 'custom' ? 'flex' : 'none';
        }
        this.calculateProfit();
        this.renderActiveReport();
    },

    switchReportTab(tabKey) {
        this.activeTab = tabKey;

        // Update tab buttons
        document.querySelectorAll('.rep-tab-btn').forEach(btn => {
            if (btn.getAttribute('data-rep-tab') === tabKey) {
                btn.classList.remove('btn-outline');
                btn.classList.add('btn-primary');
            } else {
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline');
            }
        });

        // Toggle views
        const paneOverview = document.getElementById('repPaneOverview');
        const paneDataTable = document.getElementById('repPaneDataTable');

        if (tabKey === 'overview') {
            if (paneOverview) paneOverview.style.display = 'block';
            if (paneDataTable) paneDataTable.style.display = 'none';
        } else {
            if (paneOverview) paneOverview.style.display = 'none';
            if (paneDataTable) paneDataTable.style.display = 'block';
            this.renderActiveReport();
        }
    },

    filterReportTable(query) {
        this.searchQuery = (query || '').toLowerCase().trim();
        this.renderActiveReport();
    },

    isDateInRange(dateStr, filterRange = null) {
        if (!dateStr) return true;
        const filter = filterRange || document.getElementById('reportDateFilter')?.value || 'today';
        if (filter === 'all') return true;

        const now = new Date();
        const itemDate = new Date(dateStr);
        const todayStr = now.toISOString().split('T')[0];

        if (filter === 'today') {
            return dateStr === todayStr;
        } else if (filter === 'yesterday') {
            const yesterday = new Date(now);
            yesterday.setDate(now.getDate() - 1);
            return dateStr === yesterday.toISOString().split('T')[0];
        } else if (filter === 'week') {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(now.getDate() - 7);
            return itemDate >= sevenDaysAgo && itemDate <= now;
        } else if (filter === 'month') {
            const currentYearMonth = now.toISOString().slice(0, 7);
            return dateStr.startsWith(currentYearMonth);
        } else if (filter === 'last_month') {
            const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
            const lastMonthStr = lastMonthDate.toISOString().slice(0, 7);
            return dateStr.startsWith(lastMonthStr);
        } else if (filter === 'custom') {
            const from = document.getElementById('reportFromDate')?.value;
            const to = document.getElementById('reportToDate')?.value;
            if (from && dateStr < from) return false;
            if (to && dateStr > to) return false;
            return true;
        }
        return true;
    },

    calculateProfit() {
        const sales = DataManager.getSales() || [];
        const recharges = DataManager.getRecharges() || [];
        const expenses = DataManager.getExpenses() || [];
        const dues = DataManager.getDues() || [];

        const filterRange = document.getElementById('reportDateFilter')?.value || 'today';

        // 1. Filter Sales
        const filteredSales = sales.filter(s => this.isDateInRange(s.date, filterRange));
        const totalSalesAmt = filteredSales.reduce((sum, s) => sum + (s.total || 0), 0);
        const totalDiscounts = filteredSales.reduce((sum, s) => sum + (s.discount || 0), 0);

        // 2. Gross Margin (Sell - Buy)
        let grossProfit = 0;
        filteredSales.forEach(s => {
            if (Array.isArray(s.items)) {
                s.items.forEach(i => {
                    const buy = i.buyPrice !== undefined ? i.buyPrice : (i.price * 0.7);
                    grossProfit += (i.price - buy) * (i.qty || 1);
                });
            }
            grossProfit -= (s.discount || 0);
        });

        // 3. Filter Recharges & MFS
        const filteredRecharges = recharges.filter(r => r.date ? this.isDateInRange(r.date, filterRange) : true);
        const totalCommission = filteredRecharges.reduce((sum, r) => sum + (r.commission || 0), 0);

        // 4. Filter Expenses
        const filteredExpenses = expenses.filter(e => this.isDateInRange(e.date, filterRange));
        const totalExpenses = filteredExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);

        // 5. Customer Dues
        const totalCustomerDues = dues.reduce((sum, d) => sum + (d.due || 0), 0);

        // 6. Net Profit
        const netProfit = (grossProfit + totalCommission) - totalExpenses;

        // Render KPI Top Cards
        const elSales = document.getElementById('repTotalSales');
        const elOrders = document.getElementById('repTotalOrdersCount');
        const elGross = document.getElementById('repGrossProfit');
        const elComm = document.getElementById('repTotalCommission');
        const elExp = document.getElementById('repTotalExpenses');
        const elExpCount = document.getElementById('repExpenseCount');
        const elNet = document.getElementById('repFinalNetProfit');
        const elDues = document.getElementById('repTotalCustomerDues');
        const elBannerNet = document.getElementById('repFinalNetProfitBanner');

        if (elSales) elSales.textContent = totalSalesAmt.toLocaleString();
        if (elOrders) elOrders.textContent = filteredSales.length;
        if (elGross) elGross.textContent = Math.round(grossProfit).toLocaleString();
        if (elComm) elComm.textContent = totalCommission.toFixed(1);
        if (elExp) elExp.textContent = totalExpenses.toLocaleString();
        if (elExpCount) elExpCount.textContent = filteredExpenses.length;
        if (elNet) elNet.textContent = Math.round(netProfit).toLocaleString();
        if (elDues) elDues.textContent = totalCustomerDues.toLocaleString();
        if (elBannerNet) elBannerNet.textContent = Math.round(netProfit).toLocaleString();

        // Render Overview Statement Table
        const stmtSales = document.getElementById('stmtGrossSales');
        const stmtDisc = document.getElementById('stmtDiscounts');
        const stmtMargin = document.getElementById('stmtGrossMargin');
        const stmtMfs = document.getElementById('stmtMfsCommission');
        const stmtExp = document.getElementById('stmtTotalExpenses');
        const stmtNet = document.getElementById('stmtNetProfit');
        const stmtBadge = document.getElementById('repCurrentPeriodBadge');

        if (stmtSales) stmtSales.textContent = totalSalesAmt.toLocaleString();
        if (stmtDisc) stmtDisc.textContent = totalDiscounts.toLocaleString();
        if (stmtMargin) stmtMargin.textContent = Math.round(grossProfit).toLocaleString();
        if (stmtMfs) stmtMfs.textContent = totalCommission.toFixed(1);
        if (stmtExp) stmtExp.textContent = totalExpenses.toLocaleString();
        if (stmtNet) stmtNet.textContent = Math.round(netProfit).toLocaleString();
        if (stmtBadge) {
            const filterLabels = {
                today: 'আজকের হিসাব (Today)',
                yesterday: 'গতকালের হিসাব (Yesterday)',
                week: 'চলতি সপ্তাহ (This Week)',
                month: 'চলতি মাস (This Month)',
                last_month: 'পূর্বের মাস (Last Month)',
                all: 'সার্বিক হিসাব (All Time)',
                custom: 'কাস্টম রেঞ্জ'
            };
            stmtBadge.textContent = filterLabels[filterRange] || filterRange;
        }
    },

    renderExpenses() {
        const list = document.getElementById('expenseList');
        if (!list) return;

        const expenses = DataManager.getExpenses() || [];
        const filterRange = document.getElementById('reportDateFilter')?.value || 'today';
        const filtered = expenses.filter(e => this.isDateInRange(e.date, filterRange));

        if (filtered.length === 0) {
            list.innerHTML = `<li style="padding: 1rem; color: var(--text-muted); text-align: center;">এই সময়ের মধ্যে কোনো খরচের বিবরণ নেই।</li>`;
            return;
        }

        list.innerHTML = filtered.map(e => `
            <li style="display:flex; justify-content:space-between; align-items:center; padding:0.6rem 0; border-bottom:1px solid var(--border-color); font-size:0.88rem;">
                <div>
                    <strong>${e.type}</strong> ${e.note ? `<small style="color:var(--text-muted);">(${e.note})</small>` : ''}
                    <div style="font-size:0.75rem; color:var(--text-muted);">${e.date || ''}</div>
                </div>
                <div style="display:flex; align-items:center; gap:0.5rem;">
                    <span style="color:var(--accent-rose); font-weight:700;">-৳${e.amount.toLocaleString()}</span>
                    <button class="btn-text-danger btn-xs" onclick="ReportsManager.deleteExpense('${e.id}')" title="মুছুন"><i class="fa-solid fa-trash"></i></button>
                </div>
            </li>
        `).join('');
    },

    addExpense() {
        const type = document.getElementById('expenseType').value;
        const amount = parseFloat(document.getElementById('expenseAmount').value) || 0;
        const note = document.getElementById('expenseNote').value.trim();

        if (amount <= 0) {
            alert('টাকার পরিমাণ ০ এর বেশি হতে হবে!');
            return;
        }

        const newExp = {
            id: 'EXP-' + Math.floor(100 + Math.random() * 900),
            type: type,
            amount: amount,
            note: note,
            date: new Date().toISOString().split('T')[0]
        };

        const expenses = DataManager.getExpenses() || [];
        expenses.unshift(newExp);
        DataManager.saveExpenses(expenses, newExp);

        document.getElementById('expenseForm').reset();
        this.renderExpenses();
        this.calculateProfit();
        if (this.activeTab === 'expenses') this.renderActiveReport();
        if (window.App) window.App.refreshDashboard();
    },

    deleteExpense(id) {
        if (!confirm('খরচের বিবরণটি মুছে ফেলতে চান?')) return;
        DataManager.deleteExpense(id);
        this.renderExpenses();
        this.calculateProfit();
        if (this.activeTab === 'expenses') this.renderActiveReport();
        if (window.App) window.App.refreshDashboard();
    },

    renderActiveReport() {
        const tab = this.activeTab;
        const thead = document.getElementById('reportInteractiveThead');
        const tbody = document.getElementById('reportInteractiveTbody');
        const tfoot = document.getElementById('reportInteractiveTfoot');
        const titleEl = document.getElementById('repDataTableTitle');
        const countBadge = document.getElementById('repRecordCountBadge');

        if (!thead || !tbody || !tfoot) return;

        const q = this.searchQuery;

        if (tab === 'sales') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-cart-shopping color-cyan"></i> বিক্রয় ও ইনভয়েস রিপোর্ট (Sales Invoices Report)';
            const sales = (DataManager.getSales() || []).filter(s => this.isDateInRange(s.date));
            const filtered = sales.filter(s => {
                if (!q) return true;
                const matchId = (s.id || '').toLowerCase().includes(q);
                const matchCust = (s.customer || '').toLowerCase().includes(q) || (s.customerPhone || '').includes(q);
                const matchItems = (s.items || []).some(i => (i.name || '').toLowerCase().includes(q));
                return matchId || matchCust || matchItems;
            });

            thead.innerHTML = `
                <tr>
                    <th>ইনভয়েস #</th>
                    <th>তারিখ ও সময়</th>
                    <th>গ্রাহকের নাম ও ফোন</th>
                    <th>পণ্য সংখ্যা</th>
                    <th>পেমেন্ট মেথড</th>
                    <th>ডিসকাউন্ট</th>
                    <th>মোট বিক্রয় (৳)</th>
                    <th>পরিশোধিত</th>
                    <th>বকেয়া</th>
                </tr>
            `;

            let totalAmt = 0, totalDisc = 0, totalPaid = 0, totalDue = 0;
            tbody.innerHTML = filtered.length ? filtered.map(s => {
                totalAmt += (s.total || 0);
                totalDisc += (s.discount || 0);
                totalPaid += (s.paid !== undefined ? s.paid : s.total);
                totalDue += (s.due || 0);

                return `
                    <tr>
                        <td><strong>${s.id}</strong></td>
                        <td>${s.date} ${s.time || ''}</td>
                        <td><strong>${s.customer || 'সাধারণ ক্রেতা'}</strong> ${s.customerPhone ? `<br><small style="color:var(--text-muted);">${s.customerPhone}</small>` : ''}</td>
                        <td><span class="badge badge-outline">${(s.items || []).length} আইটেম</span></td>
                        <td><span class="badge badge-telecom">${s.paymentMethod || 'Cash'}</span></td>
                        <td style="color:var(--accent-rose);">৳${(s.discount || 0).toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-cyan);">৳${(s.total || 0).toLocaleString()}</td>
                        <td style="color:var(--accent-emerald); font-weight:600;">৳${(s.paid !== undefined ? s.paid : s.total).toLocaleString()}</td>
                        <td style="color:${(s.due || 0) > 0 ? 'var(--accent-rose)' : 'var(--text-muted)'}; font-weight:700;">৳${(s.due || 0).toLocaleString()}</td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="9" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো বিক্রয় রেকর্ড পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="5"><strong>সর্বমোট (${filtered.length} টি ইনভয়েস):</strong></td>
                    <td style="color:var(--accent-rose);">৳${totalDisc.toLocaleString()}</td>
                    <td style="color:var(--accent-cyan); font-size:1rem;">৳${totalAmt.toLocaleString()}</td>
                    <td style="color:var(--accent-emerald);">৳${totalPaid.toLocaleString()}</td>
                    <td style="color:var(--accent-rose);">৳${totalDue.toLocaleString()}</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;

        } else if (tab === 'inventory') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-boxes-stacked color-cyan"></i> স্টক ও ইনভেন্টরি ভ্যালুয়েশন রিপোর্ট (Inventory Valuation)';
            const products = DataManager.getProducts() || [];
            const filtered = products.filter(p => {
                if (!q) return true;
                return (p.name || '').toLowerCase().includes(q) || (p.code || '').toLowerCase().includes(q) || (p.category || '').toLowerCase().includes(q);
            });

            thead.innerHTML = `
                <tr>
                    <th>কোড / বারকোড</th>
                    <th>পণ্যের নাম</th>
                    <th>ক্যাটাগরি</th>
                    <th>মজুদ স্টক</th>
                    <th>ক্রয়মূল্য (Buy ৳)</th>
                    <th>বিক্রয়মূল্য (Sell ৳)</th>
                    <th>মোট ক্রয় ভ্যালু</th>
                    <th>মোট বিক্রয় ভ্যালু</th>
                    <th>প্রত্যাশিত নিট মার্জিন</th>
                </tr>
            `;

            let totalBuyVal = 0, totalSellVal = 0, totalStockQty = 0;
            tbody.innerHTML = filtered.length ? filtered.map(p => {
                const stock = p.stock || 0;
                const buy = p.buyPrice || (p.price * 0.7);
                const sell = p.price || 0;
                const buyVal = buy * stock;
                const sellVal = sell * stock;
                const margin = sellVal - buyVal;

                totalStockQty += stock;
                totalBuyVal += buyVal;
                totalSellVal += sellVal;

                return `
                    <tr>
                        <td><code>${p.code || p.id}</code></td>
                        <td><strong>${p.name}</strong></td>
                        <td><span class="badge badge-outline">${p.category || 'General'}</span></td>
                        <td><span class="badge ${stock > 5 ? 'badge-success' : (stock > 0 ? 'badge-warning' : 'badge-rose')}">${stock} টি</span></td>
                        <td>৳${buy.toLocaleString()}</td>
                        <td>৳${sell.toLocaleString()}</td>
                        <td style="font-weight:600;">৳${Math.round(buyVal).toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-cyan);">৳${Math.round(sellVal).toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-emerald);">+৳${Math.round(margin).toLocaleString()}</td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="9" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো পণ্য পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="3"><strong>মোট প্রোডাক্ট (${filtered.length} টি আইটেম):</strong></td>
                    <td><strong>${totalStockQty} টি</strong></td>
                    <td colspan="2">-</td>
                    <td style="font-size:0.95rem; font-weight:700;">৳${Math.round(totalBuyVal).toLocaleString()}</td>
                    <td style="color:var(--accent-cyan); font-size:0.95rem; font-weight:800;">৳${Math.round(totalSellVal).toLocaleString()}</td>
                    <td style="color:var(--accent-emerald); font-size:0.95rem; font-weight:800;">+৳${Math.round(totalSellVal - totalBuyVal).toLocaleString()}</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;

        } else if (tab === 'dues') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-book color-cyan"></i> বাকির খাতা ও দেনা-পাওনা স্টেটমেন্ট (Customer Dues Ledger)';
            const dues = DataManager.getDues() || [];
            const filtered = dues.filter(d => {
                if (!q) return true;
                return (d.name || '').toLowerCase().includes(q) || (d.phone || '').includes(q) || (d.address || '').toLowerCase().includes(q);
            });

            thead.innerHTML = `
                <tr>
                    <th>গ্রাহকের নাম</th>
                    <th>মোবাইল নম্বর</th>
                    <th>ঠিকানা</th>
                    <th>মোট ক্রয়</th>
                    <th>পরিশোধিত</th>
                    <th>বর্তমান বকেয়া পাওনা</th>
                    <th>সর্বশেষ লেনদেন</th>
                </tr>
            `;

            let totalDueAmt = 0;
            tbody.innerHTML = filtered.length ? filtered.map(d => {
                totalDueAmt += (d.due || 0);
                return `
                    <tr>
                        <td><strong>${d.name}</strong></td>
                        <td>${d.phone || '-'}</td>
                        <td>${d.address || '-'}</td>
                        <td>৳${(d.totalPurchases || d.total || d.due).toLocaleString()}</td>
                        <td style="color:var(--accent-emerald);">৳${(d.paid || 0).toLocaleString()}</td>
                        <td style="font-weight:800; color:var(--accent-rose); font-size:0.95rem;">৳${(d.due || 0).toLocaleString()}</td>
                        <td><small style="color:var(--text-muted);">${d.lastDate || d.date || '-'}</small></td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো বকেয়া রেকর্ড পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="5"><strong>মোট গ্রাহক সংখ্যা (${filtered.length} জন):</strong></td>
                    <td style="color:var(--accent-rose); font-size:1.05rem; font-weight:900;">৳${totalDueAmt.toLocaleString()}</td>
                    <td>-</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;

        } else if (tab === 'expenses') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-receipt color-rose"></i> খরচের পূর্ণাঙ্গ বিবরণী (Expense Statement)';
            const expenses = (DataManager.getExpenses() || []).filter(e => this.isDateInRange(e.date));
            const filtered = expenses.filter(e => {
                if (!q) return true;
                return (e.type || '').toLowerCase().includes(q) || (e.note || '').toLowerCase().includes(q);
            });

            thead.innerHTML = `
                <tr>
                    <th>ভাউচার #</th>
                    <th>তারিখ</th>
                    <th>খরচের বিবরণ / খাত</th>
                    <th>মন্তব্য / নোট</th>
                    <th style="text-align:right;">টাকার পরিমাণ (৳)</th>
                </tr>
            `;

            let totalExp = 0;
            tbody.innerHTML = filtered.length ? filtered.map(e => {
                totalExp += (e.amount || 0);
                return `
                    <tr>
                        <td><code>${e.id}</code></td>
                        <td>${e.date}</td>
                        <td><strong>${e.type}</strong></td>
                        <td>${e.note || '-'}</td>
                        <td style="text-align:right; font-weight:700; color:var(--accent-rose); font-size:0.95rem;">-৳${e.amount.toLocaleString()}</td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="5" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো খরচের রেকর্ড পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="4"><strong>মোট খরচের খাত (${filtered.length} টি):</strong></td>
                    <td style="text-align:right; color:var(--accent-rose); font-size:1.05rem; font-weight:900;">-৳${totalExp.toLocaleString()}</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;

        } else if (tab === 'mfs') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-bolt color-cyan"></i> ফ্লেক্সিলোড ও রিচার্জ লগ (Flexiload & MFS Statement)';
            const recharges = (DataManager.getRecharges() || []).filter(r => r.date ? this.isDateInRange(r.date) : true);
            const filtered = recharges.filter(r => {
                if (!q) return true;
                return (r.operator || '').toLowerCase().includes(q) || (r.phone || '').includes(q) || (r.id || '').toLowerCase().includes(q);
            });

            thead.innerHTML = `
                <tr>
                    <th>ট্রানজেকশন ID</th>
                    <th>তারিখ ও সময়</th>
                    <th>অপারেটর / MFS</th>
                    <th>মোবাইল নম্বর</th>
                    <th>রিচার্জ পরিমাণ (৳)</th>
                    <th>অর্জিত কমিশন (৳)</th>
                    <th>স্ট্যাটাস</th>
                </tr>
            `;

            let totalMfsAmt = 0, totalMfsComm = 0;
            tbody.innerHTML = filtered.length ? filtered.map(r => {
                totalMfsAmt += (r.amount || 0);
                totalMfsComm += (r.commission || 0);
                return `
                    <tr>
                        <td><code>${r.id}</code></td>
                        <td>${r.date || '-'} ${r.time || ''}</td>
                        <td><span class="badge badge-telecom">${r.operator || 'Flexiload'}</span></td>
                        <td><strong>${r.phone}</strong></td>
                        <td style="font-weight:700;">৳${(r.amount || 0).toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-emerald);">+৳${(r.commission || 0).toFixed(1)}</td>
                        <td><span class="badge badge-success">সফল</span></td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="7" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো রিচার্জ রেকর্ড পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="4"><strong>সর্বমোট (${filtered.length} টি ট্রানজেকশন):</strong></td>
                    <td style="font-weight:800; color:var(--accent-cyan);">৳${totalMfsAmt.toLocaleString()}</td>
                    <td style="font-weight:800; color:var(--accent-emerald); font-size:1rem;">+৳${totalMfsComm.toFixed(1)}</td>
                    <td>-</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;

        } else if (tab === 'repair') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-wrench color-cyan"></i> সার্ভিসিং ও মেরামত লগ রিপোর্ট (Repair Services)';
            const repairs = (DataManager.getRepairs() || []).filter(r => r.date ? this.isDateInRange(r.date) : true);
            const filtered = repairs.filter(r => {
                if (!q) return true;
                return (r.customer || '').toLowerCase().includes(q) || (r.device || '').toLowerCase().includes(q) || (r.id || '').toLowerCase().includes(q);
            });

            thead.innerHTML = `
                <tr>
                    <th>টোকেন #</th>
                    <th>তারিখ</th>
                    <th>গ্রাহক ও ফোন</th>
                    <th>ডিভাইসের মডেল</th>
                    <th>সমস্যা</th>
                    <th>পার্টস খরচ</th>
                    <th>সার্ভিস চার্জ (বিল)</th>
                    <th>নিট লাভ</th>
                    <th>স্ট্যাটাস</th>
                </tr>
            `;

            let totalRepairBill = 0, totalRepairProfit = 0;
            tbody.innerHTML = filtered.length ? filtered.map(r => {
                const bill = r.cost || r.total || 0;
                const parts = r.partsCost || 0;
                const profit = bill - parts;
                totalRepairBill += bill;
                totalRepairProfit += profit;

                return `
                    <tr>
                        <td><strong>${r.id}</strong></td>
                        <td>${r.date || '-'}</td>
                        <td><strong>${r.customer}</strong> <br><small style="color:var(--text-muted);">${r.phone || ''}</small></td>
                        <td>${r.device || '-'}</td>
                        <td>${r.issue || '-'}</td>
                        <td>৳${parts.toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-cyan);">৳${bill.toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-emerald);">+৳${profit.toLocaleString()}</td>
                        <td><span class="badge ${r.status === 'delivered' ? 'badge-success' : 'badge-warning'}">${r.status || 'Pending'}</span></td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="9" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো সার্ভিসিং রেকর্ড পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="6"><strong>সর্বমোট (${filtered.length} টি সার্ভিস জব):</strong></td>
                    <td style="font-weight:800; color:var(--accent-cyan); font-size:0.95rem;">৳${totalRepairBill.toLocaleString()}</td>
                    <td style="font-weight:800; color:var(--accent-emerald); font-size:0.95rem;">+৳${totalRepairProfit.toLocaleString()}</td>
                    <td>-</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;

        } else if (tab === 'tradein') {
            if (titleEl) titleEl.innerHTML = '<i class="fa-solid fa-repeat color-cyan"></i> ট্রেড-ইন / ব্যবহৃত ফোন ক্রয়-বিক্রয় রিপোর্ট (Trade-In Records)';
            const tradeins = (DataManager.getTradeins() || []).filter(t => t.date ? this.isDateInRange(t.date) : true);
            const filtered = tradeins.filter(t => {
                if (!q) return true;
                return (t.customer || '').toLowerCase().includes(q) || (t.device || '').toLowerCase().includes(q) || (t.imei || '').includes(q);
            });

            thead.innerHTML = `
                <tr>
                    <th>ট্রেড-ইন ID</th>
                    <th>তারিখ</th>
                    <th>গ্রাহকের নাম ও ফোন</th>
                    <th>পুরাতন ডিভাইস ও IMEI</th>
                    <th>ক্রয়মূল্য (৳)</th>
                    <th>বিক্রয়মূল্য (৳)</th>
                    <th>অর্জিত লাভ</th>
                    <th>বর্তমান স্ট্যাটাস</th>
                </tr>
            `;

            let totalTradeBuy = 0, totalTradeSell = 0;
            tbody.innerHTML = filtered.length ? filtered.map(t => {
                const buy = t.buyPrice || t.price || 0;
                const sell = t.sellPrice || 0;
                const profit = sell > 0 ? (sell - buy) : 0;
                totalTradeBuy += buy;
                totalTradeSell += sell;

                return `
                    <tr>
                        <td><code>${t.id}</code></td>
                        <td>${t.date || '-'}</td>
                        <td><strong>${t.customer}</strong> <br><small style="color:var(--text-muted);">${t.phone || ''}</small></td>
                        <td><strong>${t.device}</strong> <br><small style="color:var(--text-muted); font-family:monospace;">IMEI: ${t.imei || '-'}</small></td>
                        <td style="font-weight:700;">৳${buy.toLocaleString()}</td>
                        <td style="font-weight:700; color:var(--accent-cyan);">${sell > 0 ? `৳${sell.toLocaleString()}` : '<span class="badge badge-outline">স্টকে আছে</span>'}</td>
                        <td style="font-weight:700; color:var(--accent-emerald);">${sell > 0 ? `+৳${profit.toLocaleString()}` : '-'}</td>
                        <td><span class="badge ${t.status === 'sold' ? 'badge-success' : 'badge-warning'}">${t.status || 'In Stock'}</span></td>
                    </tr>
                `;
            }).join('') : `<tr><td colspan="8" style="text-align:center; padding:2rem; color:var(--text-muted);">কোনো ট্রেড-ইন রেকর্ড পাওয়া যায়নি।</td></tr>`;

            tfoot.innerHTML = `
                <tr>
                    <td colspan="4"><strong>সর্বমোট (${filtered.length} টি ডিভাইস):</strong></td>
                    <td style="font-weight:800;">৳${totalTradeBuy.toLocaleString()}</td>
                    <td style="font-weight:800; color:var(--accent-cyan);">৳${totalTradeSell.toLocaleString()}</td>
                    <td style="font-weight:800; color:var(--accent-emerald);">+৳${(totalTradeSell - totalTradeBuy > 0 ? totalTradeSell - totalTradeBuy : 0).toLocaleString()}</td>
                    <td>-</td>
                </tr>
            `;
            if (countBadge) countBadge.textContent = filtered.length;
        }
    },

    /* ==========================================================================
       Export, Print & Sharing Hub
       ========================================================================== */

    printReport() {
        const settings = DataManager.getSettings();
        const tab = this.activeTab;
        const curUser = DataManager.getCurrentUser();

        const tabTitles = {
            'overview': 'আর্থিক লাভ-ক্ষতি ও P&L হিসাব বিবরণী (Financial P&L Statement)',
            'sales': 'বিক্রয় ও চালান রিপোর্ট (Sales & Invoices Report)',
            'inventory': 'স্টক ও ইনভেন্টরি ভ্যালুয়েশন রিপোর্ট (Stock Valuation Report)',
            'dues': 'কাস্টমার বাকির খাতা ও লেজার রিপোর্ট (Customer Dues Ledger)',
            'expense': 'দোকানের ব্যয় ও খরচ বিবরণী (Expense Statement)',
            'recharge': 'ফ্লেক্সিলোড ও মোবাইল ব্যাংকিং রিপোর্ট (MFS & Recharge Log)',
            'repair': 'মোবাইল সার্ভিসিং ও রিপেয়ারিং রিপোর্ট (Repair Services Report)',
            'tradein': 'পুরাতন ডিভাইস এক্সচেঞ্জ ও ট্রেড-ইন রিপোর্ট (Trade-In Records)'
        };

        const title = tabTitles[tab] || 'দোকানের কার্যক্রম রিপোর্ট (Business Activity Report)';
        const dateLabel = document.getElementById('reportDateFilter')?.selectedOptions[0]?.text || 'আজকে';

        // KPI values
        const totalSales = document.getElementById('repTotalSales')?.textContent || '0';
        const grossProfit = document.getElementById('repGrossProfit')?.textContent || '0';
        const commissions = document.getElementById('repTotalCommission')?.textContent || '0';
        const totalExpense = document.getElementById('repTotalExpenses')?.textContent || '0';
        const netProfit = document.getElementById('repNetProfit')?.textContent || '0';

        // Table HTML
        let tableHeaderHtml = '';
        let tableBodyHtml = '';

        if (tab === 'sales') {
            tableHeaderHtml = `
                <tr>
                    <th style="width:6%; text-align:center;">SL</th>
                    <th>ইনভয়েস #</th>
                    <th>তারিখ ও সময়</th>
                    <th>কাস্টমার ও ফোন</th>
                    <th style="text-align:center;">আইটেম</th>
                    <th>পেমেন্ট মাধ্যম</th>
                    <th style="text-align:right;">মূল্য (BDT)</th>
                </tr>
            `;
            const sales = (DataManager.getSales() || []).filter(s => this.isDateInRange(s.date));
            let totalAmount = 0;
            tableBodyHtml = sales.map((s, idx) => {
                totalAmount += (s.total || 0);
                return `
                    <tr>
                        <td style="text-align:center;">${idx + 1}</td>
                        <td><strong>${s.id}</strong></td>
                        <td>${s.date} ${s.time || ''}</td>
                        <td>${s.customer || 'General'}${s.customerPhone ? '<br><small>'+s.customerPhone+'</small>' : ''}</td>
                        <td style="text-align:center;">${(s.items || []).length}</td>
                        <td>${s.paymentMethod || s.payMethod || 'Cash'}</td>
                        <td style="text-align:right; font-weight:700;">৳${Number(s.total || 0).toLocaleString()}</td>
                    </tr>
                `;
            }).join('');
            tableBodyHtml += `
                <tr class="report-summary-row">
                    <td colspan="6" style="text-align:right;"><strong>সর্বমোট বিক্রয়:</strong></td>
                    <td style="text-align:right;">৳${totalAmount.toLocaleString()}</td>
                </tr>
            `;
        } else if (tab === 'inventory') {
            tableHeaderHtml = `
                <tr>
                    <th style="width:6%; text-align:center;">SL</th>
                    <th>কোড</th>
                    <th>প্রোডাক্টের নাম</th>
                    <th>ক্যাটাগরি</th>
                    <th style="text-align:center;">স্টক</th>
                    <th style="text-align:right;">কেনা দাম</th>
                    <th style="text-align:right;">বিক্রয় মূল্য</th>
                    <th style="text-align:right;">মোট স্টক মূল্য</th>
                </tr>
            `;
            const products = DataManager.getProducts() || [];
            let totalStockQty = 0;
            let totalStockVal = 0;
            tableBodyHtml = products.map((p, idx) => {
                const stock = p.stock || 0;
                const buy = p.buyPrice || (p.price * 0.7);
                const sell = p.price || 0;
                totalStockQty += stock;
                totalStockVal += (buy * stock);
                return `
                    <tr>
                        <td style="text-align:center;">${idx + 1}</td>
                        <td><small>${p.code || p.id}</small></td>
                        <td><strong>${p.name}</strong></td>
                        <td>${p.category || '-'}</td>
                        <td style="text-align:center; font-weight:700;">${stock}</td>
                        <td style="text-align:right;">৳${Number(buy).toLocaleString()}</td>
                        <td style="text-align:right;">৳${Number(sell).toLocaleString()}</td>
                        <td style="text-align:right; font-weight:700;">৳${Number(buy * stock).toLocaleString()}</td>
                    </tr>
                `;
            }).join('');
            tableBodyHtml += `
                <tr class="report-summary-row">
                    <td colspan="4" style="text-align:right;"><strong>মোট ইনভেন্টরি ভ্যালুয়েশন:</strong></td>
                    <td style="text-align:center;">${totalStockQty}</td>
                    <td colspan="2"></td>
                    <td style="text-align:right;">৳${totalStockVal.toLocaleString()}</td>
                </tr>
            `;
        } else if (tab === 'dues') {
            tableHeaderHtml = `
                <tr>
                    <th style="width:6%; text-align:center;">SL</th>
                    <th>কাস্টমারের নাম</th>
                    <th>মোবাইল নম্বর</th>
                    <th>ঠিকানা</th>
                    <th style="text-align:right;">মোট বাকি</th>
                    <th style="text-align:right;">মোট জমা</th>
                    <th style="text-align:right;">বর্তমান বাকি (Due)</th>
                </tr>
            `;
            const dues = DataManager.getDues() || [];
            let totalDue = 0;
            tableBodyHtml = dues.map((d, idx) => {
                const currentDue = d.amount || 0;
                totalDue += currentDue;
                return `
                    <tr>
                        <td style="text-align:center;">${idx + 1}</td>
                        <td><strong>${d.name}</strong></td>
                        <td>${d.phone}</td>
                        <td>${d.address || '-'}</td>
                        <td style="text-align:right;">৳${Number(d.totalDebit || currentDue).toLocaleString()}</td>
                        <td style="text-align:right;">৳${Number(d.totalCredit || 0).toLocaleString()}</td>
                        <td style="text-align:right; font-weight:700; color:#e11d48;">৳${Number(currentDue).toLocaleString()}</td>
                    </tr>
                `;
            }).join('');
            tableBodyHtml += `
                <tr class="report-summary-row">
                    <td colspan="6" style="text-align:right;"><strong>সর্বমোট বকেয়া পাওনা:</strong></td>
                    <td style="text-align:right; color:#e11d48;">৳${totalDue.toLocaleString()}</td>
                </tr>
            `;
        } else if (tab === 'expense') {
            tableHeaderHtml = `
                <tr>
                    <th style="width:6%; text-align:center;">SL</th>
                    <th>তারিখ</th>
                    <th>খরচের খাত / ক্যাটাগরি</th>
                    <th>বিবরণ ও বিবরণী</th>
                    <th>পরিশোধ মাধ্যম</th>
                    <th style="text-align:right;">পরিমাণ (BDT)</th>
                </tr>
            `;
            const expenses = (DataManager.getExpenses() || []).filter(e => this.isDateInRange(e.date));
            let totalExp = 0;
            tableBodyHtml = expenses.map((e, idx) => {
                totalExp += (e.amount || 0);
                return `
                    <tr>
                        <td style="text-align:center;">${idx + 1}</td>
                        <td>${e.date}</td>
                        <td><strong>${e.category || 'সাধারণ'}</strong></td>
                        <td>${e.note || e.description || '-'}</td>
                        <td>${e.payMethod || 'Cash'}</td>
                        <td style="text-align:right; font-weight:700;">৳${Number(e.amount || 0).toLocaleString()}</td>
                    </tr>
                `;
            }).join('');
            tableBodyHtml += `
                <tr class="report-summary-row">
                    <td colspan="5" style="text-align:right;"><strong>সর্বমোট দোকান খরচ:</strong></td>
                    <td style="text-align:right;">৳${totalExp.toLocaleString()}</td>
                </tr>
            `;
        } else if (tab === 'recharge') {
            tableHeaderHtml = `
                <tr>
                    <th style="width:6%; text-align:center;">SL</th>
                    <th>তারিখ ও সময়</th>
                    <th>অপারেটর / সার্ভিস</th>
                    <th>মোবাইল নম্বর</th>
                    <th>টাইপ</th>
                    <th style="text-align:right;">টাকার পরিমাণ</th>
                    <th style="text-align:right;">কমিশন লাভ</th>
                </tr>
            `;
            const logs = (DataManager.getRecharges() || []).filter(r => this.isDateInRange(r.date));
            let totalRecharge = 0;
            let totalComm = 0;
            tableBodyHtml = logs.map((r, idx) => {
                totalRecharge += (r.amount || 0);
                totalComm += (r.commission || 0);
                return `
                    <tr>
                        <td style="text-align:center;">${idx + 1}</td>
                        <td>${r.date} ${r.time || ''}</td>
                        <td><strong>${r.operator || 'General'}</strong></td>
                        <td>${r.phone}</td>
                        <td>${r.type || 'Flexiload'}</td>
                        <td style="text-align:right;">৳${Number(r.amount || 0).toLocaleString()}</td>
                        <td style="text-align:right; font-weight:700; color:#10b981;">৳${Number(r.commission || 0).toLocaleString()}</td>
                    </tr>
                `;
            }).join('');
            tableBodyHtml += `
                <tr class="report-summary-row">
                    <td colspan="5" style="text-align:right;"><strong>সর্বমোট রিচার্জ ও কমিশন:</strong></td>
                    <td style="text-align:right;">৳${totalRecharge.toLocaleString()}</td>
                    <td style="text-align:right; color:#10b981;">৳${totalComm.toLocaleString()}</td>
                </tr>
            `;
        } else {
            // Default Overview & P&L Statement
            tableHeaderHtml = `
                <tr>
                    <th style="width:10%; text-align:center;">SL</th>
                    <th>আর্থিক খাতের বিবরণ (Financial Head)</th>
                    <th>টাইপ</th>
                    <th style="text-align:right;">পরিমাণ (BDT)</th>
                </tr>
            `;
            tableBodyHtml = `
                <tr>
                    <td style="text-align:center;">1</td>
                    <td><strong>মোট পণ্য বিক্রয় (Gross Sales Revenue)</strong></td>
                    <td><span style="color:#0284c7;">আয় (+)</span></td>
                    <td style="text-align:right; font-weight:700;">৳${totalSales}</td>
                </tr>
                <tr>
                    <td style="text-align:center;">2</td>
                    <td><strong>পণ্য বিক্রয়ের গ্রস লাভ মার্জিন (Sales Gross Profit)</strong></td>
                    <td><span style="color:#10b981;">মুনাফা (+)</span></td>
                    <td style="text-align:right; font-weight:700; color:#10b981;">৳${grossProfit}</td>
                </tr>
                <tr>
                    <td style="text-align:center;">3</td>
                    <td><strong>ফ্লেক্সিলোড ও মোবাইল ব্যাংকিং কমিশন (MFS Commission)</strong></td>
                    <td><span style="color:#10b981;">কমিশন (+)</span></td>
                    <td style="text-align:right; font-weight:700; color:#10b981;">৳${commissions}</td>
                </tr>
                <tr>
                    <td style="text-align:center;">4</td>
                    <td><strong>দোকানের মোট খরচ ও ব্যয় (Operating Expenses)</strong></td>
                    <td><span style="color:#f43f5e;">ব্যয় (-)</span></td>
                    <td style="text-align:right; font-weight:700; color:#f43f5e;">৳${totalExpense}</td>
                </tr>
                <tr class="report-summary-row" style="font-size:1rem; background:#f0fdf4;">
                    <td colspan="3" style="text-align:right;"><strong>নিট লাভ / মুনাফা (Net Profit P&L):</strong></td>
                    <td style="text-align:right; font-weight:800; color:#047857; font-size:1.15rem;">৳${netProfit}</td>
                </tr>
            `;
        }

        const container = document.getElementById('printableReportDocument');
        if (!container) return;

        const printTime = new Date().toLocaleString('bn-BD', { dateStyle: 'long', timeStyle: 'short' });

        container.innerHTML = `
            <div class="report-doc-header">
                <div class="report-shop-brand">
                    <img src="img/logo.png" alt="Shop Logo" class="report-shop-logo">
                    <div class="report-shop-details">
                        <h2>${settings.shopName || 'লাকী টেলিকম'}</h2>
                        <p>${settings.shopBranch || 'কালামপুর বাজার, ধামরাই, ঢাকা'}</p>
                        <p>হটলাইন: ${settings.hotline || settings.shopPhone || '01911175276'}</p>
                    </div>
                </div>
                <div class="report-doc-meta">
                    <h3>${title}</h3>
                    <p><strong>সময়কাল:</strong> ${dateLabel}</p>
                    <p><strong>প্রিন্ট তারিখ:</strong> ${printTime}</p>
                    <p><strong>প্রস্তুতকারক:</strong> ${curUser ? curUser.name : 'Admin'}</p>
                </div>
            </div>

            <!-- Summary KPI Metric Badges -->
            <div class="report-kpis-bar">
                <div class="report-kpi-pill">
                    <small>মোট বিক্রয় (Sales)</small>
                    <strong>৳${totalSales}</strong>
                </div>
                <div class="report-kpi-pill">
                    <small>গ্রস লাভ (Gross Profit)</small>
                    <strong style="color:#059669;">৳${grossProfit}</strong>
                </div>
                <div class="report-kpi-pill">
                    <small>কমিশন আয় (MFS)</small>
                    <strong>৳${commissions}</strong>
                </div>
                <div class="report-kpi-pill">
                    <small>মোট খরচ (Expense)</small>
                    <strong style="color:#e11d48;">৳${totalExpense}</strong>
                </div>
                <div class="report-kpi-pill" style="border-color:#10b981; background:#f0fdf4;">
                    <small>নিট মুনাফা (Net Profit)</small>
                    <strong style="color:#047857; font-size:1.1rem;">৳${netProfit}</strong>
                </div>
            </div>

            <!-- Table of detailed records -->
            <table class="report-print-table">
                <thead>
                    ${tableHeaderHtml}
                </thead>
                <tbody>
                    ${tableBodyHtml || '<tr><td colspan="8" style="text-align:center; padding:20px; color:#64748b;">কোনো রেকর্ড পাওয়া যায়নি</td></tr>'}
                </tbody>
            </table>

            <!-- Dual Signatures -->
            <div class="report-signatures">
                <div class="report-sig-box">
                    <span>হিসাব প্রস্তুতকারক</span>
                </div>
                <div class="report-sig-box">
                    <span>দোকান মালিক / স্বত্বাধিকারী</span>
                </div>
            </div>

            <div class="report-print-footer">
                ${settings.shopName || 'লাকী টেলিকম'} &bull; ${DataManager.getUniversalCommonSettings().platformFooterText || 'Dokan Manager ERP System'} &bull; গোপনীয় ও অভ্যন্তরীণ হিসাব বিবরণী
            </div>
        `;

        const modal = document.getElementById('reportPrintModal');
        if (modal) {
            modal.classList.add('active');
        }

        setTimeout(() => {
            window.print();
        }, 300);
    },

    exportCSV() {
        const tab = this.activeTab;
        let filename = `Dokan_Manager_Report_${tab}_${new Date().toISOString().split('T')[0]}.csv`;
        let csvRows = [];

        if (tab === 'sales') {
            csvRows.push(['Invoice ID', 'Date', 'Customer', 'Phone', 'Items Count', 'Payment Method', 'Discount', 'Total Amount', 'Paid', 'Due']);
            const sales = (DataManager.getSales() || []).filter(s => this.isDateInRange(s.date));
            sales.forEach(s => {
                csvRows.push([
                    s.id,
                    s.date,
                    `"${s.customer || 'General'}"`,
                    s.customerPhone || '',
                    (s.items || []).length,
                    s.paymentMethod || 'Cash',
                    s.discount || 0,
                    s.total || 0,
                    s.paid !== undefined ? s.paid : s.total,
                    s.due || 0
                ]);
            });
        } else if (tab === 'inventory') {
            csvRows.push(['Code', 'Product Name', 'Category', 'Stock Qty', 'Buy Price', 'Sell Price', 'Total Buy Value', 'Total Sell Value', 'Expected Margin']);
            const products = DataManager.getProducts() || [];
            products.forEach(p => {
                const stock = p.stock || 0;
                const buy = p.buyPrice || (p.price * 0.7);
                const sell = p.price || 0;
                csvRows.push([
                    p.code || p.id,
                    `"${p.name}"`,
                    `"${p.category || 'General'}"`,
                    stock,
                    buy,
                    sell,
                    buy * stock,
                    sell * stock,
                    (sell - buy) * stock
                ]);
            });
        } else if (tab === 'expenses' || tab === 'overview') {
            csvRows.push(['Voucher ID', 'Date', 'Expense Category', 'Note', 'Amount (BDT)']);
            const expenses = (DataManager.getExpenses() || []).filter(e => this.isDateInRange(e.date));
            expenses.forEach(e => {
                csvRows.push([
                    e.id,
                    e.date,
                    `"${e.type}"`,
                    `"${e.note || ''}"`,
                    e.amount
                ]);
            });
        } else if (tab === 'dues') {
            csvRows.push(['Customer Name', 'Phone', 'Address', 'Total Purchase', 'Paid', 'Current Due']);
            const dues = DataManager.getDues() || [];
            dues.forEach(d => {
                csvRows.push([
                    `"${d.name}"`,
                    d.phone || '',
                    `"${d.address || ''}"`,
                    d.totalPurchases || d.total || d.due,
                    d.paid || 0,
                    d.due || 0
                ]);
            });
        } else if (tab === 'mfs') {
            csvRows.push(['Transaction ID', 'Date', 'Operator/MFS', 'Phone', 'Amount', 'Commission']);
            const recharges = (DataManager.getRecharges() || []).filter(r => r.date ? this.isDateInRange(r.date) : true);
            recharges.forEach(r => {
                csvRows.push([
                    r.id,
                    r.date || '',
                    r.operator || 'Flexiload',
                    r.phone,
                    r.amount || 0,
                    r.commission || 0
                ]);
            });
        } else {
            csvRows.push(['Item ID', 'Date', 'Customer', 'Device', 'Amount', 'Status']);
            const items = (DataManager.getRepairs() || []).filter(r => r.date ? this.isDateInRange(r.date) : true);
            items.forEach(r => {
                csvRows.push([r.id, r.date || '', `"${r.customer}"`, `"${r.device || ''}"`, r.cost || 0, r.status || '']);
            });
        }

        // Generate CSV with UTF-8 BOM for Bengali Excel compatibility
        const csvContent = '\uFEFF' + csvRows.map(e => e.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    },

    getFormattedFinancialSummaryText() {
        const sales = document.getElementById('repTotalSales')?.textContent || '0';
        const gross = document.getElementById('repGrossProfit')?.textContent || '0';
        const comm = document.getElementById('repTotalCommission')?.textContent || '0';
        const exp = document.getElementById('repTotalExpenses')?.textContent || '0';
        const net = document.getElementById('repFinalNetProfit')?.textContent || '0';
        const dues = document.getElementById('repTotalCustomerDues')?.textContent || '0';
        const date = new Date().toLocaleDateString('bn-BD');

        const currentTenant = DataManager.getCurrentTenant();
        const shopName = currentTenant ? currentTenant.shopName : 'দোকান ম্যানেজার';

        return `📊 *${shopName} - দৈনিক আর্থিক ও প্রফিট রিপোর্ট*\n📅 তারিখ: ${date}\n----------------------------------\n🛒 মোট বিক্রয়: ৳${sales}\n💰 গ্রস প্রফিট: ৳${gross}\n⚡ MFS ও রিচার্জ কমিশন: ৳${comm}\n💸 মোট দোকান খরচ: -৳${exp}\n----------------------------------\n🏆 *চূড়ান্ত নিট লাভ: ৳${net}*\n📒 মোট কাস্টমার বকেয়া: ৳${dues}\n----------------------------------\n_Generated by Dokan Manager SaaS_`;
    },

    shareWhatsApp() {
        const text = this.getFormattedFinancialSummaryText();
        const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
        window.open(url, '_blank');
    },

    copySummary() {
        const text = this.getFormattedFinancialSummaryText();
        navigator.clipboard.writeText(text).then(() => {
            alert('✅ আর্থিক হিসাবের সারসংক্ষেপ ক্লিপবোর্ডে কপি করা হয়েছে!\nআপনি এটি যেকোনো চ্যাট বা ডকুমেন্টে পেস্ট করতে পারেন।');
        }).catch(() => {
            alert(text);
        });
    }
};
