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
        const payMethodLabels = document.querySelectorAll('.payment-method-group .pay-method');
        const payMethodInputs = document.querySelectorAll('input[name="payMethod"]');

        payMethodInputs.forEach(input => {
            input.addEventListener('change', () => {
                payMethodLabels.forEach(lbl => lbl.classList.remove('active'));
                const activeLabel = input.closest('.pay-method');
                if (activeLabel) activeLabel.classList.add('active');
            });
        });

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

        const products = DataManager.getProducts();
        const filtered = products.filter(p => {
            const matchCat = this.selectedCat === 'all' || p.category === this.selectedCat;
            const matchSearch = !this.searchQuery ||
                p.name.toLowerCase().includes(this.searchQuery) ||
                p.barcode.includes(this.searchQuery) ||
                (p.imei && p.imei.some(i => i.includes(this.searchQuery)));
            return matchCat && matchSearch;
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
                price: prod.sellPrice,
                buyPrice: prod.buyPrice,
                qty: 1,
                selectedImei: prod.imei && prod.imei.length > 0 ? prod.imei[0] : null,
                warranty: '৭ দিনের ওয়ারেন্টি'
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

            if (existingDue) {
                existingDue.amount += total;
                existingDue.notes = (existingDue.notes ? existingDue.notes + ', ' : '') + `মেমো ${saleRecord.id}`;
                DataManager.saveDues(dues, existingDue);
            } else {
                const newDue = {
                    id: 'DUE-' + Math.floor(100 + Math.random() * 900),
                    name: custName || 'সাধারণ কাস্টমার',
                    phone: custPhone || '01700000000',
                    address: 'POS ক্রেডিট মেমো',
                    notes: `ইনভয়েস ${saleRecord.id} এর বাকি টাকা`,
                    amount: total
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
        const recHeaderName = document.querySelector('#printableReceiptContent .receipt-header h2');
        const recHeaderBranch = document.querySelector('#printableReceiptContent .receipt-header p:nth-child(2)');
        const recHeaderPhone = document.querySelector('#printableReceiptContent .receipt-header p:nth-child(3)');
        const recFooterMsg = document.querySelector('#printableReceiptContent .receipt-footer p');

        if (recHeaderName) recHeaderName.textContent = settings.shopName || 'আমাদের দোকান';
        if (recHeaderBranch) recHeaderBranch.textContent = settings.shopBranch || '';
        if (recHeaderPhone) recHeaderPhone.textContent = `${settings.language === 'en' ? 'Hotline' : 'হটলাইন'}: ${settings.hotline || ''}`;
        if (recFooterMsg) recFooterMsg.textContent = settings.receiptFooter || '*** ধন্যবাদ আবার আসবেন ***';

        document.getElementById('recId').textContent = saleRecord.id;
        document.getElementById('recDate').textContent = saleRecord.date + ' (' + saleRecord.time + ')';
        document.getElementById('recCustomer').textContent = saleRecord.customer;
        document.getElementById('recSubtotal').textContent = saleRecord.subtotal.toLocaleString();
        document.getElementById('recDiscount').textContent = saleRecord.discount ? '-' + saleRecord.discount.toLocaleString() : '0';
        document.getElementById('recTotal').textContent = saleRecord.total.toLocaleString();
        const payMethodMap = {
            'Cash': settings.language === 'en' ? 'Cash' : 'ক্যাশ',
            'bKash': settings.language === 'en' ? 'bKash' : 'বিকাশ',
            'Nagad': settings.language === 'en' ? 'Nagad' : 'নগদ',
            'Credit': settings.language === 'en' ? 'Credit / Due' : 'বাকিতে'
        };
        document.getElementById('recPayMethod').textContent = payMethodMap[saleRecord.payMethod] || saleRecord.payMethod;

        // Watermark Stamp (PAID vs UNPAID)
        const watermarkEl = document.getElementById('recWatermark');
        if (watermarkEl) {
            const isUnpaid = saleRecord.payMethod === 'Credit';
            const isEn = settings.language === 'en';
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
                <td style="text-align:center;">${idx + 1}</td>
                <td>${i.name} ${i.selectedImei ? '<br><small>IMEI:'+i.selectedImei+'</small>' : ''}</td>
                <td style="text-align:center;">${i.qty}</td>
                <td style="text-align:right;">${(i.price * i.qty).toLocaleString()}</td>
            </tr>
        `).join('');

        // Open Receipt Modal & apply paper size & QR Code
        const modal = document.getElementById('thermalReceiptModal');
        const paperSelect = document.getElementById('receiptModalPaperSelector');
        const pSize = settings.receiptPaperSize || '80mm';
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
