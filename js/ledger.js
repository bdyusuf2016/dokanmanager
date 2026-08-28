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

    /* Customer Due Ledger Logic */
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
                    <button class="btn btn-success btn-xs" onclick="LedgerManager.collectDue('${d.id}')">
                        <i class="fa-solid fa-hand-holding-dollar"></i> ${isEn ? 'Collect Payment' : 'জমা গ্রহণ'}
                    </button>
                    <button class="btn btn-outline btn-xs" onclick="LedgerManager.sendWhatsAppReminder('${d.phone}', '${d.name}', '${d.amount}')" style="margin-left:4px; color:#25D366; border-color:#25D366;">
                        <i class="fa-brands fa-whatsapp"></i> ${isEn ? 'Reminder' : 'রিমাইন্ডার'}
                    </button>
                    <button class="btn-text-danger" onclick="LedgerManager.deleteDue('${d.id}')" style="margin-left:6px;"><i class="fa-solid fa-trash"></i></button>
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

        const dueRecord = {
            id: 'DUE-' + Math.floor(100 + Math.random() * 900),
            name: name,
            phone: phone,
            address: address,
            notes: notes,
            amount: amount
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

        d.amount = Math.max(0, d.amount - payAmount);
        if (d.amount === 0) {
            alert(isEn ? `${d.name}'s due balance has been fully settled!` : `${d.name} এর সমুদয় বাকি পরিশোধ সম্পন্ন হয়েছে!`);
        }
        DataManager.saveDues(dues, d);

        this.renderDuesTable();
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
    }
};
