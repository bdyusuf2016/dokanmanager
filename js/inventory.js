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

    renderDynamicProps(category) {
        const container = document.getElementById('dynamicCategoryProps');
        if (!container) return;

        let html = '';

        if (category === 'Phones') {
            html = `
                <div class="form-group">
                    <label>ব্র্যান্ড (Brand)</label>
                    <select id="dynPropBrand" class="form-control">
                        <option value="Samsung">Samsung</option>
                        <option value="Xiaomi / Redmi">Xiaomi / Redmi</option>
                        <option value="Realme">Realme</option>
                        <option value="iPhone / Apple">iPhone / Apple</option>
                        <option value="Vivo">Vivo</option>
                        <option value="Oppo">Oppo</option>
                        <option value="Tecno / Infinix">Tecno / Infinix</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>র্যাম / রোম ভ্যারিয়েন্ট (RAM/ROM)</label>
                    <select id="dynPropRamRom" class="form-control">
                        <option value="4GB / 64GB">4GB / 64GB</option>
                        <option value="6GB / 128GB" selected>6GB / 128GB</option>
                        <option value="8GB / 256GB">8GB / 256GB</option>
                        <option value="12GB / 512GB">12GB / 512GB</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>রং (Color)</label>
                    <input type="text" id="dynPropColor" class="form-control" placeholder="যেমন: Black, Midnight Blue, Gold">
                </div>
                <div class="form-group">
                    <label>পিস গণনা (Units)</label>
                    <input type="text" id="dynPropUnit" class="form-control" value="Boxed Handset (১ পিস/বক্স)">
                </div>
            `;
        } else if (category === 'Chargers') {
            html = `
                <div class="form-group">
                    <label>ওয়াট / পাওয়ার (Wattage)</label>
                    <select id="dynPropWatt" class="form-control">
                        <option value="18W Fast Charge">18W Fast Charge</option>
                        <option value="20W PD" selected>20W PD Type-C</option>
                        <option value="33W SuperVOOC">33W SuperVOOC</option>
                        <option value="65W GaN Charger">65W GaN Charger</option>
                        <option value="120W Ultra Fast">120W Ultra Fast</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>পোর্টের ধরন (Port Type)</label>
                    <select id="dynPropPort" class="form-control">
                        <option value="Type-C to Type-C">Type-C to Type-C</option>
                        <option value="Type-C to Lightning">Type-C to Lightning</option>
                        <option value="USB to Type-C">USB to Type-C</option>
                        <option value="Micro-USB">Micro-USB</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>ক্যাবল দৈর্ঘ্য (Size / Length)</label>
                    <input type="text" id="dynPropSize" class="form-control" placeholder="যেমন: 1 Meter / 1.5 Meter" value="1 Meter">
                </div>
                <div class="form-group">
                    <label>রং (Color)</label>
                    <input type="text" id="dynPropColor" class="form-control" placeholder="যেমন: White, Black, Braided Grey" value="White">
                </div>
            `;
        } else if (category === 'Glass') {
            html = `
                <div class="form-group">
                    <label>ফোন মডেল (Device Model)</label>
                    <input type="text" id="dynPropModel" class="form-control" placeholder="যেমন: iPhone 15 Pro / Galaxy A15">
                </div>
                <div class="form-group">
                    <label>টাইপ / কোয়ালিটি (Type)</label>
                    <select id="dynPropType" class="form-control">
                        <option value="11D Tempered Glass">11D Tempered Glass</option>
                        <option value="Privacy Matte Glass">Privacy Matte Glass</option>
                        <option value="21D Curved Glass">21D Curved Glass</option>
                        <option value="Transparent TPU Cover">Transparent TPU Cover</option>
                        <option value="Magsafe Leather Case">Magsafe Leather Case</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>রং / শেড (Color)</label>
                    <input type="text" id="dynPropColor" class="form-control" placeholder="যেমন: Clear, Smoke Black" value="Clear">
                </div>
            `;
        } else if (category === 'Audio') {
            html = `
                <div class="form-group">
                    <label>সংযোগের ধরন (Type)</label>
                    <select id="dynPropAudioType" class="form-control">
                        <option value="TWS Wireless Earbuds">TWS Wireless Earbuds</option>
                        <option value="Bluetooth Neckband">Bluetooth Neckband</option>
                        <option value="3.5mm Wired Earphone">3.5mm Wired Earphone</option>
                        <option value="Portable BT Speaker">Portable BT Speaker</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>প্লে-টাইম / ব্যাটারি (Playtime)</label>
                    <input type="text" id="dynPropPlaytime" class="form-control" placeholder="যেমন: 20 Hours Battery, ANC Enabled">
                </div>
                <div class="form-group">
                    <label>রং (Color)</label>
                    <input type="text" id="dynPropColor" class="form-control" placeholder="যেমন: Black, White, Navy Blue" value="Black">
                </div>
            `;
        } else if (category === 'Power') {
            html = `
                <div class="form-group">
                    <label>ক্যাপাসিটি (Capacity)</label>
                    <select id="dynPropCap" class="form-control">
                        <option value="10,000mAh">10,000mAh</option>
                        <option value="20,000mAh">20,000mAh</option>
                        <option value="30,000mAh">30,000mAh</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>আউটপুট ক্ষমতা (Wattage)</label>
                    <input type="text" id="dynPropPowerOutput" class="form-control" placeholder="যেমন: 20W PD / 22.5W Fast Charge" value="22.5W Fast Charge">
                </div>
                <div class="form-group">
                    <label>রং (Color)</label>
                    <input type="text" id="dynPropColor" class="form-control" placeholder="যেমন: Black, White" value="Black">
                </div>
            `;
        } else if (category === 'SIM') {
            html = `
                <div class="form-group">
                    <label>টাইপ / ধারণক্ষমতা (Capacity/SIM Type)</label>
                    <input type="text" id="dynPropSimType" class="form-control" placeholder="যেমন: MicroSD 64GB / GP 4G SIM Card" value="64GB Class 10">
                </div>
                <div class="form-group">
                    <label>গতি / ক্লাস (Speed Class)</label>
                    <input type="text" id="dynPropSpeed" class="form-control" placeholder="যেমন: 100MB/s UHS-I" value="100MB/s">
                </div>
            `;
        }

        container.innerHTML = html;
    },

    renderInventoryTable() {
        const tbody = document.getElementById('inventoryTbody');
        if (!tbody) return;

        const products = DataManager.getProducts();

        const search = document.getElementById('invSearchInput')?.value.toLowerCase().trim() || '';
        const cat = document.getElementById('invCategorySelect')?.value || 'all';
        const stockStatus = document.getElementById('invStockStatusSelect')?.value || 'all';

        const filtered = products.filter(p => {
            const matchSearch = !search || p.name.toLowerCase().includes(search) || p.barcode.includes(search) || (p.imei && p.imei.some(i => i.includes(search)));
            const matchCat = cat === 'all' || p.category === cat;
            const matchStock = stockStatus === 'all' || (stockStatus === 'low' ? p.stock <= 5 : p.stock > 5);
            return matchSearch && matchCat && matchStock;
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
        const brand = document.getElementById('dynPropBrand')?.value;
        const ramRom = document.getElementById('dynPropRamRom')?.value;
        const color = document.getElementById('dynPropColor')?.value;
        const watt = document.getElementById('dynPropWatt')?.value;
        const port = document.getElementById('dynPropPort')?.value;
        const size = document.getElementById('dynPropSize')?.value;
        const type = document.getElementById('dynPropType')?.value || document.getElementById('dynPropAudioType')?.value;
        const cap = document.getElementById('dynPropCap')?.value;

        if (brand) propParts.push(brand);
        if (ramRom) propParts.push(ramRom);
        if (watt) propParts.push(watt);
        if (port) propParts.push(port);
        if (type) propParts.push(type);
        if (cap) propParts.push(cap);
        if (size) propParts.push(size);
        if (color) propParts.push(`Color: ${color}`);

        const propsText = propParts.join(' | ');

        const barcode = barcodeInput || ('88' + Math.floor(10000000 + Math.random() * 90000000));
        const imeiArray = imeiInput ? imeiInput.split(',').map(s => s.trim()).filter(Boolean) : [];

        const existingProducts = DataManager.getProducts();
        if (barcodeInput && existingProducts.some(p => p.barcode === barcodeInput)) {
            alert('এই বারকোডটি দিয়ে ইতোমধ্যে একটি প্রোডাক্ট ইনভেন্টরিতে বিদ্যমান রয়েছে!');
            return;
        }

        const newProd = {
            id: 'PROD-' + Math.floor(100 + Math.random() * 900),
            name: name,
            category: category,
            buyPrice: buyPrice,
            sellPrice: sellPrice,
            stock: stock,
            barcode: barcode,
            imei: imeiArray,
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

        this.populateBatchProductDropdown();
        this.loadSavedStickerPageSettings();
        this.renderBatchItemsTable();
        this.renderBatchPreview();

        const modal = document.getElementById('batchBarcodeModal');
        if (modal) modal.classList.add('active');
    },

    populateBatchProductDropdown() {
        const select = document.getElementById('batchAddProdSelect');
        if (!select) return;

        const products = DataManager.getProducts();
        select.innerHTML = products.map(p => `<option value="${p.id}">${p.name} (${p.barcode}) - Stock: ${p.stock}</option>`).join('');
    },

    addBatchProductFromSelect() {
        const select = document.getElementById('batchAddProdSelect');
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
        const tbody = document.getElementById('batchItemsTbody');
        const badge = document.getElementById('batchTotalCountBadge');
        if (!tbody) return;

        const products = DataManager.getProducts();
        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        let totalCopies = 0;

        if (this.batchStickerItems.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding:1rem; color:var(--text-muted);">${isEn ? 'No products in batch print list!' : 'প্রিন্টিং লিস্ট খালি! উপরের ড্রপডাউন থেকে প্রোডাক্ট যোগ করুন।'}</td></tr>`;
            if (badge) badge.textContent = '0';
            return;
        }

        tbody.innerHTML = this.batchStickerItems.map(item => {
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
                        <input type="number" min="1" max="500" class="form-control form-control-sm" style="width:80px; text-align:center;" value="${item.qty}" onchange="InventoryManager.updateBatchQty('${p.id}', this.value)">
                    </td>
                    <td class="text-center">
                        <button class="btn-text-danger" onclick="InventoryManager.removeBatchProduct('${p.id}')" title="লিস্ট থেকে মুছুন"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>
            `;
        }).join('');

        if (badge) badge.textContent = totalCopies;
    },

    /* Page & Printer Customization Methods */
    onPaperFormatChange() {
        const formatSelect = document.getElementById('batchPaperFormat');
        const customPanel = document.getElementById('stickerCustomPanel');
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

        if (val === 'custom') {
            if (customPanel) customPanel.style.display = 'block';
        } else if (presets[val]) {
            const p = presets[val];
            if (document.getElementById('stickerWidthMm')) document.getElementById('stickerWidthMm').value = p.width;
            if (document.getElementById('stickerHeightMm')) document.getElementById('stickerHeightMm').value = p.height;
            if (document.getElementById('stickerMarginMm')) document.getElementById('stickerMarginMm').value = p.margin;
            if (document.getElementById('stickerColsCount')) document.getElementById('stickerColsCount').value = p.cols;
            if (document.getElementById('stickerFontSize')) document.getElementById('stickerFontSize').value = p.fontSize;
            if (document.getElementById('stickerBarcodePx')) document.getElementById('stickerBarcodePx').value = p.barcodePx;
        }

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

    updateCustomStickerSettings() {
        this.saveStickerPageSettings();
        this.renderBatchPreview();
    },

    getStickerPageSettings() {
        return {
            format: document.getElementById('batchPaperFormat')?.value || 'roll-50x25',
            width: parseFloat(document.getElementById('stickerWidthMm')?.value) || 50,
            height: parseFloat(document.getElementById('stickerHeightMm')?.value) || 25,
            margin: parseFloat(document.getElementById('stickerMarginMm')?.value) || 1,
            cols: parseInt(document.getElementById('stickerColsCount')?.value) || 1,
            fontSize: document.getElementById('stickerFontSize')?.value || 'normal',
            barcodePx: parseInt(document.getElementById('stickerBarcodePx')?.value) || 35,
            showShop: document.getElementById('batchShowShopName')?.checked !== false,
            showPrice: document.getElementById('batchShowPrice')?.checked !== false,
            showCode: document.getElementById('batchShowCode')?.checked !== false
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
            if (document.getElementById('batchPaperFormat')) document.getElementById('batchPaperFormat').value = cfg.format || 'roll-50x25';
            if (document.getElementById('stickerWidthMm')) document.getElementById('stickerWidthMm').value = cfg.width || 50;
            if (document.getElementById('stickerHeightMm')) document.getElementById('stickerHeightMm').value = cfg.height || 25;
            if (document.getElementById('stickerMarginMm')) document.getElementById('stickerMarginMm').value = cfg.margin || 1;
            if (document.getElementById('stickerColsCount')) document.getElementById('stickerColsCount').value = cfg.cols || 1;
            if (document.getElementById('stickerFontSize')) document.getElementById('stickerFontSize').value = cfg.fontSize || 'normal';
            if (document.getElementById('stickerBarcodePx')) document.getElementById('stickerBarcodePx').value = cfg.barcodePx || 35;
            if (document.getElementById('batchShowShopName')) document.getElementById('batchShowShopName').checked = cfg.showShop !== false;
            if (document.getElementById('batchShowPrice')) document.getElementById('batchShowPrice').checked = cfg.showPrice !== false;
            if (document.getElementById('batchShowCode')) document.getElementById('batchShowCode').checked = cfg.showCode !== false;
            if (cfg.format === 'custom') {
                const customPanel = document.getElementById('stickerCustomPanel');
                if (customPanel) customPanel.style.display = 'block';
            }
        } catch (e) {
            console.warn('Failed loading sticker settings:', e);
        }
    },

    renderBatchPreview() {
        const container = document.getElementById('batchBarcodePreviewContainer');
        if (!container) return;

        const cfg = this.getStickerPageSettings();
        const settings = DataManager.getSettings();
        const shopName = settings.shopName || 'লাকী টেলিকম';

        // Apply grid format CSS columns
        container.className = `batch-preview-grid format-${cfg.format}`;
        container.style.gridTemplateColumns = `repeat(${cfg.cols}, 1fr)`;

        // Font scaling font-sizes
        const fontScaleMap = {
            small: { shop: '0.65rem', name: '0.75rem', price: '0.7rem', code: '0.65rem' },
            normal: { shop: '0.75rem', name: '0.85rem', price: '0.8rem', code: '0.75rem' },
            large: { shop: '0.85rem', name: '0.95rem', price: '0.9rem', code: '0.85rem' }
        };
        const fontStyles = fontScaleMap[cfg.fontSize] || fontScaleMap.normal;

        const products = DataManager.getProducts();
        let previewHtml = '';

        this.batchStickerItems.forEach(item => {
            const p = products.find(prod => prod.id === item.id);
            if (!p) return;

            for (let i = 0; i < item.qty; i++) {
                const svgId = `batchSvg_${p.id}_${i}`;
                previewHtml += `
                    <div class="single-sticker-card format-${cfg.format}" style="min-height:${cfg.height * 3.5}px; padding:6px; border:1px dashed #cccccc; border-radius:4px; text-align:center; background:#fff; color:#000;">
                        ${cfg.showShop ? `<div class="sticker-shop-title" style="font-size:${fontStyles.shop}; font-weight:700; color:#333; margin-bottom:2px;">${shopName}</div>` : ''}
                        <div class="sticker-prod-title" style="font-size:${fontStyles.name}; font-weight:600; line-height:1.1; margin-bottom:2px;">${p.name}</div>
                        ${cfg.showPrice ? `<div class="sticker-price" style="font-size:${fontStyles.price}; font-weight:600; color:#000; margin-bottom:2px;">মূল্য: ৳<strong>${p.sellPrice}</strong></div>` : ''}
                        <svg id="${svgId}" class="sticker-barcode-svg" style="max-width:100%; height:auto; display:block; margin:2px auto;"></svg>
                        ${cfg.showCode ? `<div class="sticker-barcode-num" style="font-size:${fontStyles.code}; font-family:monospace; font-weight:600;">${p.barcode}</div>` : ''}
                    </div>
                `;
            }
        });

        if (previewHtml === '') {
            container.innerHTML = `<div style="grid-column: 1/-1; text-align:center; padding: 2rem; color:var(--text-muted);">প্রিভিউ করার মতো কোনো প্রোডাক্ট নির্বাচিত নেই।</div>`;
            return;
        }

        container.innerHTML = previewHtml;

        // Render Barcodes via JsBarcode
        if (typeof JsBarcode === 'function') {
            this.batchStickerItems.forEach(item => {
                const p = products.find(prod => prod.id === item.id);
                if (!p) return;

                for (let i = 0; i < item.qty; i++) {
                    const svgId = `batchSvg_${p.id}_${i}`;
                    try {
                        JsBarcode(`#${svgId}`, p.barcode, {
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
