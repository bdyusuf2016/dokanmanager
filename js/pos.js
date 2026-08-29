/* ==========================================================================
   Dokan Manager - POS & Billing Engine
   ========================================================================== */

window.PosEngine = {
    cart: [],
    selectedCat: 'all',
    searchQuery: '',

    init() {
        this.renderCatalog();
        this.bindEvents();
        this.updateCustomerOptions();
        this.bindBarcodeScanner();
    },

    bindBarcodeScanner() {
        let buffer = '';
        let lastKeyTime = Date.now();

        document.addEventListener('keydown', (e) => {
            const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
            if (tag === 'input' || tag === 'textarea' || tag === 'select') {
                return;
            }

            const currentTime = Date.now();
            if (currentTime - lastKeyTime > 100) {
                buffer = '';
            }
            lastKeyTime = currentTime;

            if (e.key === 'Enter') {
                if (buffer.length >= 3) {
                    const products = DataManager.getProducts();
                    const matched = products.find(p => p.barcode === buffer || (p.imei && p.imei.includes(buffer)));
                    if (matched) {
                        PosEngine.addToCart(matched.id);
                    }
                    buffer = '';
                    e.preventDefault();
                }
            } else if (e.key.length === 1) {
                buffer += e.key;
            }
        });
    },

    bindEvents() {
        const searchInput = document.getElementById('posSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.toLowerCase().trim();
                this.renderCatalog();
            });
        }

        // Category Pills
        const categoryPills = document.querySelectorAll('#posCategoryPills .pill');
        categoryPills.forEach(pill => {
            pill.addEventListener('click', (e) => {
                categoryPills.forEach(p => p.classList.remove('active'));
                pill.classList.add('active');
                this.selectedCat = pill.dataset.cat;
                this.renderCatalog();
            });
        });

        // Discount input
        const discountInput = document.getElementById('cartDiscountInput');
        if (discountInput) {
            discountInput.addEventListener('input', () => {
                this.renderCartSummary();
            });
        }

        // Payment Method radio selection
        this.bindPaymentMethodRadioEvents();

        // Clear Cart

        // Clear Cart
        const clearBtn = document.getElementById('clearCartBtn');
        if (clearBtn) {
            clearBtn.addEventListener('click', () => {
                this.cart = [];
                this.renderCart();
            });
        }

        // Complete Sale button
        const completeBtn = document.getElementById('completeSaleBtn');
        if (completeBtn) {
            completeBtn.addEventListener('click', () => {
                this.completeSale();
            });
        }

        // Print thermal button in modal
        const printBtn = document.getElementById('printThermalBtn');
        if (printBtn) {
            printBtn.addEventListener('click', () => {
                window.print();
            });
        }
    },

    bindPaymentMethodRadioEvents() {
        const payMethodLabels = document.querySelectorAll('.payment-method-group .pay-method');
        const payMethodInputs = document.querySelectorAll('input[name="payMethod"]');

        payMethodInputs.forEach(input => {
            input.addEventListener('change', () => {
                payMethodLabels.forEach(lbl => lbl.classList.remove('active'));
                const activeLabel = input.closest('.pay-method');
                if (activeLabel) activeLabel.classList.add('active');
            });
        });
    },

    updateCustomerOptions() {
        const select = document.getElementById('cartCustomerSelect');
        if (!select) return;
        const dues = DataManager.getDues();
        select.innerHTML = `<option value="Cash Customer">সাধারণ কাস্টমার (ক্যাশ)</option>`;
        dues.forEach(d => {
            select.innerHTML += `<option value="${d.name} (${d.phone})">${d.name} - ${d.phone}</option>`;
        });
    },

    renderCatalog() {
        const grid = document.getElementById('posProductGrid');
        if (!grid) return;

        const activeModule = DataManager.getActiveBusinessModule();
        const products = DataManager.getProducts();
        const filtered = products.filter(p => {
            const pMod = p.module || (['Pens', 'Notebooks', 'Books', 'Paper', 'Art', 'Office'].includes(p.category) ? 'stationery' : (['Staples', 'Snacks', 'Beverages', 'Toiletries', 'Spices', 'Dairy'].includes(p.category) ? 'grocery' : 'telecom'));
            const matchModule = (activeModule === 'hybrid' || pMod === activeModule);
            const matchCat = this.selectedCat === 'all' || p.category === this.selectedCat;
            const matchSearch = !this.searchQuery ||
                p.name.toLowerCase().includes(this.searchQuery) ||
                p.barcode.includes(this.searchQuery) ||
                (p.imei && p.imei.some(i => i.includes(this.searchQuery)));
            return matchModule && matchCat && matchSearch;
        });

        if (filtered.length === 0) {
            grid.innerHTML = `<div class="col-span-3 text-center" style="padding: 2rem; color: var(--text-muted);">
                <i class="fa-solid fa-box-open" style="font-size: 2.5rem; margin-bottom: 0.5rem;"></i>
                <p>কোনো প্রোডাক্ট পাওয়া যায়নি!</p>
            </div>`;
            return;
        }

        grid.innerHTML = filtered.map(p => `
            <div class="product-card" onclick="PosEngine.addToCart('${p.id}')">
                <span class="cat-tag">${p.category}</span>
                <h4 class="prod-title">${p.name}</h4>
                ${p.propsText ? `<small style="color: var(--text-secondary); font-size: 0.72rem; margin-bottom: 4px; display: block;"><i class="fa-solid fa-tags"></i> ${p.propsText}</small>` : ''}
                <div class="prod-meta">
                    <span class="price">৳${p.sellPrice}</span>
                    <span class="stock-badge ${p.stock <= 5 ? 'low' : ''}">স্টক: ${p.stock}</span>
                </div>
            </div>
        `).join('');
    },

    addToCart(productId) {
        const products = DataManager.getProducts();
        const prod = products.find(p => p.id === productId);
        if (!prod) return;

        if (prod.stock <= 0) {
            alert('দুঃখিত! এই প্রোডাক্টটির স্টক শেষ হয়ে গেছে।');
            return;
        }

        const existing = this.cart.find(item => item.id === productId);
        if (existing) {
            if (existing.qty + 1 > prod.stock) {
                alert(`স্টকে মাত্র ${prod.stock} টি আইটেম রয়েছে।`);
                return;
            }
            existing.qty += 1;
        } else {
            this.cart.push({
                id: prod.id,
                name: prod.name,
                barcode: prod.barcode || '',
                price: prod.sellPrice,
                buyPrice: prod.buyPrice,
                qty: 1,
                selectedImei: prod.imei && prod.imei.length > 0 ? prod.imei[0] : null,
                warranty: prod.warranty || ''
            });
        }

        this.renderCart();
    },

    updateQty(productId, delta) {
        const item = this.cart.find(i => i.id === productId);
        if (!item) return;

        const products = DataManager.getProducts();
        const prod = products.find(p => p.id === productId);

        item.qty += delta;
        if (item.qty > prod.stock) {
            alert(`স্টকে সর্বোচ্চ ${prod.stock} টি প্রোডাক্ট আছে।`);
            item.qty = prod.stock;
        }

        if (item.qty <= 0) {
            this.cart = this.cart.filter(i => i.id !== productId);
        }

        this.renderCart();
    },

    renderCart() {
        const container = document.getElementById('cartItemsContainer');
        const countSpan = document.getElementById('cartItemCount');
        if (!container) return;

        countSpan.textContent = this.cart.reduce((sum, i) => sum + i.qty, 0);

        if (this.cart.length === 0) {
            container.innerHTML = `
                <div class="empty-cart-state" style="text-align: center; padding: 2.5rem 1rem; color: var(--text-muted);">
                    <i class="fa-solid fa-basket-shopping" style="font-size: 2.5rem; margin-bottom: 0.5rem; opacity: 0.5;"></i>
                    <p>কার্ট খালি রয়েছে। প্রোডাক্ট ক্লিক বা স্ক্যান করুন!</p>
                </div>
            `;
            this.renderCartSummary();
            return;
        }

        container.innerHTML = this.cart.map(item => `
            <div class="cart-item-row">
                <div class="cart-item-top">
                    <span>${item.name}</span>
                    <span>৳${item.price * item.qty}</span>
                </div>
                ${item.selectedImei ? `<div style="font-size:0.75rem; color:var(--accent-cyan);">IMEI: ${item.selectedImei}</div>` : ''}
                <div class="cart-item-bottom">
                    <div class="qty-control">
                        <button class="qty-btn" onclick="PosEngine.updateQty('${item.id}', -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="PosEngine.updateQty('${item.id}', 1)">+</button>
                    </div>
                    <span style="font-size: 0.75rem; color: var(--text-muted);">@ ৳${item.price}</span>
                </div>
            </div>
        `).join('');

        this.renderCartSummary();
    },

    renderCartSummary() {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const discountInput = document.getElementById('cartDiscountInput');
        const discount = discountInput ? (parseFloat(discountInput.value) || 0) : 0;
        const grandTotal = Math.max(0, subtotal - discount);

        document.getElementById('cartSubtotal').textContent = subtotal;
        document.getElementById('cartGrandTotal').textContent = grandTotal;
    },

    completeSale() {
        if (this.cart.length === 0) {
            alert('বিক্রি সম্পন্ন করতে কার্টে অন্তত একটি প্রোডাক্ট যোগ করুন!');
            return;
        }

        const customerSelect = document.getElementById('cartCustomerSelect');
        const customer = customerSelect ? customerSelect.value : 'Cash Customer';
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        const discountInput = document.getElementById('cartDiscountInput');
        const discount = discountInput ? (parseFloat(discountInput.value) || 0) : 0;
        const total = Math.max(0, subtotal - discount);

        const selectedPayMethod = document.querySelector('input[name="payMethod"]:checked')?.value || 'Cash';

        const saleRecord = {
            id: 'INV-' + Math.floor(1000 + Math.random() * 9000),
            customer: customer,
            date: new Date().toISOString().split('T')[0],
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            items: [...this.cart],
            subtotal: subtotal,
            discount: discount,
            total: total,
            payMethod: selectedPayMethod
        };

        // If paid by Credit, add to Customer Dues automatically (merging with existing if found)
        if (selectedPayMethod === 'Credit') {
            const dues = DataManager.getDues();
            const custName = customer.split('(')[0].trim();
            const custPhone = customer.includes('(') ? customer.split('(')[1].replace(')', '').trim() : '';

            let existingDue = dues.find(d => 
                (custPhone && d.phone === custPhone) || (d.name.toLowerCase() === custName.toLowerCase())
            );

            const itemsSummary = saleRecord.items.map(i => `${i.name} (x${i.qty})`).join(', ');

            if (existingDue) {
                existingDue.amount += total;
                existingDue.notes = (existingDue.notes ? existingDue.notes + ', ' : '') + `মেমো ${saleRecord.id}`;
                if (!Array.isArray(existingDue.history)) existingDue.history = [];
                existingDue.history.push({
                    id: 'TXN-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
                    date: saleRecord.date,
                    time: saleRecord.time,
                    type: 'due_added',
                    description: `POS পণ্য ক্রয় - মেমো #${saleRecord.id}`,
                    debit: total,
                    credit: 0,
                    balance: existingDue.amount,
                    note: itemsSummary,
                    payMethod: 'Credit'
                });
                DataManager.saveDues(dues, existingDue);
            } else {
                const newDue = {
                    id: 'DUE-' + Math.floor(100 + Math.random() * 900),
                    name: custName || 'সাধারণ কাস্টমার',
                    phone: custPhone || '01700000000',
                    address: 'POS ক্রেডিট মেমো',
                    notes: `ইনভয়েস ${saleRecord.id} এর বাকি টাকা`,
                    amount: total,
                    history: [{
                        id: 'TXN-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
                        date: saleRecord.date,
                        time: saleRecord.time,
                        type: 'due_added',
                        description: `POS পণ্য ক্রয় - মেমো #${saleRecord.id}`,
                        debit: total,
                        credit: 0,
                        balance: total,
                        note: itemsSummary,
                        payMethod: 'Credit'
                    }]
                };
                dues.push(newDue);
                DataManager.saveDues(dues, newDue);
            }
        }

        // Deduct inventory stock
        const products = DataManager.getProducts();
        this.cart.forEach(cartItem => {
            const p = products.find(prod => prod.id === cartItem.id);
            if (p) {
                p.stock = Math.max(0, p.stock - cartItem.qty);
                if (cartItem.selectedImei && p.imei) {
                    p.imei = p.imei.filter(i => i !== cartItem.selectedImei);
                }
            }
        });
        DataManager.saveProducts(products);

        // Commit sale record
        const sales = DataManager.getSales();
        sales.unshift(saleRecord);
        DataManager.saveSales(sales, saleRecord);

        // Populate Printable Receipt Modal with Shop Settings
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';
        const isUnpaid = saleRecord.payMethod === 'Credit';

        const recNameEl = document.getElementById('recShopName');
        const recBranchEl = document.getElementById('recShopBranch');
        const recPhoneEl = document.getElementById('recShopPhone');
        const recFooterEl = document.getElementById('recFooterMsg');
        const recWarrantyEl = document.getElementById('recWarrantyText');
        const recBilledByEl = document.getElementById('recBilledBy');

        if (recNameEl) recNameEl.textContent = settings.shopName || 'আমাদের দোকান';
        if (recBranchEl) recBranchEl.textContent = settings.shopBranch || '';
        if (recPhoneEl) recPhoneEl.textContent = (isEn ? 'Hotline: ' : 'হটলাইন: ') + (settings.hotline || settings.shopPhone || '01911175276');
        if (recFooterEl) recFooterEl.textContent = settings.receiptFooter || '*** ধন্যবাদ আবার আসবেন ***';
        
        // Dynamic Warranty Box: Only show if any item in cart has warranty
        const recWarrantyNoteBox = document.getElementById('recWarrantyNote');
        const hasAnyWarranty = saleRecord.items && saleRecord.items.some(i => i.warranty && i.warranty.trim() !== '');
        if (recWarrantyNoteBox) {
            if (hasAnyWarranty && settings.showWarrantyBox !== false) {
                recWarrantyNoteBox.style.display = 'block';
                if (recWarrantyEl) recWarrantyEl.textContent = settings.defaultWarranty || '৭ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য';
            } else {
                recWarrantyNoteBox.style.display = 'none';
            }
        }

        if (recBilledByEl) {
            const curUser = DataManager.getCurrentUser();
            recBilledByEl.textContent = curUser ? curUser.name : 'Admin';
        }

        const univSettings = DataManager.getUniversalCommonSettings();
        const poweredByEl = document.querySelector('#printableReceiptContent .powered-by');
        if (poweredByEl) {
            poweredByEl.textContent = univSettings.platformFooterText || 'Dokan Manager ERP System';
        }

        document.getElementById('recId').textContent = saleRecord.id;
        document.getElementById('recDate').textContent = saleRecord.date + ' (' + (saleRecord.time || '') + ')';
        document.getElementById('recCustomer').textContent = saleRecord.customer;
        document.getElementById('recSubtotal').textContent = Number(saleRecord.subtotal || saleRecord.total).toLocaleString();
        document.getElementById('recDiscount').textContent = saleRecord.discount ? '-' + Number(saleRecord.discount).toLocaleString() : '0';
        document.getElementById('recTotal').textContent = Number(saleRecord.total).toLocaleString();
        
        // VAT row handling
        const vatRow = document.getElementById('recVatRow');
        const vatVal = document.getElementById('recVat');
        if (vatRow && vatVal) {
            if (saleRecord.vat && Number(saleRecord.vat) > 0) {
                vatVal.textContent = Number(saleRecord.vat).toLocaleString();
                vatRow.style.display = 'flex';
            } else {
                vatRow.style.display = 'none';
            }
        }

        // Paid & Due row handling
        const paidRow = document.getElementById('recPaidRow');
        const paidVal = document.getElementById('recPaid');
        const dueRow = document.getElementById('recDueRow');
        const dueVal = document.getElementById('recDue');

        if (isUnpaid) {
            if (dueRow && dueVal) {
                dueVal.textContent = Number(saleRecord.total).toLocaleString();
                dueRow.style.display = 'flex';
            }
            if (paidRow && paidVal) {
                paidVal.textContent = '0';
                paidRow.style.display = 'flex';
            }
        } else {
            if (dueRow) dueRow.style.display = 'none';
            if (paidRow && paidVal) {
                paidVal.textContent = Number(saleRecord.total).toLocaleString();
                paidRow.style.display = 'flex';
            }
        }

        const payMethodMap = {
            'Cash': isEn ? 'Cash' : 'ক্যাশ',
            'bKash': isEn ? 'bKash' : 'বিকাশ',
            'Nagad': isEn ? 'Nagad' : 'নগদ',
            'Credit': isEn ? 'Credit / Due' : 'বাকিতে'
        };
        document.getElementById('recPayMethod').textContent = payMethodMap[saleRecord.payMethod] || saleRecord.payMethod;

        // Watermark Stamp (PAID vs UNPAID)
        const watermarkEl = document.getElementById('recWatermark');
        if (watermarkEl) {
            if (isUnpaid) {
                watermarkEl.className = 'receipt-watermark unpaid';
                watermarkEl.textContent = isEn ? 'UNPAID' : 'বকেয়া';
            } else {
                watermarkEl.className = 'receipt-watermark paid';
                watermarkEl.textContent = isEn ? 'PAID' : 'পরিশোধিত';
            }
        }

        const recItemsTbody = document.getElementById('recItemsTbody');
        recItemsTbody.innerHTML = saleRecord.items.map((i, idx) => `
            <tr>
                <td style="text-align:center; font-weight:600;">${idx + 1}</td>
                <td>
                    <strong style="color:#0f172a; font-size:0.92rem;">${i.name}</strong>
                    ${i.barcode ? `<div style="color:#64748b; font-family:monospace; font-size:0.75rem; margin-top:1px;"><i class="fa-solid fa-barcode"></i> Barcode: ${i.barcode}</div>` : ''}
                    ${i.selectedImei ? `<div style="color:#0284c7; font-family:monospace; font-size:0.75rem; margin-top:1px;"><i class="fa-solid fa-mobile-screen"></i> IMEI/SN: ${i.selectedImei}</div>` : ''}
                    ${i.warranty ? `<div style="color:#0284c7; font-size:0.75rem; font-weight:600; margin-top:1px;"><i class="fa-solid fa-shield-halved"></i> ওয়ারেন্টি: ${i.warranty}</div>` : ''}
                </td>
                <td style="text-align:center; font-weight:700;">${i.qty}</td>
                <td class="a4-unit-price-col" style="text-align:right; font-weight:600;">৳${Number(i.price).toLocaleString()}</td>
                <td style="text-align:right; font-weight:700; color:#0f172a;">৳${(i.price * i.qty).toLocaleString()}</td>
            </tr>
        `).join('');

        // Open Receipt Modal & apply paper size & QR Code
        const modal = document.getElementById('thermalReceiptModal');
        const paperSelect = document.getElementById('receiptModalPaperSelector');
        const pSize = settings.receiptPaperSize || 'A4';
        if (paperSelect) paperSelect.value = pSize;
        if (window.App) {
            window.App.changeReceiptPaperSize(pSize);
            window.App.renderInvoiceQrCode(saleRecord);
        }

        if (modal) modal.classList.add('active');

        // Clear Cart & reset payment selection
        this.cart = [];
        if (discountInput) discountInput.value = 0;

        const defaultCashRadio = document.querySelector('input[name="payMethod"][value="Cash"]');
        if (defaultCashRadio) {
            defaultCashRadio.checked = true;
            defaultCashRadio.dispatchEvent(new Event('change'));
        }

        this.renderCart();
        this.renderCatalog();

        if (window.App) {
            window.App.refreshDashboard();
        }
    }
};
