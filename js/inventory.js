/* ==========================================================================
   Dokan Manager - Inventory & Barcode Stencil Manager with Dynamic Category Properties
   ========================================================================== */

window.InventoryManager = {
    init() {
        this.renderInventoryTable();
        this.bindEvents();
        this.renderDynamicProps('Chargers'); // Initial default rendering
    },

    bindEvents() {
        const searchInput = document.getElementById('invSearchInput');
        const categorySelect = document.getElementById('invCategorySelect');
        const stockStatusSelect = document.getElementById('invStockStatusSelect');

        if (searchInput) searchInput.addEventListener('input', () => this.renderInventoryTable());
        if (categorySelect) categorySelect.addEventListener('change', () => this.renderInventoryTable());
        if (stockStatusSelect) stockStatusSelect.addEventListener('change', () => this.renderInventoryTable());

        // Dynamic category property switcher in Modal
        const modalCatSelect = document.getElementById('newProdCat');
        if (modalCatSelect) {
            modalCatSelect.addEventListener('change', (e) => {
                this.renderDynamicProps(e.target.value);
            });
        }

        // Add Product Form Submit
        const addProductForm = document.getElementById('addProductForm');
        if (addProductForm) {
            addProductForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.addNewProduct();
            });
        }
    },

    onCustomPropSelectChange(selectElem, customInputId) {
        const customInput = document.getElementById(customInputId);
        if (!customInput) return;
        if (selectElem.value === 'custom') {
            customInput.style.display = 'block';
            customInput.focus();
        } else {
            customInput.style.display = 'none';
        }
    },

    renderDynamicProps(category) {
        const container = document.getElementById('dynamicCategoryProps');
        if (!container) return;

        const customFieldsMap = DataManager.getCategoryDynamicFields();
        let catFields = customFieldsMap[category];

        if (!catFields && category) {
            const categories = DataManager.getCategories();
            const foundCat = categories.find(c => c.name === category || c.titleBn === category);
            if (foundCat) {
                catFields = customFieldsMap[foundCat.name] || customFieldsMap[foundCat.titleBn];
            }
        }

        if (!catFields || !catFields.length) {
            const lowerCat = (category || '').toLowerCase();
            if (lowerCat.includes('phones') || lowerCat.includes('smartphones') || lowerCat.includes('মোবাইল') || lowerCat.includes('ফোন') || lowerCat.includes('handset')) {
                catFields = [
                    { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Samsung, Xiaomi, Vivo' },
                    { id: 'ram_rom', label: 'র্যাম ও স্টোরেজ (RAM/ROM)', type: 'text', placeholder: 'যেমন: 8GB/128GB, 4GB/64GB' },
                    { id: 'color', label: 'কালার (Color)', type: 'text', placeholder: 'যেমন: Black, Blue, Silver' },
                    { id: 'warranty', label: 'ওয়ারেন্টি (Warranty)', type: 'text', placeholder: 'যেমন: 1 Year Official' }
                ];
            } else if (lowerCat.includes('chargers') || lowerCat.includes('cables') || lowerCat.includes('চার্জার') || lowerCat.includes('কেবল')) {
                catFields = [
                    { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Anker, Remax, Baseus' },
                    { id: 'wattage', label: 'ওয়াট / স্পেসিফিকেশন (Wattage)', type: 'text', placeholder: 'যেমন: 20W, 65W, Fast Charging' },
                    { id: 'warranty', label: 'ওয়ারেন্টি (Warranty)', type: 'text', placeholder: 'যেমন: 6 Months' }
                ];
            } else if (lowerCat.includes('notebooks') || lowerCat.includes('books') || lowerCat.includes('pens') || lowerCat.includes('বই') || lowerCat.includes('স্টেশনারি')) {
                catFields = [
                    { id: 'brand', label: 'পাবলিকেশন / ব্র্যান্ড (Publisher/Brand)', type: 'text', placeholder: 'যেমন: Matador, Lira, অক্ষরপত্র' },
                    { id: 'pages', label: 'পৃষ্ঠা সংখ্যা / টাইপ (Pages/Type)', type: 'text', placeholder: 'যেমন: 120 Pages, Hard Cover, A4' }
                ];
            } else if (lowerCat.includes('tv') || lowerCat.includes('refrigerator') || lowerCat.includes('ac') || lowerCat.includes('washing') || lowerCat.includes('appliances') || lowerCat.includes('ইলেকট্রনিক্স') || lowerCat.includes('ফ্রিজ') || lowerCat.includes('এসি') || lowerCat.includes('ওভেন')) {
                catFields = [
                    { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Walton, Singer, Samsung, LG, Haier' },
                    { id: 'model_no', label: 'মডেল নম্বর (Model No)', type: 'text', placeholder: 'जैसे/যেমন: WFC-3D8-GDEL, AR18CY5' },
                    { id: 'serial_no', label: 'সিরিয়াল নম্বর (Serial No / S/N)', type: 'text', placeholder: 'যেমন: SN-88992026-X' },
                    { id: 'capacity_size', label: 'ক্যাপাসিটি / সাইজ (Capacity/Size)', type: 'text', placeholder: 'যেমন: 1.5 Ton, 43 Inch, 380 Liters' },
                    { id: 'warranty_comp', label: 'কম্প্রেসর / মোটর ওয়ারেন্টি', type: 'text', placeholder: 'যেমন: 10 Years Compressor Warranty' },
                    { id: 'energy_rating', label: 'স্টার রেটিং / ইনভার্টার (Energy)', type: 'text', placeholder: 'যেমন: 5 Star Inverter' }
                ];
            } else if (lowerCat.includes('grocery') || lowerCat.includes('spices') || lowerCat.includes('গ্রোসারি') || lowerCat.includes('মসলা') || lowerCat.includes('খাদ্য')) {
                catFields = [
                    { id: 'weight', label: 'ওজন / পরিমাণ (Weight/Vol)', type: 'text', placeholder: 'যেমন: 500g, 1kg, 5kg, 1L' },
                    { id: 'expiry', label: 'মেয়াদের তারিখ (Expiry Date)', type: 'date', placeholder: '' }
                ];
            } else {
                catFields = [
                    { id: 'brand', label: 'ব্র্যান্ড / ব্র্যান্ড নাম (Brand)', type: 'text', placeholder: 'যেমন: Brand Name' },
                    { id: 'variant', label: 'ভ্যারিয়েন্ট / সাইজ (Variant/Size)', type: 'text', placeholder: 'যেমন: Standard, Large, Red' }
                ];
            }
        }

        let html = catFields.map(f => `
            <div class="form-group">
                <label>${f.label}</label>
                <input type="${f.type || 'text'}" id="dynField_${f.id}" class="form-control dyn-custom-field" data-label="${f.label}" placeholder="${f.placeholder || ''}">
            </div>
        `).join('');

        html += `
            <div class="form-group" style="grid-column: span 2;">
                <label style="color:var(--accent-color); font-size:0.82rem;"><i class="fa-solid fa-pen-to-square"></i> অতিরিক্ত কাস্টম স্পেসিফিকেশন / নোট (Optional Custom Note)</label>
                <input type="text" id="dynPropCustomNote" class="form-control form-control-sm" placeholder="যেমন: MFi Certified | 2 Years Warranty | Premium Quality">
            </div>
        `;

        container.innerHTML = html;
    },

    openAddProductModal() {
        const modalCatSelect = document.getElementById('newProdCat');
        if (modalCatSelect) {
            const categories = DataManager.getCategories();
            if (categories.length) {
                modalCatSelect.innerHTML = categories.map(c => `<option value="${c.name}">📂 ${c.titleBn || c.name}</option>`).join('');
            }
            const cat = modalCatSelect.value || (categories[0] ? categories[0].name : 'Chargers');
            this.renderDynamicProps(cat);
        }
        const modal = document.getElementById('addProductModal');
        if (modal) modal.classList.add('active');
    },

    renderInventoryTable() {
        const tbody = document.getElementById('inventoryTbody');
        if (!tbody) return;

        const activeModule = DataManager.getActiveBusinessModule();
        const products = DataManager.getProducts();

        const search = document.getElementById('invSearchInput')?.value.toLowerCase().trim() || '';
        const cat = document.getElementById('invCategorySelect')?.value || 'all';
        const stockStatus = document.getElementById('invStockStatusSelect')?.value || 'all';

        const filtered = products.filter(p => {
            const pMod = p.module || (['Pens', 'Notebooks', 'Books', 'Paper', 'Art', 'Office'].includes(p.category) ? 'stationery' : (['Staples', 'Snacks', 'Beverages', 'Toiletries', 'Spices', 'Dairy'].includes(p.category) ? 'grocery' : 'telecom'));
            const matchModule = (activeModule === 'hybrid' || pMod === activeModule);
            const matchSearch = !search || p.name.toLowerCase().includes(search) || p.barcode.includes(search) || (p.imei && p.imei.some(i => i.includes(search)));
            const matchCat = cat === 'all' || p.category === cat;
            const matchStock = stockStatus === 'all' || (stockStatus === 'low' ? p.stock <= 5 : p.stock > 5);
            return matchModule && matchSearch && matchCat && matchStock;
        });

        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="8" class="text-center" style="padding: 2rem; color: var(--text-muted);">${isEn ? 'No inventory items found!' : 'কোনো স্টক আইটেম পাওয়া যায়নি!'}</td></tr>`;
            return;
        }

        tbody.innerHTML = filtered.map(p => `
            <tr>
                <td style="text-align: center;">
                    <input type="checkbox" class="inv-item-check" data-id="${p.id}">
                </td>
                <td>
                    <span style="font-family: monospace; font-size: 0.82rem;">${p.barcode}</span>
                    <button class="btn btn-outline btn-xs" onclick="InventoryManager.openBarcodeModal('${p.id}')" title="${isEn ? 'Print Barcode' : 'বারকোড প্রিন্ট'}" style="margin-left: 4px;">
                        <i class="fa-solid fa-barcode"></i>
                    </button>
                </td>
                <td>
                    <strong>${p.name}</strong>
                    ${p.propsText ? `<br><small style="color:var(--text-secondary);"><i class="fa-solid fa-tags" style="font-size:0.75rem;"></i> ${p.propsText}</small>` : ''}
                    ${p.warranty ? `<br><small style="color:#0284c7; font-weight:600;"><i class="fa-solid fa-shield-halved"></i> ওয়ারেন্টি: ${p.warranty}</small>` : ''}
                </td>
                <td><span class="badge badge-telecom">${p.category}</span></td>
                <td>৳${p.buyPrice}</td>
                <td>৳${p.sellPrice}</td>
                <td>
                    <span class="badge ${p.stock <= 5 ? 'badge-danger' : 'badge-success'}">${p.stock} Pcs</span>
                </td>
                <td>
                    ${p.imei && p.imei.length > 0 ? `<small style="color:var(--accent-cyan);">${p.imei.length} ${isEn ? 'IMEIs In Stock' : 'টি IMEI মজুদ'}</small>` : '<span style="color:var(--text-muted);">-</span>'}
                </td>
                <td>
                    <button class="btn btn-outline btn-xs" onclick="InventoryManager.editProduct('${p.id}')" title="${isEn ? 'Edit Product & Stock' : 'পণ্য ও স্টক সম্পাদনা'}" style="margin-right: 4px; color: var(--accent-cyan); border-color: rgba(6,182,212,0.4);">
                        <i class="fa-solid fa-pen-to-square"></i>
                    </button>
                    <button class="btn btn-outline btn-xs" onclick="InventoryManager.adjustStock('${p.id}', 1)" title="স্টক ১ বাড়ান">+</button>
                    <button class="btn btn-outline btn-xs" onclick="InventoryManager.adjustStock('${p.id}', -1)" title="স্টক ১ কমান">-</button>
                    <button class="btn-text-danger" onclick="InventoryManager.deleteProduct('${p.id}')" style="margin-left: 4px;"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    addNewProduct() {
        const name = document.getElementById('newProdName').value.trim();
        const category = document.getElementById('newProdCat').value;
        const buyPrice = parseFloat(document.getElementById('newProdBuy').value) || 0;
        const sellPrice = parseFloat(document.getElementById('newProdSell').value) || 0;
        const stock = parseInt(document.getElementById('newProdStock').value) || 0;
        const barcodeInput = document.getElementById('newProdBarcode').value.trim();
        const imeiInput = document.getElementById('newProdImei').value.trim();

        // Extract Dynamic Properties
        let propParts = [];
        const dynFields = document.querySelectorAll('.dyn-custom-field');
        dynFields.forEach(f => {
            const val = f.value.trim();
            const label = f.getAttribute('data-label') || '';
            if (val) {
                const cleanLabel = label.split('(')[0].trim();
                propParts.push(`${cleanLabel}: ${val}`);
            }
        });
        const customNote = document.getElementById('dynPropCustomNote')?.value?.trim();
        if (customNote) propParts.push(customNote);

        const propsText = propParts.join(' | ');

        const existingProducts = DataManager.getProducts();
        let barcode = barcodeInput;
        if (barcode) {
            if (existingProducts.some(p => p.barcode === barcode)) {
                alert(`⚠️ সতর্কতা! এই বারকোডটি (${barcode}) ইতোমধ্যে ইনভেন্টরির অন্য প্রোডাক্টে ব্যবহৃত হচ্ছে। প্রতিটি প্রোডাক্টের জন্য ইউনিক বারকোড থাকা আবশ্যক।`);
                return;
            }
        } else {
            // Generate guaranteed Unique EAN-12 Barcode
            do {
                barcode = '880' + Math.floor(100000000 + Math.random() * 900000000);
            } while (existingProducts.some(p => p.barcode === barcode));
        }

        const imeiArray = imeiInput ? imeiInput.split(',').map(s => s.trim()).filter(Boolean) : [];
        const warranty = document.getElementById('newProdWarranty')?.value.trim() || '';

        const activeModule = DataManager.getActiveBusinessModule();
        const newProd = {
            id: 'PROD-' + Math.floor(100 + Math.random() * 900),
            module: activeModule,
            name: name,
            category: category,
            buyPrice: buyPrice,
            sellPrice: sellPrice,
            stock: stock,
            barcode: barcode,
            imei: imeiArray,
            warranty: warranty,
            propsText: propsText
        };

        const products = DataManager.getProducts();
        products.unshift(newProd);
        DataManager.saveProducts(products, newProd);

        // Reset form & close modal
        document.getElementById('addProductForm').reset();
        this.renderDynamicProps('Chargers'); // Reset dynamic props view
        const modal = document.getElementById('addProductModal');
        if (modal) modal.classList.remove('active');

        this.renderInventoryTable();
        if (window.PosEngine) window.PosEngine.renderCatalog();
        if (window.App) window.App.refreshDashboard();
    },

    adjustStock(productId, delta) {
        const products = DataManager.getProducts();
        const prod = products.find(p => p.id === productId);
        if (!prod) return;

        prod.stock = Math.max(0, prod.stock + delta);
        DataManager.saveProducts(products, prod);

        this.renderInventoryTable();
        if (window.PosEngine) window.PosEngine.renderCatalog();
        if (window.App) window.App.refreshDashboard();
    },

    deleteProduct(productId) {
        if (!confirm('আপনি কি নিশ্চিত যে এই প্রোডাক্টটি ইনভেন্টরি থেকে মুছে ফেলতে চান?')) return;

        DataManager.deleteProduct(productId);

        this.renderInventoryTable();
        if (window.PosEngine) window.PosEngine.renderCatalog();
        if (window.App) window.App.refreshDashboard();
    },

    editProduct(productId) {
        const products = DataManager.getProducts();
        const prod = products.find(p => p.id === productId);
        if (!prod) {
            alert('প্রোডাক্টটি খুঁজে পাওয়া যায়নি!');
            return;
        }

        // Populate categories in edit modal
        const catSelect = document.getElementById('editProdCat');
        if (catSelect) {
            const categories = DataManager.getCategories();
            catSelect.innerHTML = categories.map(c => `
                <option value="${c.name || c.id}">${c.titleBn || c.name}</option>
            `).join('');
            catSelect.value = prod.category;
        }

        document.getElementById('editProdId').value = prod.id;
        document.getElementById('editProdName').value = prod.name || '';
        document.getElementById('editProdBarcode').value = prod.barcode || '';
        document.getElementById('editProdBuy').value = prod.buyPrice || 0;
        document.getElementById('editProdSell').value = prod.sellPrice || 0;
        document.getElementById('editProdStock').value = prod.stock || 0;
        document.getElementById('editProdWarranty').value = prod.warranty || '';
        document.getElementById('editProdPropsText').value = prod.propsText || '';
        document.getElementById('editProdImei').value = (prod.imei && Array.isArray(prod.imei)) ? prod.imei.join(', ') : '';

        const modal = document.getElementById('editProductModal');
        if (modal) modal.classList.add('active');
    },

    saveEditedProduct() {
        const id = document.getElementById('editProdId').value;
        const name = document.getElementById('editProdName').value.trim();
        const category = document.getElementById('editProdCat').value;
        const barcode = document.getElementById('editProdBarcode').value.trim();
        const buyPrice = parseFloat(document.getElementById('editProdBuy').value) || 0;
        const sellPrice = parseFloat(document.getElementById('editProdSell').value) || 0;
        const stock = parseInt(document.getElementById('editProdStock').value) || 0;
        const propsText = document.getElementById('editProdPropsText').value.trim();
        const imeiInput = document.getElementById('editProdImei').value.trim();

        if (!name) {
            alert('প্রোডাক্টের নাম প্রদান করুন!');
            return;
        }

        const products = DataManager.getProducts();
        const prodIndex = products.findIndex(p => p.id === id);
        if (prodIndex === -1) {
            alert('প্রোডাক্ট পাওয়া যায়নি!');
            return;
        }

        // Check barcode collision with other products
        if (barcode && products.some(p => p.id !== id && p.barcode === barcode)) {
            alert(`⚠️ সতর্কতা! এই বারকোডটি (${barcode}) অন্য প্রোডাক্টে ব্যবহৃত হচ্ছে। ইউনিক বারকোড দিন।`);
            return;
        }

        const imeiArray = imeiInput ? imeiInput.split(',').map(s => s.trim()).filter(Boolean) : [];
        const warranty = document.getElementById('editProdWarranty')?.value.trim() || '';

        products[prodIndex] = {
            ...products[prodIndex],
            name,
            category,
            barcode,
            buyPrice,
            sellPrice,
            stock,
            warranty,
            propsText,
            imei: imeiArray
        };

        DataManager.saveProducts(products, products[prodIndex]);

        const modal = document.getElementById('editProductModal');
        if (modal) modal.classList.remove('active');

        this.renderInventoryTable();
        if (window.PosEngine) window.PosEngine.renderCatalog();
        if (window.App) {
            window.App.refreshDashboard();
            if (typeof window.App.showToast === 'function') {
                window.App.showToast('✅ প্রোডাক্ট ও স্টক তথ্য সফলভাবে আপডেট করা হয়েছে!');
            } else {
                alert('✅ প্রোডাক্ট ও স্টক তথ্য সফলভাবে আপডেট করা হয়েছে!');
            }
        }
    },

    openBarcodeModal(productId) {
        const products = DataManager.getProducts();
        const prod = products.find(p => p.id === productId);
        if (!prod) return;

        document.getElementById('bcProdName').textContent = prod.name;
        document.getElementById('bcProdPrice').textContent = prod.sellPrice;
        document.getElementById('bcProdCode').textContent = prod.barcode;

        if (typeof JsBarcode === 'function') {
            try {
                JsBarcode("#barcodeSvg", prod.barcode, {
                    format: "CODE128",
                    width: 2,
                    height: 50,
                    displayValue: false
                });
            } catch (err) {
                console.warn('JsBarcode error:', err);
            }
        }

        const modal = document.getElementById('barcodeModal');
        if (modal) modal.classList.add('active');
    },

    printBarcodeSticker() {
        this.applyStickerPrintStyles(true);
        window.print();
    },

    /* Batch Barcode Sticker Printing & Page Setup */
    batchStickerItems: [],

    toggleSelectAll(checked) {
        const checkboxes = document.querySelectorAll('.inv-item-check');
        checkboxes.forEach(cb => cb.checked = checked);
    },

    openStickerHubTab() {
        const products = DataManager.getProducts();
        if (!this.batchStickerItems || this.batchStickerItems.length === 0) {
            if (products.length > 0) {
                this.batchStickerItems = products.slice(0, 3).map(p => ({
                    id: p.id,
                    qty: Math.max(1, p.stock)
                }));
            } else {
                this.batchStickerItems = [];
            }
        }

        this.populateBatchProductDropdown('hubAddProdSelect');
        this.populateBatchProductDropdown('batchAddProdSelect');
        this.loadSavedStickerPageSettings();
        this.renderBatchItemsTable();
        this.renderBatchPreview();
    },

    openBatchBarcodeModal() {
        const products = DataManager.getProducts();
        if (products.length === 0) {
            alert('ইনভেন্টরিতে কোনো প্রোডাক্ট পাওয়া যায়নি!');
            return;
        }

        // Check if any items are selected via table checkboxes
        const selectedCheckboxes = document.querySelectorAll('.inv-item-check:checked');
        let selectedIds = Array.from(selectedCheckboxes).map(cb => cb.getAttribute('data-id'));

        // If none selected, default to top 3 products or all products
        if (selectedIds.length === 0) {
            selectedIds = products.slice(0, 3).map(p => p.id);
        }

        // Initialize batch items with default qty = prod.stock || 1
        this.batchStickerItems = selectedIds.map(id => {
            const p = products.find(prod => prod.id === id);
            return {
                id: id,
                qty: p ? Math.max(1, p.stock) : 1
            };
        }).filter(item => item.id);

        this.populateBatchProductDropdown('batchAddProdSelect');
        this.loadSavedStickerPageSettings();
        this.renderBatchItemsTable();
        this.renderBatchPreview();

        const modal = document.getElementById('batchBarcodeModal');
        if (modal) modal.classList.add('active');
    },

    populateBatchProductDropdown(targetSelectId) {
        const selectIds = targetSelectId ? [targetSelectId] : ['batchAddProdSelect', 'hubAddProdSelect'];
        const products = DataManager.getProducts();
        const optionsHtml = products.map(p => `<option value="${p.id}">${p.name} (${p.barcode}) - Stock: ${p.stock}</option>`).join('');

        selectIds.forEach(id => {
            const select = document.getElementById(id);
            if (select) select.innerHTML = optionsHtml;
        });
    },

    addBatchProductFromSelect(selectId = 'batchAddProdSelect') {
        const select = document.getElementById(selectId) || document.getElementById('batchAddProdSelect') || document.getElementById('hubAddProdSelect');
        if (!select || !select.value) return;

        const prodId = select.value;
        const existing = this.batchStickerItems.find(item => item.id === prodId);
        if (existing) {
            existing.qty += 1;
        } else {
            const p = DataManager.getProducts().find(prod => prod.id === prodId);
            this.batchStickerItems.push({
                id: prodId,
                qty: p ? Math.max(1, p.stock) : 1
            });
        }

        this.renderBatchItemsTable();
        this.renderBatchPreview();
    },

    updateBatchQty(productId, qty) {
        const item = this.batchStickerItems.find(i => i.id === productId);
        if (item) {
            item.qty = Math.max(1, parseInt(qty) || 1);
            this.renderBatchItemsTable();
            this.renderBatchPreview();
        }
    },

    removeBatchProduct(productId) {
        this.batchStickerItems = this.batchStickerItems.filter(i => i.id !== productId);
        this.renderBatchItemsTable();
        this.renderBatchPreview();
    },

    renderBatchItemsTable() {
        const tbodies = [document.getElementById('batchItemsTbody'), document.getElementById('hubItemsTbody')].filter(Boolean);
        const badges = [document.getElementById('batchTotalCountBadge'), document.getElementById('hubTotalCountBadge')].filter(Boolean);
        if (tbodies.length === 0) return;

        const products = DataManager.getProducts();
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        let totalCopies = 0;

        if (this.batchStickerItems.length === 0) {
            const emptyHtml = `<tr><td colspan="6" class="text-center" style="padding:1rem; color:var(--text-muted);">${isEn ? 'No products in batch print list!' : 'প্রিন্টিং লিস্ট খালি! উপরের ড্রপডাউন থেকে প্রোডাক্ট যোগ করুন।'}</td></tr>`;
            tbodies.forEach(tb => tb.innerHTML = emptyHtml);
            badges.forEach(b => b.textContent = '0');
            return;
        }

        const rowsHtml = this.batchStickerItems.map(item => {
            const p = products.find(prod => prod.id === item.id);
            if (!p) return '';
            totalCopies += item.qty;

            return `
                <tr>
                    <td><span style="font-family:monospace; font-size:0.85rem;">${p.barcode}</span></td>
                    <td><strong>${p.name}</strong></td>
                    <td>৳${p.sellPrice}</td>
                    <td><span class="badge badge-telecom">${p.stock} Pcs</span></td>
                    <td>
                        <input type="number" min="1" max="500" class="form-control form-control-sm" style="width:75px; text-align:center;" value="${item.qty}" onchange="InventoryManager.updateBatchQty('${p.id}', this.value)">
                    </td>
                    <td class="text-center">
                        <button class="btn-text-danger" onclick="InventoryManager.removeBatchProduct('${p.id}')" title="লিস্ট থেকে মুছুন"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');

        tbodies.forEach(tb => tb.innerHTML = rowsHtml);
        badges.forEach(b => b.textContent = totalCopies);
    },

    /* Page & Printer Customization Methods */
    onPaperFormatChange(source = '') {
        const formatId = source === 'hub' ? 'hubPaperFormat' : 'batchPaperFormat';
        const formatSelect = document.getElementById(formatId) || document.getElementById('batchPaperFormat') || document.getElementById('hubPaperFormat');
        if (!formatSelect) return;

        const val = formatSelect.value;
        const presets = {
            'roll-50x25': { width: 50, height: 25, margin: 1, cols: 1, fontSize: 'normal', barcodePx: 35 },
            'roll-40x30': { width: 40, height: 30, margin: 1, cols: 1, fontSize: 'normal', barcodePx: 35 },
            'roll-50x30': { width: 50, height: 30, margin: 1, cols: 1, fontSize: 'normal', barcodePx: 40 },
            'roll-38x25-2col': { width: 38, height: 25, margin: 1, cols: 2, fontSize: 'small', barcodePx: 25 },
            'a4-30': { width: 63.5, height: 29.6, margin: 2, cols: 3, fontSize: 'normal', barcodePx: 35 },
            'a4-24': { width: 70, height: 36, margin: 2, cols: 2, fontSize: 'normal', barcodePx: 40 }
        };

        if (presets[val]) {
            const p = presets[val];
            ['stickerWidthMm', 'hubStickerWidthMm'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = p.width; });
            ['stickerHeightMm', 'hubStickerHeightMm'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = p.height; });
            ['stickerMarginMm', 'hubStickerMarginMm'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = p.margin; });
            ['stickerColsCount', 'hubStickerColsCount'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = p.cols; });
            ['stickerFontSize', 'hubStickerFontSize'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = p.fontSize; });
            ['stickerBarcodePx', 'hubStickerBarcodePx'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = p.barcodePx; });
        }

        ['batchPaperFormat', 'hubPaperFormat'].forEach(id => {
            if (document.getElementById(id)) document.getElementById(id).value = val;
        });

        this.saveStickerPageSettings();
        this.renderBatchPreview();
    },

    toggleCustomStickerSettings() {
        const customPanel = document.getElementById('stickerCustomPanel');
        if (!customPanel) return;
        const isHidden = customPanel.style.display === 'none' || !customPanel.style.display;
        customPanel.style.display = isHidden ? 'block' : 'none';
        if (isHidden) {
            const formatSelect = document.getElementById('batchPaperFormat');
            if (formatSelect) formatSelect.value = 'custom';
        }
    },

    updateCustomStickerSettings(source = '') {
        ['batchPaperFormat', 'hubPaperFormat'].forEach(id => {
            const sel = document.getElementById(id);
            if (sel && sel.value !== 'custom') sel.value = 'custom';
        });
        this.saveStickerPageSettings();
        this.renderBatchPreview();
    },

    getStickerPageSettings() {
        const getVal = (id1, id2, fallback) => {
            const e1 = document.getElementById(id1);
            if (e1 && e1.offsetParent !== null) return e1.value;
            const e2 = document.getElementById(id2);
            if (e2 && e2.offsetParent !== null) return e2.value;
            return e1?.value || e2?.value || fallback;
        };

        const getCheck = (id1, id2) => {
            const e1 = document.getElementById(id1);
            if (e1 && e1.offsetParent !== null) return e1.checked;
            const e2 = document.getElementById(id2);
            if (e2 && e2.offsetParent !== null) return e2.checked;
            return (e1?.checked !== false) && (e2?.checked !== false);
        };

        return {
            format: getVal('hubPaperFormat', 'batchPaperFormat', 'roll-50x25'),
            width: parseFloat(getVal('hubStickerWidthMm', 'stickerWidthMm', '50')) || 50,
            height: parseFloat(getVal('hubStickerHeightMm', 'stickerHeightMm', '25')) || 25,
            margin: parseFloat(getVal('hubStickerMarginMm', 'stickerMarginMm', '1')) || 1,
            cols: parseInt(getVal('hubStickerColsCount', 'stickerColsCount', '1')) || 1,
            fontSize: getVal('hubStickerFontSize', 'stickerFontSize', 'normal'),
            codeType: getVal('hubStickerCodeType', 'stickerCodeType', 'barcode'),
            barcodePx: parseInt(getVal('hubStickerBarcodePx', 'stickerBarcodePx', '35')) || 35,
            borderStyle: getVal('hubStickerBorderStyle', 'stickerBorderStyle', 'dashed'),
            pricePrefix: getVal('hubStickerPricePrefix', 'stickerPricePrefix', 'মূল্য: ৳'),
            showShop: getCheck('hubShowShopName', 'batchShowShopName'),
            showPrice: getCheck('hubShowPrice', 'batchShowPrice'),
            showCode: getCheck('hubShowCode', 'batchShowCode')
        };
    },

    saveStickerPageSettings() {
        const settings = this.getStickerPageSettings();
        localStorage.setItem('dokan_sticker_settings_v2', JSON.stringify(settings));
    },

    loadSavedStickerPageSettings() {
        try {
            const saved = localStorage.getItem('dokan_sticker_settings_v2');
            if (!saved) return;
            const cfg = JSON.parse(saved);
            ['batchPaperFormat', 'hubPaperFormat'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.format || 'roll-50x25'; });
            ['stickerWidthMm', 'hubStickerWidthMm'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.width || 50; });
            ['stickerHeightMm', 'hubStickerHeightMm'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.height || 25; });
            ['stickerMarginMm', 'hubStickerMarginMm'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.margin || 1; });
            ['stickerColsCount', 'hubStickerColsCount'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.cols || 1; });
            ['stickerFontSize', 'hubStickerFontSize'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.fontSize || 'normal'; });
            ['stickerCodeType', 'hubStickerCodeType'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.codeType || 'barcode'; });
            ['stickerBarcodePx', 'hubStickerBarcodePx'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.barcodePx || 35; });
            ['stickerBorderStyle', 'hubStickerBorderStyle'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.borderStyle || 'dashed'; });
            ['stickerPricePrefix', 'hubStickerPricePrefix'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).value = cfg.pricePrefix ?? 'মূল্য: ৳'; });
            ['batchShowShopName', 'hubShowShopName'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).checked = cfg.showShop !== false; });
            ['batchShowPrice', 'hubShowPrice'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).checked = cfg.showPrice !== false; });
            ['batchShowCode', 'hubShowCode'].forEach(id => { if (document.getElementById(id)) document.getElementById(id).checked = cfg.showCode !== false; });
            if (cfg.format === 'custom') {
                const customPanel = document.getElementById('stickerCustomPanel');
                if (customPanel) customPanel.style.display = 'block';
            }
        } catch (e) {
            console.warn('Failed loading sticker settings:', e);
        }
    },

    renderBatchPreview() {
        const containers = [document.getElementById('batchBarcodePreviewContainer'), document.getElementById('hubBarcodePreviewContainer')].filter(Boolean);
        if (containers.length === 0) return;

        const cfg = this.getStickerPageSettings();
        const settings = DataManager.getSettings();
        const shopName = settings.shopName || 'লাকী টেলিকম';

        // Calculate live preview pixel scale (1mm ~ 3.5px for UI preview display)
        const previewHeightPx = Math.max(45, Math.round(cfg.height * 3.5));
        const previewGapPx = Math.max(4, Math.round(cfg.margin * 2.5));
        const paddingPx = Math.max(2, Math.round(cfg.margin * 1.5));

        // Border CSS mapping
        const borderMap = {
            dashed: '1px dashed #cccccc',
            solid: '1px solid #999999',
            none: 'none'
        };
        const borderCss = borderMap[cfg.borderStyle] || borderMap.dashed;

        // Apply dynamic grid columns and gap directly to preview container
        containers.forEach(container => {
            container.className = `batch-preview-grid format-${cfg.format}`;
            container.style.display = 'grid';
            container.style.setProperty('grid-template-columns', `repeat(${cfg.cols}, minmax(0, 1fr))`, 'important');
            container.style.setProperty('gap', `${previewGapPx}px`, 'important');
        });

        // Font scaling font-sizes
        const fontScaleMap = {
            small: { shop: '0.62rem', name: '0.72rem', price: '0.68rem', code: '0.62rem' },
            normal: { shop: '0.75rem', name: '0.85rem', price: '0.8rem', code: '0.75rem' },
            large: { shop: '0.88rem', name: '0.98rem', price: '0.92rem', code: '0.88rem' }
        };
        const fontStyles = fontScaleMap[cfg.fontSize] || fontScaleMap.normal;

        const products = DataManager.getProducts();
        let previewHtml = '';

        this.batchStickerItems.forEach(item => {
            const p = products.find(prod => prod.id === item.id);
            if (!p) return;

            for (let i = 0; i < item.qty; i++) {
                const codeElemId = `batchCodeElem_${p.id}_${i}`;
                const codeTag = cfg.codeType === 'qrcode' ? `<canvas id="${codeElemId}" class="sticker-barcode-svg" style="max-width:100%; height:${cfg.barcodePx}px; display:block; margin:2px auto;"></canvas>` : `<svg id="${codeElemId}" class="sticker-barcode-svg" style="max-width:100%; height:${cfg.barcodePx}px; display:block; margin:2px auto;"></svg>`;

                previewHtml += `
                    <div class="single-sticker-card format-${cfg.format}" style="width:100%; min-height:${previewHeightPx}px; padding:${paddingPx}px; border:${borderCss}; border-radius:4px; text-align:center; background:#ffffff; color:#111111; box-sizing:border-box; display:flex; flex-direction:column; justify-content:center; align-items:center;">
                        ${cfg.showShop ? `<div class="sticker-shop-title" style="font-size:${fontStyles.shop}; font-weight:700; color:#333333; margin-bottom:2px;">${shopName}</div>` : ''}
                        <div class="sticker-prod-title" style="font-size:${fontStyles.name}; font-weight:600; line-height:1.1; margin-bottom:2px;">${p.name}</div>
                        ${cfg.showPrice ? `<div class="sticker-price" style="font-size:${fontStyles.price}; font-weight:600; color:#000000; margin-bottom:2px;">${cfg.pricePrefix} <strong>${p.sellPrice}</strong></div>` : ''}
                        ${codeTag}
                        ${cfg.showCode ? `<div class="sticker-barcode-num" style="font-size:${fontStyles.code}; font-family:monospace; font-weight:600;">${p.barcode}</div>` : ''}
                    </div>
                `;
            }
        });

        if (previewHtml === '') {
            const emptyMsg = `<div style="grid-column: 1/-1; text-align:center; padding: 2rem; color:var(--text-muted);">প্রিভিউ করার মতো কোনো প্রোডাক্ট নির্বাচিত নেই।</div>`;
            containers.forEach(c => c.innerHTML = emptyMsg);
            return;
        }

        containers.forEach(c => c.innerHTML = previewHtml);

        // Render Barcodes or QR Codes
        this.batchStickerItems.forEach(item => {
            const p = products.find(prod => prod.id === item.id);
            if (!p) return;

            for (let i = 0; i < item.qty; i++) {
                const codeElemId = `batchCodeElem_${p.id}_${i}`;
                const elems = document.querySelectorAll(`#${codeElemId}`);
                elems.forEach(elem => {
                    if (cfg.codeType === 'qrcode' && typeof QRCode === 'function' && QRCode.toCanvas) {
                        try {
                            QRCode.toCanvas(elem, p.barcode, {
                                width: Math.max(45, Math.round(cfg.barcodePx * 1.4)),
                                margin: 1
                            }, err => { if (err) console.warn('QR error:', err); });
                        } catch (err) {
                            console.warn('QR code render error:', err);
                        }
                    } else if (typeof JsBarcode === 'function') {
                        try {
                            JsBarcode(elem, p.barcode, {
                                format: "CODE128",
                                width: 1.4,
                                height: cfg.barcodePx,
                                displayValue: false,
                                margin: 2
                            });
                        } catch (err) {
                            console.warn('JsBarcode batch error:', err);
                        }
                    }
                });
            }
        });
    },

    applyStickerPrintStyles(isSingle = false) {
        const cfg = this.getStickerPageSettings();
        let styleTag = document.getElementById('dynamicStickerPrintStyle');
        if (!styleTag) {
            styleTag = document.createElement('style');
            styleTag.id = 'dynamicStickerPrintStyle';
            document.head.appendChild(styleTag);
        }

        const widthMm = cfg.width || 50;
        const heightMm = cfg.height || 25;
        const marginMm = cfg.margin || 1;
        const cols = isSingle ? 1 : (cfg.cols || 1);

        styleTag.innerHTML = `
            @media print {
                @page {
                    size: ${widthMm}mm ${heightMm}mm !important;
                    margin: ${marginMm}mm !important;
                }
                html, body {
                    width: ${widthMm}mm !important;
                    margin: 0 !important;
                    padding: 0 !important;
                    background: #ffffff !important;
                }
                .batch-preview-grid {
                    display: grid !important;
                    grid-template-columns: repeat(${cols}, 1fr) !important;
                    gap: 1mm !important;
                    width: 100% !important;
                }
                .single-sticker-card {
                    box-sizing: border-box !important;
                    width: 100% !important;
                    height: ${heightMm}mm !important;
                    max-height: ${heightMm}mm !important;
                    padding: 1.5mm !important;
                    border: none !important;
                    page-break-inside: avoid !important;
                    break-inside: avoid !important;
                    overflow: hidden !important;
                    display: flex !important;
                    flex-direction: column !important;
                    justify-content: center !important;
                    align-items: center !important;
                    text-align: center !important;
                }
            }
        `;
    },

    printBatchStickers() {
        if (this.batchStickerItems.length === 0) {
            alert('প্রিন্ট করার জন্য অন্তত একটি প্রোডাক্ট নির্বাচন করুন!');
            return;
        }
        this.applyStickerPrintStyles(false);
        window.print();
    }
};
