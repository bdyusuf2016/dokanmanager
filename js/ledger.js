/* ==========================================================================
   Dokan Manager - Flexiload/MFS & Customer Due Ledger
   ========================================================================== */

window.LedgerManager = {
    init() {
        this.renderRechargeTable();
        this.renderDuesTable();
        this.bindEvents();
    },

    bindEvents() {
        // Recharge form submission
        const rechargeForm = document.getElementById('rechargeForm');
        if (rechargeForm) {
            rechargeForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addRechargeEntry();
            });
        }

        // Add Customer Due form submission
        const addCustForm = document.getElementById('addCustomerForm');
        if (addCustForm) {
            addCustForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addCustomerDue();
            });
        }

        // Auto commission calculator for MFS & Flexi
        const typeSelect = document.getElementById('mfsTypeSelect');
        const amountInput = document.getElementById('mfsAmount');
        const commissionInput = document.getElementById('mfsCommission');

        if (typeSelect && amountInput && commissionInput) {
            const calculateComm = () => {
                const amt = parseFloat(amountInput.value) || 0;
                const type = typeSelect.value;
                if (type.startsWith('Flexi')) {
                    // Average Flexi commission: ~2.7%
                    commissionInput.value = (amt * 0.027).toFixed(1);
                } else if (type.includes('CashOut')) {
                    // Cash out commission: ~0.4%
                    commissionInput.value = (amt * 0.004).toFixed(1);
                } else if (type.includes('CashIn')) {
                    commissionInput.value = (amt * 0.002).toFixed(1);
                }
            };

            typeSelect.addEventListener('change', calculateComm);
            amountInput.addEventListener('input', calculateComm);
        }
    },

    renderRechargeTable() {
        const tbody = document.getElementById('rechargeTbody');
        if (!tbody) return;

        const recharges = DataManager.getRecharges();
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (recharges.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding: 2rem; color: var(--text-muted);">${isEn ? 'No recharge or MFS transactions logged today!' : 'আজকে কোনো রিচার্জ বা MFS লেনদেন হয়নি!'}</td></tr>`;
            return;
        }

        tbody.innerHTML = recharges.map(r => `
            <tr>
                <td>${r.time}</td>
                <td><span class="badge ${r.type.includes('Flexi') ? 'badge-telecom' : 'badge-warning'}">${r.type}</span></td>
                <td><strong>${r.phone}</strong></td>
                <td>৳${r.amount}</td>
                <td style="color:var(--accent-emerald);">+৳${r.commission}</td>
                <td>
                    <button class="btn-text-danger" onclick="LedgerManager.deleteRecharge('${r.id}')"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    addRechargeEntry() {
        const type = document.getElementById('mfsTypeSelect').value;
        const phone = document.getElementById('mfsCustomerPhone').value.trim();
        const amount = parseFloat(document.getElementById('mfsAmount').value) || 0;
        const commission = parseFloat(document.getElementById('mfsCommission').value) || 0;

        const entry = {
            id: 'RCH-' + Math.floor(100 + Math.random() * 900),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: type,
            phone: phone,
            amount: amount,
            commission: commission
        };

        const recharges = DataManager.getRecharges();
        recharges.unshift(entry);
        DataManager.saveRecharges(recharges, entry);

        document.getElementById('rechargeForm').reset();
        this.renderRechargeTable();
        if (window.App) window.App.refreshDashboard();
    },

    deleteRecharge(id) {
        if (!confirm('ট্রানজেকশনটি মুছে ফেলতে চান?')) return;

        DataManager.deleteRecharge(id);

        this.renderRechargeTable();
        if (window.App) window.App.refreshDashboard();
    },

    /* Customer Due Ledger & Statement Logic */
    activeStatementDueId: null,

    renderDuesTable() {
        const tbody = document.getElementById('duesTbody');
        if (!tbody) return;

        const dues = DataManager.getDues();
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (dues.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding: 2rem; color: var(--text-muted);">${isEn ? 'No customer due accounts found!' : 'কোনো কাস্টমারের বাকির হিসেব নেই!'}</td></tr>`;
            return;
        }

        tbody.innerHTML = dues.map(d => `
            <tr>
                <td><strong>${d.name}</strong></td>
                <td><i class="fa-solid fa-phone" style="font-size:0.75rem; color:var(--accent-cyan);"></i> ${d.phone}</td>
                <td><small style="color:var(--text-secondary);">${d.address || '-'} (${d.notes || ''})</small></td>
                <td>${d.notes || (isEn ? 'General Due' : 'সাধারণ বাকি')}</td>
                <td style="color:var(--accent-rose); font-weight:700; font-size:1.05rem;">৳${d.amount}</td>
                <td>
                    <button class="btn btn-info btn-xs" onclick="LedgerManager.openStatementModal('${d.id}')" title="${isEn ? 'View Statement & History' : 'স্টেটমেন্ট ও লেনদেনের ইতিহাস দেখুন'}">
                        <i class="fa-solid fa-file-invoice-dollar"></i> ${isEn ? 'Statement' : 'স্টেটমেন্ট'}
                    </button>
                    <button class="btn btn-success btn-xs" onclick="LedgerManager.collectDue('${d.id}')" style="margin-left:3px;">
                        <i class="fa-solid fa-hand-holding-dollar"></i> ${isEn ? 'Collect Payment' : 'জমা গ্রহণ'}
                    </button>
                    <button class="btn btn-outline btn-xs" onclick="LedgerManager.sendWhatsAppReminder('${d.phone}', '${d.name}', '${d.amount}')" style="margin-left:3px; color:#25D366; border-color:#25D366;">
                        <i class="fa-brands fa-whatsapp"></i> ${isEn ? 'Reminder' : 'রিমাইন্ডার'}
                    </button>
                    <button class="btn-text-danger" onclick="LedgerManager.deleteDue('${d.id}')" style="margin-left:4px;"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    addCustomerDue() {
        const name = document.getElementById('dueCustName').value.trim();
        const phone = document.getElementById('dueCustPhone').value.trim();
        const address = document.getElementById('dueCustAddress').value.trim();
        const amount = parseFloat(document.getElementById('dueCustAmount').value) || 0;
        const notes = document.getElementById('dueCustNote').value.trim();

        const today = new Date().toISOString().split('T')[0];
        const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        const dueRecord = {
            id: 'DUE-' + Math.floor(100 + Math.random() * 900),
            name: name,
            phone: phone,
            address: address,
            notes: notes,
            amount: amount,
            history: amount > 0 ? [{
                id: 'TXN-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
                date: today,
                time: timeNow,
                type: 'due_added',
                description: 'প্রাথমিক বাকি (Opening Due)',
                debit: amount,
                credit: 0,
                balance: amount,
                note: notes || 'অ্যাকাউন্ট তৈরির বাকি',
                payMethod: '-'
            }] : []
        };

        const dues = DataManager.getDues();
        dues.unshift(dueRecord);
        DataManager.saveDues(dues, dueRecord);

        document.getElementById('addCustomerForm').reset();
        const modal = document.getElementById('addCustomerModal');
        if (modal) modal.classList.remove('active');

        this.renderDuesTable();
        if (window.PosEngine) window.PosEngine.updateCustomerOptions();
        if (window.App) window.App.refreshDashboard();
    },

    collectDue(dueId) {
        const dues = DataManager.getDues();
        const d = dues.find(item => item.id === dueId);
        if (!d) return;

        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        const promptMsg = isEn
            ? `${d.name}'s current due balance is ৳${d.amount}. How much payment to collect today?`
            : `${d.name} এর বর্তমান বাকি: ৳${d.amount}। আজ কত টাকা জমা দিতে চান?`;

        const payInput = prompt(promptMsg, d.amount);
        if (payInput === null) return;

        const payAmount = parseFloat(payInput) || 0;
        if (payAmount <= 0) return;

        const noteInput = prompt(isEn ? 'Payment method / note (e.g. Cash, bKash, Nagad):' : 'পেমেন্ট মাধ্যম বা মন্তব্য (যেমন: ক্যাশ, বিকাশ, নগদ):', 'ক্যাশ');

        const updatedDue = DataManager.addDueTransaction(d.id, {
            type: 'payment',
            description: 'বকেয়া জমা গ্রহণ',
            credit: payAmount,
            debit: 0,
            note: noteInput || 'নগদ জমা',
            payMethod: noteInput || 'Cash'
        });

        if (updatedDue && updatedDue.amount === 0) {
            alert(isEn ? `${d.name}'s due balance has been fully settled!` : `${d.name} এর সমুদয় বাকি পরিশোধ সম্পন্ন হয়েছে!`);
        }

        this.renderDuesTable();
        if (this.activeStatementDueId === dueId) {
            this.renderStatementTable();
        }
        if (window.PosEngine) window.PosEngine.updateCustomerOptions();
        if (window.App) window.App.refreshDashboard();
    },

    deleteDue(dueId) {
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (!confirm(isEn ? 'Delete this due account?' : 'বাকির একাউন্টটি মুছে ফেলতে চান?')) return;
        DataManager.deleteDue(dueId);

        this.renderDuesTable();
        if (window.PosEngine) window.PosEngine.updateCustomerOptions();
        if (window.App) window.App.refreshDashboard();
    },

    sendWhatsAppReminder(phone, name, amount) {
        const settings = DataManager.getSettings();
        const shopName = settings.shopName || 'আমাদের দোকান';
        const hotlineBn = settings.hotline ? ` (যোগাযোগ: ${settings.hotline})` : '';
        const hotlineEn = settings.hotline ? ` (Hotline: ${settings.hotline})` : '';

        const rawPhone = phone.replace(/[^0-9]/g, '');
        const formattedPhone = rawPhone.startsWith('88') ? rawPhone : ('88' + rawPhone);

        const isEn = settings.language === 'en';
        const textMsg = isEn
            ? `Dear ${name}, your current outstanding due balance at ${shopName} is ৳${amount}. Please clear your payment at your earliest convenience${hotlineEn}. Thank you!`
            : `আসসালামু আলাইকুম ${name} ভাই, ${shopName}-এ আপনার বর্তমান বাকির পরিমাণ ৳${amount}। অনুগ্রহ করে সময়সূচি অনুযায়ী পরিশোধ করার জন্য অনুরোধ করা হচ্ছে${hotlineBn}। ধন্যবাদ!`;

        const msg = encodeURIComponent(textMsg);
        window.open(`https://wa.me/${formattedPhone}?text=${msg}`, '_blank');
    },

    /* ==========================================================================
       CUSTOMER STATEMENT MODAL LOGIC
       ========================================================================== */
    openStatementModal(dueId) {
        this.activeStatementDueId = dueId;
        const modal = document.getElementById('customerStatementModal');
        if (!modal) return;

        const dateFilterSelect = document.getElementById('stmtDateFilter');
        if (dateFilterSelect) dateFilterSelect.value = 'all';

        this.renderStatementTable();
        modal.classList.add('active');
    },

    filterStatementHistory() {
        this.renderStatementTable();
    },

    getFilteredStatementHistory(due) {
        if (!due || !Array.isArray(due.history)) return [];
        const filterVal = document.getElementById('stmtDateFilter')?.value || 'all';

        if (filterVal === 'all') return due.history;

        const todayStr = new Date().toISOString().split('T')[0];
        const now = new Date();
        const currentMonthStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

        const lastMonthDate = new Date(now.getFullYear(), now.getMonth() - 1, 1);
        const lastMonthStr = `${lastMonthDate.getFullYear()}-${String(lastMonthDate.getMonth() + 1).padStart(2, '0')}`;

        return due.history.filter(t => {
            if (!t.date) return true;
            if (filterVal === 'today') {
                return t.date === todayStr;
            } else if (filterVal === 'this_month') {
                return t.date.startsWith(currentMonthStr);
            } else if (filterVal === 'last_month') {
                return t.date.startsWith(lastMonthStr);
            }
            return true;
        });
    },

    renderStatementTable() {
        if (!this.activeStatementDueId) return;

        const dues = DataManager.getDues();
        const due = dues.find(d => d.id === this.activeStatementDueId);
        if (!due) return;

        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        // Update Header Cards
        document.getElementById('stmtCustName').textContent = due.name || (isEn ? 'Customer' : 'কাস্টমার');
        document.getElementById('stmtCustPhone').textContent = due.phone || '-';
        document.getElementById('stmtCustAddress').textContent = due.address ? `${due.address} (${due.notes || ''})` : (due.notes || '-');

        const fullHistory = Array.isArray(due.history) ? due.history : [];
        const totalDebits = fullHistory.reduce((sum, t) => sum + (parseFloat(t.debit) || 0), 0);
        const totalCredits = fullHistory.reduce((sum, t) => sum + (parseFloat(t.credit) || 0), 0);
        const netBal = due.amount;

        document.getElementById('stmtTotalDebits').textContent = `৳${totalDebits.toLocaleString()}`;
        document.getElementById('stmtTotalCredits').textContent = `৳${totalCredits.toLocaleString()}`;
        document.getElementById('stmtNetBalance').textContent = `৳${netBal.toLocaleString()}`;

        const filteredTxns = this.getFilteredStatementHistory(due);
        document.getElementById('stmtTxnCount').textContent = filteredTxns.length;

        const tbody = document.getElementById('statementTbody');
        if (!tbody) return;

        if (filteredTxns.length === 0) {
            tbody.innerHTML = `<tr><td colspan="7" class="text-center" style="padding:2rem; color:var(--text-muted);">${isEn ? 'No transaction records found for this period!' : 'এই সময়কালে কোনো লেনদেনের এনট্রি পাওয়া যায়নি!'}</td></tr>`;
            return;
        }

        tbody.innerHTML = filteredTxns.map(t => {
            const isDebit = (parseFloat(t.debit) || 0) > 0;
            const isCredit = (parseFloat(t.credit) || 0) > 0;
            const debitText = isDebit ? `<span style="color:var(--accent-rose); font-weight:700;">+৳${t.debit}</span>` : '-';
            const creditText = isCredit ? `<span style="color:var(--accent-emerald); font-weight:700;">-৳${t.credit}</span>` : '-';

            const typeBadge = isDebit 
                ? `<span class="badge badge-warning" style="font-size:0.75rem;"><i class="fa-solid fa-arrow-up-right-from-square"></i> ${t.description || 'বাকি'}</span>`
                : `<span class="badge badge-success" style="font-size:0.75rem;"><i class="fa-solid fa-arrow-down-left-and-up-right-to-center"></i> ${t.description || 'জমা'}</span>`;

            return `
                <tr>
                    <td><small style="font-weight:600;">${t.date || ''}</small> <span style="font-size:0.75rem; color:var(--text-muted);">${t.time || ''}</span></td>
                    <td>${typeBadge}</td>
                    <td style="text-align:right;">${debitText}</td>
                    <td style="text-align:right;">${creditText}</td>
                    <td style="text-align:right; font-weight:700; color:var(--accent-cyan);">৳${t.balance !== undefined ? t.balance : '-'}</td>
                    <td><small style="color:var(--text-secondary);">${t.note || t.payMethod || '-'}</small></td>
                    <td style="text-align:center;">
                        <button class="btn-text-danger" onclick="LedgerManager.deleteStatementTransaction('${t.id}')" title="${isEn ? 'Delete Transaction Entry' : 'লেনদেন এনট্রি মুছুন'}">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    showAddPaymentFromStatement() {
        if (!this.activeStatementDueId) return;
        const dues = DataManager.getDues();
        const due = dues.find(d => d.id === this.activeStatementDueId);
        if (!due) return;

        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        const amountInput = prompt(isEn ? `Enter collected payment amount for ${due.name} (Current Due: ৳${due.amount}):` : `${due.name} এর জমা গ্রহণের পরিমাণ লিখুন (বর্তমান বাকি: ৳${due.amount}):`, due.amount);
        if (amountInput === null) return;

        const amount = parseFloat(amountInput) || 0;
        if (amount <= 0) return;

        const payMethod = prompt(isEn ? 'Payment Method / Note (e.g., Cash, bKash, Nagad, Bank):' : 'পেমেন্ট মাধ্যম বা নোট (যেমন: ক্যাশ, বিকাশ, নগদ, ব্যাংক):', 'ক্যাশ');

        DataManager.addDueTransaction(due.id, {
            type: 'payment',
            description: 'বকেয়া জমা গ্রহণ',
            credit: amount,
            debit: 0,
            note: payMethod || 'নগদ জমা',
            payMethod: payMethod || 'Cash'
        });

        this.renderDuesTable();
        this.renderStatementTable();
        if (window.PosEngine) window.PosEngine.updateCustomerOptions();
        if (window.App) window.App.refreshDashboard();
    },

    showAddDueFromStatement() {
        if (!this.activeStatementDueId) return;
        const dues = DataManager.getDues();
        const due = dues.find(d => d.id === this.activeStatementDueId);
        if (!due) return;

        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        const amountInput = prompt(isEn ? `Enter new due amount to add for ${due.name}:` : `${due.name} এর নতুন বাকির পরিমাণ যোগ করুন:`, '500');
        if (amountInput === null) return;

        const amount = parseFloat(amountInput) || 0;
        if (amount <= 0) return;

        const desc = prompt(isEn ? 'Item description / note for added due:' : 'নতুন বাকির বিবরণ বা নোট (যেমন: গ্লাস ও ব্যাককাভার ক্রয়):', 'নতুন বাকির পণ্য');

        DataManager.addDueTransaction(due.id, {
            type: 'due_added',
            description: desc || 'নতুন বাকি যোগ',
            debit: amount,
            credit: 0,
            note: desc || '',
            payMethod: '-'
        });

        this.renderDuesTable();
        this.renderStatementTable();
        if (window.PosEngine) window.PosEngine.updateCustomerOptions();
        if (window.App) window.App.refreshDashboard();
    },

    deleteStatementTransaction(txnId) {
        if (!this.activeStatementDueId) return;
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (!confirm(isEn ? 'Delete this statement transaction entry?' : 'এই লেনদেন এনট্রিটি মুছে ফেলতে চান? (ব্যালেন্স পুনরায় হিসাব হবে)')) return;

        DataManager.deleteDueTransaction(this.activeStatementDueId, txnId);

        this.renderDuesTable();
        this.renderStatementTable();
        if (window.PosEngine) window.PosEngine.updateCustomerOptions();
        if (window.App) window.App.refreshDashboard();
    },

    printCustomerStatement() {
        if (!this.activeStatementDueId) return;

        const dues = DataManager.getDues();
        const due = dues.find(d => d.id === this.activeStatementDueId);
        if (!due) return;

        const settings = DataManager.getSettings();

        document.getElementById('printShopName').textContent = settings.shopName || 'লাকী টেলিকম';
        document.getElementById('printShopBranch').textContent = settings.branch || 'কালামপুর বাজার, ধামরাই, ঢাকা';
        document.getElementById('printShopPhone').textContent = `হটলাইন/ফোন: ${settings.hotline || '01911175276'}`;

        document.getElementById('printCustName').textContent = due.name || '-';
        document.getElementById('printCustPhone').textContent = due.phone || '-';
        document.getElementById('printCustAddress').textContent = due.address ? `${due.address} (${due.notes || ''})` : (due.notes || '-');
        document.getElementById('printCustId').textContent = due.id || '-';
        document.getElementById('printStmtDate').textContent = new Date().toLocaleDateString('bn-BD');

        const filteredTxns = this.getFilteredStatementHistory(due);
        const totalDebits = filteredTxns.reduce((sum, t) => sum + (parseFloat(t.debit) || 0), 0);
        const totalCredits = filteredTxns.reduce((sum, t) => sum + (parseFloat(t.credit) || 0), 0);

        document.getElementById('printTotalDebits').textContent = totalDebits.toLocaleString();
        document.getElementById('printTotalCredits').textContent = totalCredits.toLocaleString();
        document.getElementById('printNetBalance').textContent = due.amount.toLocaleString();

        const printTbody = document.getElementById('printStatementTbody');
        if (printTbody) {
            printTbody.innerHTML = filteredTxns.map(t => `
                <tr style="border-bottom:1px solid #cbd5e1;">
                    <td style="border:1px solid #000; padding:6px;">${t.date || ''} ${t.time || ''}</td>
                    <td style="border:1px solid #000; padding:6px;">${t.description || ''} <small>(${t.note || ''})</small></td>
                    <td style="border:1px solid #000; padding:6px; text-align:right;">${(parseFloat(t.debit) || 0) > 0 ? `৳${t.debit}` : '-'}</td>
                    <td style="border:1px solid #000; padding:6px; text-align:right;">${(parseFloat(t.credit) || 0) > 0 ? `৳${t.credit}` : '-'}</td>
                    <td style="border:1px solid #000; padding:6px; text-align:right; font-weight:700;">৳${t.balance !== undefined ? t.balance : '-'}</td>
                </tr>
            `).join('');
        }

        const printableDiv = document.getElementById('printableStatementContent');
        if (!printableDiv) return;

        printableDiv.style.display = 'block';
        document.body.classList.add('is-printing-statement');

        window.print();

        printableDiv.style.display = 'none';
        document.body.classList.remove('is-printing-statement');
    },

    sendStatementWhatsApp() {
        if (!this.activeStatementDueId) return;

        const dues = DataManager.getDues();
        const due = dues.find(d => d.id === this.activeStatementDueId);
        if (!due) return;

        const settings = DataManager.getSettings();
        const shopName = settings.shopName || 'আমাদের দোকান';
        const hotline = settings.hotline ? ` (যোগাযোগ: ${settings.hotline})` : '';

        const rawPhone = due.phone.replace(/[^0-9]/g, '');
        const formattedPhone = rawPhone.startsWith('88') ? rawPhone : ('88' + rawPhone);

        const historyList = this.getFilteredStatementHistory(due).slice(-5); // Recent 5 transactions
        const historyText = historyList.map(t => 
            `• ${t.date}: ${t.description} (${(parseFloat(t.debit) || 0) > 0 ? '+' + t.debit : '-' + t.credit}৳) => ব্যালেন্স: ${t.balance}৳`
        ).join('\n');

        const textMsg = `আসসালামু আলাইকুম ${due.name} ভাই,\n${shopName}-এ আপনার বর্তমান বাকির হিসাবের স্ট্যাটমেন্ট:\n\n*সর্বশেষ লেনদেনসমূহ:*\n${historyText}\n\n*বর্তমান অবশিষ্টাংশ বাকি:* ৳${due.amount}\n\nঅনুগ্রহ করে সময়সূচি অনুযায়ী পরিশোধের ব্যবস্থা করবেন${hotline}। धन्यवाद!`;

        const msg = encodeURIComponent(textMsg);
        window.open(`https://wa.me/${formattedPhone}?text=${msg}`, '_blank');
    }
};
