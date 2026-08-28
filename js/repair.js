/* ==========================================================================
   Dokan Manager - Mobile Repairing & Job Sheet Manager
   ========================================================================== */

window.RepairManager = {
    init() {
        this.renderRepairTable();
        this.bindEvents();
    },

    bindEvents() {
        const form = document.getElementById('addRepairForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addRepairJob();
            });
        }
    },

    renderRepairTable() {
        const tbody = document.getElementById('repairTbody');
        if (!tbody) return;

        const repairs = DataManager.getRepairs();
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (repairs.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center" style="padding: 2rem; color: var(--text-muted);">${isEn ? 'No mobile repair job sheets found!' : 'কোনো মোবাইল সার্ভিসিং জবশিট এনট্রি নেই!'}</td></tr>`;
            return;
        }

        tbody.innerHTML = repairs.map(r => {
            let statusBadge = 'badge-warning';
            if (r.status === 'Repairing') statusBadge = 'badge-info';
            if (r.status === 'Ready') statusBadge = 'badge-telecom';
            if (r.status === 'Delivered') statusBadge = 'badge-success';

            return `
                <tr>
                    <td><strong style="color:var(--accent-cyan); font-family:monospace;">${r.id}</strong></td>
                    <td>
                        <strong>${r.customer}</strong><br>
                        <small style="color:var(--text-secondary);">${r.phone}</small>
                    </td>
                    <td>${r.model} ${r.passcode ? '<br><small style="color:var(--text-muted);">Pass: '+r.passcode+'</small>' : ''}</td>
                    <td><small>${r.problem}</small></td>
                    <td>৳${r.estCost}</td>
                    <td>৳${r.advance}</td>
                    <td><span class="badge ${statusBadge}">${r.status}</span></td>
                    <td>
                        <select onchange="RepairManager.updateStatus('${r.id}', this.value)" class="input-xs" style="width: auto;">
                            <option value="Pending" ${r.status === 'Pending' ? 'selected' : ''}>Pending</option>
                            <option value="Repairing" ${r.status === 'Repairing' ? 'selected' : ''}>Repairing</option>
                            <option value="Ready" ${r.status === 'Ready' ? 'selected' : ''}>Ready</option>
                            <option value="Delivered" ${r.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                        </select>
                        <button class="btn-text-danger" onclick="RepairManager.deleteRepair('${r.id}')" style="margin-left:4px;"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    addRepairJob() {
        const customer = document.getElementById('repCustName').value.trim();
        const phone = document.getElementById('repCustPhone').value.trim();
        const model = document.getElementById('repDeviceModel').value.trim();
        const passcode = document.getElementById('repDevicePass').value.trim();
        const problem = document.getElementById('repProblemText').value.trim();
        const estCost = parseFloat(document.getElementById('repEstCost').value) || 0;
        const advance = parseFloat(document.getElementById('repAdvance').value) || 0;

        const job = {
            id: 'REP-' + Math.floor(100 + Math.random() * 900),
            customer: customer,
            phone: phone,
            model: model,
            passcode: passcode,
            problem: problem,
            estCost: estCost,
            advance: advance,
            status: 'Pending',
            date: new Date().toISOString().split('T')[0]
        };

        const repairs = DataManager.getRepairs();
        repairs.unshift(job);
        DataManager.saveRepairs(repairs, job);

        document.getElementById('addRepairForm').reset();
        const modal = document.getElementById('addRepairModal');
        if (modal) modal.classList.remove('active');

        this.renderRepairTable();
        if (window.App) window.App.refreshDashboard();
    },

    updateStatus(jobId, newStatus) {
        const repairs = DataManager.getRepairs();
        const j = repairs.find(r => r.id === jobId);
        if (!j) return;

        j.status = newStatus;
        DataManager.saveRepairs(repairs, j);

        this.renderRepairTable();
        if (window.App) window.App.refreshDashboard();
    },

    deleteRepair(jobId) {
        if (!confirm('সার্ভিসিং জেনারেটেড টোকেনটি মুছে ফেলতে চান?')) return;
        DataManager.deleteRepair(jobId);

        this.renderRepairTable();
        if (window.App) window.App.refreshDashboard();
    }
};
