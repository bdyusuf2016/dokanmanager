/* ==========================================================================
   Dokan Manager - Master Application Controller, Expanded i18n & Settings Engine
   ========================================================================== */

const i18nDict = {
    bn: {
        brandTitle: 'দোকান ম্যানেজার',
        brandSub: 'টেলিকম ও এক্সেসরিজ',
        navDashboard: 'ড্যাশবোর্ড',
        navPos: 'POS কুইক বিলিং',
        navInventory: 'স্টক ও ইনভেন্টরি',
        navRecharge: 'ফ্লেক্সিলোড ও MFS',
        navDues: 'কাস্টমার বাকির খাতা',
        navRepair: 'মোবাইল সার্ভিসিং',
        navTradein: 'পুরাতন ফোন কেনাবেচা',
        navReports: 'লাভ-ক্ষতি ও খরচ',
        navSettings: 'সেটিংস ও থিম',
        headerLiveSales: 'লাইভ সেলস',
        quickNewBill: 'নতুন বিল (F2)',
        userName: 'মোঃ আল মামুন',
        userRole: 'দোকান মালিক',
        dashTitle: 'দোকান ওভারভিউ',
        dashSubtitle: 'আজকের টেলিকম বিক্রি, রিচার্জ, বাকি ও ইনভেন্টরির সার্বিক চিত্র',
        lblTodaySales: 'আজকের মোট বিক্রি',
        lblNetProfit: 'আজকের আনুমানিক নিট লাভ',
        lblTotalDues: 'মোট কাস্টমার বাকি (Due)',
        lblMfsBalance: 'ফ্লেক্সিলোড ও MFS ক্যাশ',
        trendSales: '১৫.৪% বৃদ্ধি',
        trendProfit: 'মার্জিন ১৮.২%',
        trendCash: 'ক্যাশ ইন/আউট ব্যালেন্স',
        hdrRecentSales: 'সাম্প্রতিক বিক্রয় ইনভয়েস',
        btnViewAll: 'সব দেখুন',
        hdrLowStock: 'লো-স্টক অ্যালার্ট',
        btnUpdateStock: 'স্টক আপডেট',
        hdrActiveRepairs: 'মোবাইল সার্ভিসিং স্থিতি',
        thInvoiceId: 'ইনভয়েস আইডি',
        thCustomer: 'কাস্টমার',
        thItems: 'আইটেমস',
        thPayMethod: 'পেমেন্ট মেথড',
        thTotalAmt: 'মোট টাকা',
        thAction: 'অ্যাকশন',
        catAll: 'সব (All)',
        catPhones: 'স্মার্টফোন',
        catChargers: 'চার্জার ও ক্যাবল',
        catGlass: 'গ্লাস ও কভার',
        catAudio: 'ইয়ারফোন ও সাউন্ড',
        catPower: 'পাওয়ার ব্যাংক',
        catSim: 'সিম ও কাভার',
        cartTitle: 'কার্ট তালিকা',
        btnClearCart: 'খালি করুন',
        emptyCartMsg: 'কার্ট খালি রয়েছে। প্রোডাক্ট ক্লিক বা স্ক্যান করুন!',
        lblSubtotal: 'সাবটোটাল',
        lblDiscount: 'ছাড় / ডিসকাউন্ট (৳)',
        lblGrandTotal: 'সর্বমোট প্রদেয়',
        payCash: 'ক্যাশ',
        paybKash: 'বিকাশ',
        payNagad: 'নগদ',
        payCredit: 'বাকিতে',
        btnCompleteSale: 'বিল সম্পন্ন ও রসিদ প্রিন্ট (Enter)',
        invTitle: 'স্টক ও ইনভেন্টরি ম্যানেজমেন্ট',
        invSubtitle: 'মোবাইল হ্যান্ডসেট (IMEI সহ) এবং এক্সেসরিজ স্টক ম্যানেজ করুন',
        btnAddProduct: 'নতুন প্রোডাক্ট যোগ',
        optAllCat: 'সব ক্যাটাগরি',
        optAllStock: 'সব স্টক স্ট্যাটাস',
        optLowStock: 'লো-স্টক (Low Stock)',
        optInStock: 'পর্যাপ্ত স্টক',
        thBarcode: 'বারকোড / আইডি',
        thProdBrand: 'পণ্য ও ব্র্যান্ড',
        thCategory: 'ক্যাটাগরি',
        thBuyPrice: 'কেনা দাম',
        thSellPrice: 'বিক্রি দাম',
        thStockQty: 'স্টক পরিমাণ',
        thImei: 'IMEI / সিরিয়াল',
        rchTitle: 'ফ্লেক্সিলোড ও মোবাইল ব্যাংকিং (MFS) রেজিস্টার',
        rchSubtitle: 'দৈনিক রিচার্জ (GP, Robi, BL) এবং বিকাশ/নগদ ক্যাশ ইন ও ক্যাশ আউটের ডিজিটাল ক্যাশ খাতা',
        rchFormHeader: 'নতুন রিচার্জ / MFS এনট্রি',
        lblServiceType: 'লেনদেনের ধরন (Service)',
        lblCustPhone: 'গ্রাহকের ফোন নম্বর',
        lblAmount: 'টাকার পরিমাণ (৳)',
        lblCommission: 'প্রাপ্ত কমিশন / নিট লাভ (৳)',
        btnSaveEntry: 'এনট্রি সেভ করুন',
        rchLedgerHeader: 'আজকের রিচার্জ ও MFS রেজিস্টার হিসেব',
        thTime: 'সময়',
        thType: 'টাইপ',
        thPhone: 'ফোন নম্বর',
        duesTitle: 'কাস্টমার বাকির খাতা (Due Ledger)',
        duesSubtitle: 'কাস্টমারের বাকির তালিকা, বকেয়া আদায় ও ১-ক্লিক WhatsApp রিমাইন্ডার',
        btnAddCustomerDue: 'নতুন বাকির কাস্টমার',
        thAddressNote: 'ঠিকানা / নোট',
        thDueDetails: 'মোট বাকির বিবরণ',
        thTotalDue: 'সর্বমোট বাকি (৳)',
        repTitle: 'মোবাইল রিপেয়ারিং ও সার্ভিসিং ম্যানেজমেন্ট',
        repSubtitle: 'কাস্টমারের ফোন গ্রহণ, সমস্যা টোকেন জেনারেট ও ডেলিভারি স্ট্যাটাস ট্র্যাকিং',
        btnAddRepairJob: 'নতুন জবশিট / টোকেন তৈরি',
        thTokenId: 'টোকেন আইডি',
        thCustMobile: 'কাস্টমার ও মোবাইল',
        thPhoneModel: 'ফোন মডেল',
        thProblemDetails: 'সমস্যা বিবরণ',
        thEstBill: 'আনুমানিক বিল',
        thAdvance: 'অ্যাডভান্স',
        thStatus: 'স্ট্যাটাস',
        tradeTitle: 'পুরাতন ফোন কেনাবেচা ও NID ট্র্যাকার',
        tradeSubtitle: 'কাস্টমারের থেকে পুরাতন ফোন কেনার সঠিক রেকর্ড ও আইনি নিরাপত্তার জন্য NID ট্র্যাকিং',
        btnAddTradeIn: 'নতুন পুরাতন ফোন ক্রয়',
        thPurchaseDate: 'ক্রয় তারিখ',
        thImei12: 'IMEI ১ & ২',
        thSellerName: 'বিক্রেতার নাম ও মোবাইল',
        thNidNo: 'NID নম্বর',
        thPurchasePrice: 'ক্রয় মূল্য (৳)',
        repDashTitle: 'লাভ-ক্ষতি ও খরচ ড্যাশবোর্ড (Financial Statement)',
        repDashSubtitle: 'দোকানের বেচা-কেনা, খরচ, রিচার্জ কমিশন এবং চূড়ান্ত নিট প্রফিট অ্যানালিটিক্স',
        hdrExpenseEntry: 'দোকানের খরচ এনট্রি (Expenses)',
        lblExpenseType: 'খরচের বিবরণ / টাইপ',
        lblNote: 'নোট / মন্তব্য',
        btnSaveExpense: 'খরচ সেভ করুন',
        hdrTodayExpenses: 'আজকের খরচ সমূহ',
        hdrFinancialSummary: 'আর্থিক হিসাবের সারসংক্ষেপ (Profit & Loss)',
        lblTotalProdSales: 'মোট এক্সেসরিজ ও ফোন বিক্রি',
        lblGrossMargin: 'পণ্য বিক্রয়ের মূল লাভ',
        lblMfsCommission: 'রিচার্জ ও MFS কমিশন',
        lblTotalShopExpenses: 'দোকানের মোট খরচ',
        lblFinalNetProfit: 'আজকের চূড়ান্ত নিট লাভ (Net Profit)',
        descNetProfitFormula: '(পণ্য বিক্রির লাভ + MFS কমিশন - মোট খরচ)',
        settingsTitle: 'দোকান সেটিংস ও কাস্টমাইজেশন (Settings)',
        settingsSubtitle: 'দোকানের প্রোফাইল, ভ্যাট/ট্যাক্স, ইনভয়েস, লো-স্টক অ্যালার্ট, ভাষা, থিম এবং ব্যাকআপ রিস্টোর ম্যানেজ করুন',
        cfgShopProfileHeader: 'দোকান প্রোফাইল ও ইনভয়েস হেডার',
        lblShopName: 'দোকানের নাম (Shop Name)',
        lblShopBranch: 'শাখা / ব্রাঞ্চ (Branch / Location)',
        lblHotline: 'হটলাইন ফোন (Hotline Phone)',
        lblReceiptFooter: 'ইনভয়েস ফুটার বার্তা (Receipt Footer Message)',
        lblDefaultWarranty: 'ডিফল্ট ওয়ারেন্টি শর্তাবলী (Default Warranty Terms)',
        btnSaveProfile: 'প্রোফাইল সেভ করুন',
        cfgInvoiceOptionsHeader: 'ইনভয়েস, ভ্যাট ও বিলিং সেটিংস',
        lblVatRate: 'ভ্যাট / ট্যাক্স শতকরা (VAT Rate %)',
        lblShowDueOnReceipt: 'মেমোতে কাস্টমার বাকি প্রদর্শন করবেন?',
        optYes: 'হ্যাঁ (প্রদর্শন করুন)',
        optNo: 'না (হাইড রাখুন)',
        lblBarcodePaperSize: 'বারকোড স্টিকার পেপার সাইজ',
        optStandardSticker: 'Standard (50mm x 25mm)',
        optMiniSticker: 'Mini Stencil Label',
        btnSaveInvoiceCfg: 'ইনভয়েস কনফিগ সেভ করুন',
        cfgStockAlertHeader: 'স্টক অ্যালার্ট ও MFS কমিশন হার',
        lblLowStockLimit: 'লো-স্টক নোটিফিকেশন লিমিট (Low Stock Limit)',
        lblFlexiCommRate: 'ফ্লেক্সিলোড ডিফল্ট কমিশন (%)',
        lblMfsCommRate: 'bKash/Nagad ক্যাশআউট কমিশন (%)',
        btnSaveAlertCfg: 'অ্যালার্ট সেটিংস সেভ করুন',
        cfgLangThemeHeader: 'ভাষা ও থিম কাস্টমাইজেশন',
        lblSysLang: 'সিস্টেম ভাষা (Language / ভাষা)',
        lblDesignTheme: 'ডিজাইন থিম (Interface Theme)',
        themeDark: 'ডার্ক মোড (Dark)',
        themeLight: 'লাইট মোড (Light)',
        cfgBackupHeader: 'ডেটা ব্যাকআপ, রিস্টোর ও ফ্যাক্টরি রিসেট',
        descBackup: 'আপনার দোকানের যাবতীয় বিক্রয়, ইনভেন্টরি স্টক, বাকির হিসেব ব্যাকআপ রাখুন বা ফাইল আপলোড করে রিস্টোর করুন।',
        lblExportJson: '১. JSON ব্যাকআপ ডাউনলোড',
        btnExportBackup: 'JSON ব্যাকআপ ডাউনলোড করুন',
        lblImportJson: '২. JSON ফাইল থেকে রিস্টোর',
        lblDangerZone: 'ডেঞ্জার জোন (Danger Zone)',
        descFactoryReset: 'সমস্ত ডেটা মুছে ফেলে প্রাথমিক স্যাম্পল ডেমো ডেটা ব্যাক আনুন',
        btnResetFactory: 'ফ্যাক্টরি রিসেট',
        receiptHeaderTitle: 'ইনভয়েস রসিদ (Print Preview)',
        lblMemoNo: 'মেমো #',
        lblMemoDate: 'তারিখ',
        lblMemoCustomer: 'কাস্টমার',
        thItem: 'আইটেম',
        thQty: 'পরিমাণ',
        thPrice: 'মূল্য',
        lblPayMethod: 'পেমেন্ট মাধ্যম',
        btnClose: 'বন্ধ করুন',
        btnPrintMemo: 'প্রিন্ট মেমো (Print)',
        modalAddProdTitle: 'ইনভেন্টরিতে নতুন প্রোডাক্ট যোগ',
        lblProdName: 'প্রোডাক্ট নাম ও ব্র্যান্ড',
        lblCategoryProps: 'ক্যাটাগরি ভিত্তিক ডায়নামিক প্রপার্টিজ (অটো সিলেক্টেড)',
        lblImeiSerial: 'IMEI / সিরিয়াল নম্বরসমূহ (যদি হ্যান্ডসেট হয়, কমা দিয়ে আলাদা করুন)',
        btnCancel: 'বাতিল',
        modalAddRepairTitle: 'নতুন মোবাইল সার্ভিসিং জবশিট তৈরি',
        lblCustName: 'কাস্টমারের নাম',
        lblPasscode: 'পাসকোড / প্যাটার্ন (যদি থাকে)',
        btnGenToken: 'টোকেন জেনারেট করুন',
        modalAddTradeTitle: 'পুরাতন ফোন কেনা ও NID রেকর্ড এনট্রি',
        lblImei1: 'IMEI ১ নম্বর',
        lblSellerName: 'বিক্রেতার নাম',
        lblSellerPhone: 'বিক্রেতার মোবাইল নম্বর',
        lblCondition: 'অবস্থা / এক্সেসরিজ সাথে আছে?',
        btnSaveRecord: 'রেকর্ড সেভ করুন',
        modalAddCustomerTitle: 'নতুন বাকির খাতা অ্যাকাউন্ট',
        lblInitialDue: 'প্রাথমিক বাকির পরিমাণ (৳)',
        lblDueNote: 'বাকির বিবরণ / পণ্য',
        btnCreateAccount: 'অ্যাবাউন্ট তৈরি করুন',
        modalBarcodeTitle: 'বারকোড স্টিকার প্রিন্ট',
        lblPrice: 'মূল্য',
        btnPrintSticker: 'স্টিকার প্রিন্ট'
    },
    en: {
        brandTitle: 'Dokan Manager',
        brandSub: 'Telecom & Accessories',
        navDashboard: 'Dashboard',
        navPos: 'POS Billing',
        navInventory: 'Stock & Inventory',
        navRecharge: 'Recharge & MFS',
        navDues: 'Customer Dues',
        navRepair: 'Mobile Repairing',
        navTradein: 'Used Phone Trade-In',
        navReports: 'Profit & Loss',
        navSettings: 'Settings & Theme',
        headerLiveSales: 'Live Sales',
        quickNewBill: 'New Invoice (F2)',
        userName: 'Yusuf Ahmed',
        userRole: 'Shop Owner',
        dashTitle: 'Shop Overview',
        dashSubtitle: 'Daily overview of telecom sales, recharge, dues, and inventory',
        lblTodaySales: "Today's Total Sales",
        lblNetProfit: 'Estimated Net Profit',
        lblTotalDues: 'Total Customer Dues',
        lblMfsBalance: 'Recharge & MFS Cash',
        trendSales: '15.4% Growth',
        trendProfit: 'Margin 18.2%',
        trendCash: 'Cash In/Out Balance',
        hdrRecentSales: 'Recent Sales Invoices',
        btnViewAll: 'View All',
        hdrLowStock: 'Low Stock Alerts',
        btnUpdateStock: 'Update Stock',
        hdrActiveRepairs: 'Mobile Repairing Status',
        thInvoiceId: 'Invoice ID',
        thCustomer: 'Customer',
        thItems: 'Items',
        thPayMethod: 'Payment Method',
        thTotalAmt: 'Total Amount',
        thAction: 'Action',
        catAll: 'All Items',
        catPhones: 'Smartphones',
        catChargers: 'Chargers & Cables',
        catGlass: 'Glass & Cover',
        catAudio: 'Earphones & Audio',
        catPower: 'Power Bank',
        catSim: 'SIM & Memory',
        cartTitle: 'Cart Items',
        btnClearCart: 'Clear Cart',
        emptyCartMsg: 'Cart is empty. Click or scan products!',
        lblSubtotal: 'Subtotal',
        lblDiscount: 'Discount (৳)',
        lblGrandTotal: 'Grand Total',
        payCash: 'Cash',
        paybKash: 'bKash',
        payNagad: 'Nagad',
        payCredit: 'Credit / Due',
        btnCompleteSale: 'Complete Sale & Print Receipt',
        invTitle: 'Stock & Inventory Management',
        invSubtitle: 'Manage handset (IMEI) & accessories stock',
        btnAddProduct: 'Add New Product',
        optAllCat: 'All Categories',
        optAllStock: 'All Stock Status',
        optLowStock: 'Low Stock',
        optInStock: 'In Stock',
        thBarcode: 'Barcode / ID',
        thProdBrand: 'Product & Brand',
        thCategory: 'Category',
        thBuyPrice: 'Buy Price',
        thSellPrice: 'Sell Price',
        thStockQty: 'Stock Qty',
        thImei: 'IMEI / Serial',
        rchTitle: 'Recharge & MFS Cash Register',
        rchSubtitle: 'Digital cash ledger for Flexiload & MFS (bKash/Nagad)',
        rchFormHeader: 'New Recharge / MFS Entry',
        lblServiceType: 'Service Type',
        lblCustPhone: 'Customer Phone',
        lblAmount: 'Amount (৳)',
        lblCommission: 'Commission / Net Income (৳)',
        btnSaveEntry: 'Save Entry',
        rchLedgerHeader: 'Daily Recharge & MFS Register',
        thTime: 'Time',
        thType: 'Type',
        thPhone: 'Phone Number',
        duesTitle: 'Customer Due Ledger',
        duesSubtitle: 'Manage customer dues, partial collection & WhatsApp reminders',
        btnAddCustomerDue: 'Add Due Customer',
        thAddressNote: 'Address / Notes',
        thDueDetails: 'Due Details',
        thTotalDue: 'Total Due',
        repTitle: 'Mobile Repair & Servicing',
        repSubtitle: 'Issue repair job tokens & track delivery pipeline',
        btnAddRepairJob: 'Create Repair Job Sheet',
        thTokenId: 'Token ID',
        thCustMobile: 'Customer & Phone',
        thPhoneModel: 'Phone Model',
        thProblemDetails: 'Problem Description',
        thEstBill: 'Est. Bill',
        thAdvance: 'Advance',
        thStatus: 'Status',
        tradeTitle: 'Used Phone Buy/Sell & NID Tracker',
        tradeSubtitle: 'Track secondhand phones & seller NID for legal compliance',
        btnAddTradeIn: 'Buy Used Phone',
        thPurchaseDate: 'Purchase Date',
        thImei12: 'IMEI 1 & 2',
        thSellerName: 'Seller Name & Phone',
        thNidNo: 'NID Card No.',
        thPurchasePrice: 'Purchase Price',
        repDashTitle: 'Profit & Loss Statement',
        repDashSubtitle: 'Revenue, shop expenses, MFS commission & net profit analytics',
        hdrExpenseEntry: 'Shop Expense Entry',
        lblExpenseType: 'Expense Category',
        lblNote: 'Notes',
        btnSaveExpense: 'Save Expense',
        hdrTodayExpenses: "Today's Expenses",
        hdrFinancialSummary: 'Financial Summary',
        lblTotalProdSales: 'Total Sales',
        lblGrossMargin: 'Gross Margin',
        lblMfsCommission: 'MFS Commissions',
        lblTotalShopExpenses: 'Total Expenses',
        lblFinalNetProfit: 'Final Net Profit',
        descNetProfitFormula: '(Gross Margin + Commissions - Expenses)',
        settingsTitle: 'Shop Settings & Customization',
        settingsSubtitle: 'Manage shop profile, VAT/Tax, invoices, low stock alerts, language, theme, and backups',
        cfgShopProfileHeader: 'Shop Profile & Invoice Header',
        lblShopName: 'Shop Name',
        lblShopBranch: 'Branch Location',
        lblHotline: 'Hotline Phone',
        lblReceiptFooter: 'Receipt Footer Text',
        lblDefaultWarranty: 'Default Warranty Terms',
        btnSaveProfile: 'Save Profile Settings',
        cfgInvoiceOptionsHeader: 'Invoice, Tax & Billing Options',
        lblVatRate: 'VAT Rate %',
        lblShowDueOnReceipt: 'Show Customer Due Summary on Receipt?',
        optYes: 'Yes (Show Summary)',
        optNo: 'No (Hide)',
        lblBarcodePaperSize: 'Barcode Stencil Label Size',
        optStandardSticker: 'Standard (50mm x 25mm)',
        optMiniSticker: 'Mini Stencil Label',
        btnSaveInvoiceCfg: 'Save Invoice Options',
        cfgStockAlertHeader: 'Stock Limit Alerts & MFS Rates',
        lblLowStockLimit: 'Low Stock Alert Limit',
        lblFlexiCommRate: 'Flexiload Commission Rate (%)',
        lblMfsCommRate: 'MFS CashOut Commission (%)',
        btnSaveAlertCfg: 'Save Alert & Rate Settings',
        cfgLangThemeHeader: 'Language & Theme Customization',
        lblSysLang: 'System Language',
        lblDesignTheme: 'Interface Theme',
        themeDark: 'Dark Mode',
        themeLight: 'Light Mode',
        cfgBackupHeader: 'Database Backup, Restore & Reset',
        descBackup: 'Download JSON backup file to keep your shop data safe or upload JSON file to restore.',
        lblExportJson: '1. Export JSON Database Backup',
        btnExportBackup: 'Download JSON Backup',
        lblImportJson: '2. Restore Database from JSON File',
        lblDangerZone: 'Danger Zone',
        descFactoryReset: 'Reset all custom entries back to sample factory defaults',
        btnResetFactory: 'Factory Reset',
        receiptHeaderTitle: 'Invoice Receipt (Print Preview)',
        lblMemoNo: 'Memo #',
        lblMemoDate: 'Date',
        lblMemoCustomer: 'Customer',
        thItem: 'Item',
        thQty: 'Qty',
        thPrice: 'Price',
        lblPayMethod: 'Payment Method',
        btnClose: 'Close',
        btnPrintMemo: 'Print Receipt',
        modalAddProdTitle: 'Add New Product to Inventory',
        lblProdName: 'Product Name & Brand',
        lblCategoryProps: 'Category Dynamic Properties (Auto-Selected)',
        lblImeiSerial: 'IMEI / Serial Numbers (if handset, comma separated)',
        btnCancel: 'Cancel',
        modalAddRepairTitle: 'Create Mobile Repair Job Sheet',
        lblCustName: 'Customer Name',
        lblPasscode: 'Passcode / Pattern (if any)',
        btnGenToken: 'Generate Repair Token',
        modalAddTradeTitle: 'Used Phone Buy & NID Record Entry',
        lblImei1: 'IMEI 1 Number',
        lblSellerName: 'Seller Name',
        lblSellerPhone: 'Seller Phone Number',
        lblCondition: 'Condition / Accessories Included',
        btnSaveRecord: 'Save Record',
        modalAddCustomerTitle: 'New Customer Due Account',
        lblInitialDue: 'Initial Due Amount (৳)',
        lblDueNote: 'Due Notes / Products',
        btnCreateAccount: 'Create Account',
        modalBarcodeTitle: 'Print Barcode Sticker',
        lblPrice: 'Price',
        btnPrintSticker: 'Print Sticker'
    }
};

window.App = {
    init() {
        this.bindNavigation();
        this.bindGlobalSearch();
        this.bindModals();
        this.bindThemeToggle();
        this.bindShortcuts();
        this.bindSettingsForm();
        this.initCurrentDate();

        // Load saved settings & apply language
        this.applySettings();

        // Initialize sub-engines
        if (window.PosEngine) window.PosEngine.init();
        if (window.InventoryManager) window.InventoryManager.init();
        if (window.LedgerManager) window.LedgerManager.init();
        if (window.RepairManager) window.RepairManager.init();
        if (window.TradeInManager) window.TradeInManager.init();
        if (window.ReportsManager) window.ReportsManager.init();

        this.refreshDashboard();
    },

    applySettings() {
        const settings = DataManager.getSettings();

        // 1. Theme
        if (settings.theme === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }

        // 2. Shop Profile in UI
        const sidebarShop = document.getElementById('sidebarShopName');
        const sidebarBranch = document.getElementById('sidebarShopBranch');
        const recHeaderName = document.querySelector('#printableReceiptContent .receipt-header h2');
        const recHeaderBranch = document.querySelector('#printableReceiptContent .receipt-header p:nth-child(2)');

        if (sidebarShop) sidebarShop.textContent = settings.shopName;
        if (sidebarBranch) sidebarBranch.textContent = settings.shopBranch;
        if (recHeaderName) recHeaderName.textContent = settings.shopName;
        if (recHeaderBranch) recHeaderBranch.textContent = settings.shopBranch;

        // Settings input fields
        const cfgName = document.getElementById('cfgShopName');
        const cfgBranch = document.getElementById('cfgShopBranch');
        const cfgPhone = document.getElementById('cfgShopPhone');
        const cfgFooter = document.getElementById('cfgReceiptFooter');
        const cfgWarranty = document.getElementById('cfgDefaultWarranty');
        const cfgVat = document.getElementById('cfgVatRate');
        const cfgDueSum = document.getElementById('cfgShowDueSummary');
        const cfgPaper = document.getElementById('cfgReceiptPaperSize');
        const cfgSticker = document.getElementById('cfgBarcodeStickerSize');
        const cfgLowStock = document.getElementById('cfgLowStockLimit');
        const cfgFlexi = document.getElementById('cfgFlexiRate');
        const cfgMfs = document.getElementById('cfgMfsRate');

        if (cfgName) cfgName.value = settings.shopName;
        if (cfgBranch) cfgBranch.value = settings.shopBranch;
        if (cfgPhone) cfgPhone.value = settings.hotline;
        if (cfgFooter) cfgFooter.value = settings.receiptFooter;
        if (cfgWarranty) cfgWarranty.value = settings.defaultWarranty || '৭ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য';
        if (cfgVat) cfgVat.value = settings.vatRate || 0;
        if (cfgDueSum) cfgDueSum.value = settings.showDueSummary || 'yes';
        if (cfgPaper) cfgPaper.value = settings.receiptPaperSize || '80mm';
        if (cfgSticker) cfgSticker.value = settings.stickerSize || '50x25';
        if (cfgLowStock) cfgLowStock.value = settings.lowStockLimit || 5;
        if (cfgFlexi) cfgFlexi.value = settings.flexiRate || 2.7;
        if (cfgMfs) cfgMfs.value = settings.mfsRate || 0.4;

        // 3. Language
        this.setLanguage(settings.language || 'bn', false);
    },

    setLanguage(lang, save = true) {
        if (save) {
            const settings = DataManager.getSettings();
            settings.language = lang;
            DataManager.saveSettings(settings);
        }

        // Highlight active lang button in settings
        const bnBtn = document.getElementById('langBnBtn');
        const enBtn = document.getElementById('langEnBtn');
        if (bnBtn && enBtn) {
            if (lang === 'bn') {
                bnBtn.classList.add('active');
                enBtn.classList.remove('active');
            } else {
                enBtn.classList.add('active');
                bnBtn.classList.remove('active');
            }
        }

        // Highlight active lang button in header
        const hdrBn = document.getElementById('hdrLangBn');
        const hdrEn = document.getElementById('hdrLangEn');
        if (hdrBn && hdrEn) {
            if (lang === 'bn') {
                hdrBn.classList.add('active');
                hdrEn.classList.remove('active');
            } else {
                hdrEn.classList.add('active');
                hdrBn.classList.remove('active');
            }
        }

        // Translate all elements with data-i18n
        const elements = document.querySelectorAll('[data-i18n]');
        const dict = i18nDict[lang] || i18nDict.bn;

        elements.forEach(el => {
            const key = el.dataset.i18n;
            if (dict[key]) {
                el.textContent = dict[key];
            }
        });

        // Translate Placeholders
        const globalSearch = document.getElementById('globalSearchInput');
        if (globalSearch) {
            globalSearch.placeholder = lang === 'en'
                ? 'Search Product, IMEI, Customer Due, Repair Job (Ctrl+K)...'
                : 'প্রোডাক্ট, IMEI, বাকির কাস্টমার বা রিপেয়ার জব খুঁজুন (Ctrl+K)...';
        }

        const posSearch = document.getElementById('posSearchInput');
        if (posSearch) {
            posSearch.placeholder = lang === 'en'
                ? 'Search Product Name, Category or Scan Barcode...'
                : 'প্রোডাক্ট নাম, ক্যাটালগ বা স্ক্যান বারকোড...';
        }

        const invSearch = document.getElementById('invSearchInput');
        if (invSearch) {
            invSearch.placeholder = lang === 'en'
                ? 'Search Product Name, Model or Barcode...'
                : 'পণ্যের নাম, মডেল বা বারকোড খুঁজুন...';
        }

        // Re-render components for language sensitive elements
        if (window.PosEngine) window.PosEngine.renderCatalog();
        if (window.InventoryManager) window.InventoryManager.renderInventoryTable();
        if (window.LedgerManager) {
            window.LedgerManager.renderRechargeTable();
            window.LedgerManager.renderDuesTable();
        }
        if (window.RepairManager) window.RepairManager.renderRepairTable();
        if (window.TradeInManager) window.TradeInManager.renderTradeInTable();
        if (window.ReportsManager) window.ReportsManager.calculateProfit();
    },

    setTheme(themeName) {
        const settings = DataManager.getSettings();
        settings.theme = themeName;
        DataManager.saveSettings(settings);

        if (themeName === 'light') {
            document.body.classList.add('light-theme');
        } else {
            document.body.classList.remove('light-theme');
        }

        const iconHtml = themeName === 'light' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        const toggleBtn = document.getElementById('themeToggleBtn');
        const hdrToggleBtn = document.getElementById('hdrThemeToggleBtn');
        if (toggleBtn) toggleBtn.innerHTML = iconHtml;
        if (hdrToggleBtn) hdrToggleBtn.innerHTML = iconHtml;
    },

    bindSettingsForm() {
        const shopForm = document.getElementById('settingsShopForm');
        if (shopForm) {
            shopForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const settings = DataManager.getSettings();
                settings.shopName = document.getElementById('cfgShopName').value.trim();
                settings.shopBranch = document.getElementById('cfgShopBranch').value.trim();
                settings.hotline = document.getElementById('cfgShopPhone').value.trim();
                settings.receiptFooter = document.getElementById('cfgReceiptFooter').value.trim();
                settings.defaultWarranty = document.getElementById('cfgDefaultWarranty').value.trim();

                DataManager.saveSettings(settings);
                this.applySettings();
                alert(settings.language === 'en' ? 'Shop Profile Settings Updated!' : 'দোকানের প্রোফাইল সেটিংস আপডেট সম্পন্ন হয়েছে!');
            });
        }

        const invoiceForm = document.getElementById('settingsInvoiceForm');
        if (invoiceForm) {
            invoiceForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const settings = DataManager.getSettings();
                settings.vatRate = parseFloat(document.getElementById('cfgVatRate').value) || 0;
                settings.showDueSummary = document.getElementById('cfgShowDueSummary').value;
                settings.receiptPaperSize = document.getElementById('cfgReceiptPaperSize').value;
                settings.stickerSize = document.getElementById('cfgBarcodeStickerSize').value;

                DataManager.saveSettings(settings);
                alert(settings.language === 'en' ? 'Invoice Options Saved!' : 'ইনভয়েস সেটিংস সেভ করা হয়েছে!');
            });
        }

        const alertForm = document.getElementById('settingsAlertsForm');
        if (alertForm) {
            alertForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const settings = DataManager.getSettings();
                settings.lowStockLimit = parseInt(document.getElementById('cfgLowStockLimit').value) || 5;
                settings.flexiRate = parseFloat(document.getElementById('cfgFlexiRate').value) || 2.7;
                settings.mfsRate = parseFloat(document.getElementById('cfgMfsRate').value) || 0.4;

                DataManager.saveSettings(settings);
                this.refreshDashboard();
                alert(settings.language === 'en' ? 'Alerts & Rates Updated!' : 'অ্যালার্ট ও কমিশন হার আপডেট করা হয়েছে!');
            });
        }
    },

    async exportBackupData() {
        let data;
        if (DataManager.dbOnline) {
            try {
                const res = await fetch(`${API_BASE}/backup/export`);
                if (res.ok) {
                    data = await res.json();
                }
            } catch (err) {
                console.warn('Backend export failed, falling back to LocalStorage:', err);
            }
        }

        if (!data) {
            data = {
                exportDate: new Date().toISOString(),
                products: DataManager.getProducts(),
                sales: DataManager.getSales(),
                recharges: DataManager.getRecharges(),
                dues: DataManager.getDues(),
                repairs: DataManager.getRepairs(),
                tradeIns: DataManager.getTradeIns(),
                expenses: DataManager.getExpenses(),
                settings: DataManager.getSettings()
            };
        }

        const jsonStr = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `Dokan_Manager_Backup_${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
    },

    importBackupData(event) {
        const file = event.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = async (e) => {
            try {
                const data = JSON.parse(e.target.result);
                if (data.products) DataManager.saveProducts(data.products);
                if (data.sales) DataManager.saveSales(data.sales);
                if (data.recharges) DataManager.saveRecharges(data.recharges);
                if (data.dues) DataManager.saveDues(data.dues);
                if (data.repairs) DataManager.saveRepairs(data.repairs);
                if (data.tradeIns) DataManager.saveTradeIns(data.tradeIns);
                if (data.expenses) DataManager.saveExpenses(data.expenses);
                if (data.settings) DataManager.saveSettings(data.settings);

                if (DataManager.dbOnline) {
                    await fetch(`${API_BASE}/backup/import`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data)
                    }).catch(err => console.warn('MySQL import sync failed:', err));
                }

                alert('ডাটাবেজ সফলভাবে রিস্টোর করা হয়েছে!');
                location.reload();
            } catch (err) {
                alert('ভুল ফাইল ফরম্যাট! দয়া করে সঠিক JSON ব্যাকআপ ফাইল নির্বাচন করুন।');
            }
        };
        reader.readAsText(file);
    },

    resetFactoryData() {
        const settings = DataManager.getSettings();
        const pin = prompt(settings.language === 'en' ? 'Enter Shop Owner PIN to confirm reset (Default: 1234):' : 'ফ্যাক্টরি রিসেট নিশ্চিত করতে শপ ওনার PIN দিন (ডিফল্ট: 1234):', '');
        if (pin !== '1234' && pin !== (settings.adminPin || '1234')) {
            alert(settings.language === 'en' ? 'Incorrect PIN! Operation cancelled.' : 'ভুল PIN! ফ্যাক্টরি রিসেট বাতিল করা হলো।');
            return;
        }

        const msg = settings.language === 'en'
            ? '⚠️ Warning: Reset all data back to sample factory defaults?'
            : '⚠️ সতর্কবার্তা: আপনি কি নিশ্চিত যে সমস্ত ডেটা মুছে ফেলে ফ্যাক্টরি রিসেট (স্যাম্পল ডেটা) ব্যাক আনবেন?';
        if (confirm(msg)) {
            localStorage.clear();
            location.reload();
        }
    },

    initCurrentDate() {
        const badge = document.getElementById('currentDateBadge');
        if (badge) {
            const settings = DataManager.getSettings();
            const now = new Date();
            const locale = settings.language === 'en' ? 'en-US' : 'bn-BD';
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            badge.textContent = now.toLocaleDateString(locale, options);
        }
    },

    bindNavigation() {
        const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
        navItems.forEach(item => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                const tab = item.dataset.tab;
                this.switchTab(tab);
            });
        });

        const quickPosBtn = document.getElementById('quickPosBtn');
        if (quickPosBtn) {
            quickPosBtn.addEventListener('click', () => this.switchTab('pos'));
        }

        const menuBtn = document.getElementById('mobileMenuBtn');
        const sidebar = document.querySelector('.sidebar');
        if (menuBtn && sidebar) {
            menuBtn.addEventListener('click', () => {
                sidebar.classList.toggle('active');
            });
        }
    },

    switchTab(tabId) {
        const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
        navItems.forEach(item => {
            if (item.dataset.tab === tabId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });

        const panels = document.querySelectorAll('.view-panel');
        panels.forEach(p => p.classList.remove('active'));

        const targetPanel = document.getElementById(`view-${tabId}`);
        if (targetPanel) {
            targetPanel.classList.add('active');
        }

        if (tabId === 'dashboard') this.refreshDashboard();
        if (tabId === 'inventory') window.InventoryManager?.renderInventoryTable();
        if (tabId === 'recharge') window.LedgerManager?.renderRechargeTable();
        if (tabId === 'dues') window.LedgerManager?.renderDuesTable();
        if (tabId === 'repair') window.RepairManager?.renderRepairTable();
        if (tabId === 'tradein') window.TradeInManager?.renderTradeInTable();
        if (tabId === 'reports') window.ReportsManager?.calculateProfit();

        document.querySelector('.sidebar')?.classList.remove('active');
    },

    refreshDashboard() {
        const sales = DataManager.getSales();
        const dues = DataManager.getDues();
        const products = DataManager.getProducts();
        const repairs = DataManager.getRepairs();
        const recharges = DataManager.getRecharges();
        const settings = DataManager.getSettings();
        const lang = settings.language || 'bn';

        const today = new Date().toISOString().split('T')[0];

        const todaySalesList = sales.filter(s => s.date === today);
        const todaySalesSum = todaySalesList.reduce((sum, s) => sum + s.total, 0);

        let grossProfit = 0;
        todaySalesList.forEach(s => {
            s.items.forEach(i => {
                const buy = i.buyPrice || 0;
                grossProfit += (i.price - buy) * i.qty;
            });
            grossProfit -= (s.discount || 0);
        });

        const totalDuesSum = dues.reduce((sum, d) => sum + d.amount, 0);
        const totalRechargeCash = recharges.reduce((sum, r) => sum + r.amount, 0);

        document.getElementById('headerTodaySales').textContent = todaySalesSum;
        document.getElementById('dashTodaySales').textContent = todaySalesSum;
        document.getElementById('dashNetProfit').textContent = grossProfit;
        document.getElementById('dashTotalDues').textContent = totalDuesSum;

        document.getElementById('dashDueCountText').textContent = lang === 'en'
            ? `${dues.length} Pending Accounts`
            : `${dues.length} জনের নিকট বাকি`;

        document.getElementById('dashMfsBalance').textContent = totalRechargeCash;

        const recentTbody = document.getElementById('recentSalesTbody');
        if (recentTbody) {
            recentTbody.innerHTML = sales.slice(0, 5).map(s => `
                <tr>
                    <td><strong style="color:var(--accent-cyan); font-family:monospace;">${s.id}</strong></td>
                    <td>${s.customer}</td>
                    <td><small>${s.items.map(i => i.name + ' x' + i.qty).join(', ')}</small></td>
                    <td><span class="badge ${s.payMethod === 'Cash' ? 'badge-success' : (s.payMethod === 'Credit' ? 'badge-danger' : 'badge-info')}">${s.payMethod}</span></td>
                    <td style="font-weight:700;">৳${s.total}</td>
                    <td>
                        <button class="btn btn-outline btn-xs" onclick="App.reprintReceipt('${s.id}')"><i class="fa-solid fa-print"></i> ${lang === 'en' ? 'Receipt' : 'মেমো'}</button>
                    </td>
                </tr>
            `).join('');
        }

        const threshold = settings.lowStockLimit || 5;
        const lowStockItems = products.filter(p => p.stock <= threshold);
        document.getElementById('dashLowStockCount').textContent = lowStockItems.length;

        const lowStockContainer = document.getElementById('dashLowStockList');
        if (lowStockContainer) {
            if (lowStockItems.length === 0) {
                lowStockContainer.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted);">${lang === 'en' ? 'All products have adequate stock.' : 'সব প্রোডাক্টের পর্যাপ্ত স্টক রয়েছে।'}</div>`;
            } else {
                lowStockContainer.innerHTML = lowStockItems.slice(0, 4).map(p => `
                    <div class="low-stock-item">
                        <span><strong>${p.name}</strong> (${p.category})</span>
                        <span class="badge badge-danger">${p.stock} Pcs ${lang === 'en' ? 'Left' : 'বাকি'}</span>
                    </div>
                `).join('');
            }
        }

        const activeRepairs = repairs.filter(r => r.status !== 'Delivered');
        document.getElementById('dashActiveRepairsCount').textContent = `${activeRepairs.length} ${lang === 'en' ? 'Running' : 'রানিং'}`;

        const repairMiniContainer = document.getElementById('dashRepairMiniList');
        if (repairMiniContainer) {
            if (activeRepairs.length === 0) {
                repairMiniContainer.innerHTML = `<div style="font-size:0.82rem; color:var(--text-muted);">${lang === 'en' ? 'No active repair jobs right now.' : 'বর্তমানে কোনো রানিং সার্ভিসিং বাকি নেই।'}</div>`;
            } else {
                repairMiniContainer.innerHTML = activeRepairs.slice(0, 3).map(r => `
                    <div class="repair-mini-item">
                        <div>
                            <strong>${r.model}</strong> - <small style="color:var(--text-secondary);">${r.customer}</small><br>
                            <small style="color:var(--text-muted);">${r.problem}</small>
                        </div>
                        <span class="badge ${r.status === 'Ready' ? 'badge-telecom' : 'badge-warning'}">${r.status}</span>
                    </div>
                `).join('');
            }
        }
    },

    reprintReceipt(saleId) {
        const sales = DataManager.getSales();
        const saleRecord = sales.find(s => s.id === saleId);
        if (!saleRecord) return;

        const settings = DataManager.getSettings();
        const isEn = settings.language === 'en';

        // Populate Shop Header & Footer
        const recHeaderName = document.querySelector('#printableReceiptContent .receipt-header h2');
        const recHeaderBranch = document.querySelector('#printableReceiptContent .receipt-header p:nth-child(2)');
        const recHeaderPhone = document.querySelector('#printableReceiptContent .receipt-header p:nth-child(3)');
        const recFooterMsg = document.querySelector('#printableReceiptContent .receipt-footer p');

        if (recHeaderName) recHeaderName.textContent = settings.shopName || 'আমাদের দোকান';
        if (recHeaderBranch) recHeaderBranch.textContent = settings.shopBranch || '';
        if (recHeaderPhone) recHeaderPhone.textContent = `${isEn ? 'Hotline' : 'হটলাইন'}: ${settings.hotline || ''}`;
        if (recFooterMsg) recFooterMsg.textContent = settings.receiptFooter || '*** ধন্যবাদ আবার আসবেন ***';

        document.getElementById('recId').textContent = saleRecord.id;
        document.getElementById('recDate').textContent = saleRecord.date + ' (' + (saleRecord.time || '') + ')';
        document.getElementById('recCustomer').textContent = saleRecord.customer;
        document.getElementById('recSubtotal').textContent = saleRecord.subtotal.toLocaleString();
        document.getElementById('recDiscount').textContent = saleRecord.discount ? '-' + saleRecord.discount.toLocaleString() : '0';
        document.getElementById('recTotal').textContent = saleRecord.total.toLocaleString();
        
        const payMethodMap = {
            'Cash': isEn ? 'Cash' : 'ক্যাশ',
            'bKash': isEn ? 'bKash' : 'বিকাশ',
            'Nagad': isEn ? 'Nagad' : 'নগদ',
            'Credit': isEn ? 'Credit / Due' : 'বাকিতে'
        };
        document.getElementById('recPayMethod').textContent = payMethodMap[saleRecord.payMethod] || saleRecord.payMethod;

        const watermarkEl = document.getElementById('recWatermark');
        if (watermarkEl) {
            const isUnpaid = saleRecord.payMethod === 'Credit';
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

        const modal = document.getElementById('thermalReceiptModal');
        const paperSelect = document.getElementById('receiptModalPaperSelector');
        const pSize = settings.receiptPaperSize || '80mm';
        if (paperSelect) paperSelect.value = pSize;
        this.changeReceiptPaperSize(pSize);
        this.renderInvoiceQrCode(saleRecord);

        if (modal) modal.classList.add('active');
    },

    changeReceiptPaperSize(paperSize) {
        const modal = document.getElementById('thermalReceiptModal');
        const modalCard = modal?.querySelector('.modal-card');
        if (modalCard) {
            modalCard.classList.remove('paper-80mm', 'paper-57mm', 'paper-a4', 'paper-a5', 'paper-a5r');
            modalCard.classList.add(`paper-${(paperSize || '80mm').toLowerCase()}`);
        }
    },

    renderInvoiceQrCode(saleRecord) {
        if (!saleRecord) return;
        const settings = DataManager.getSettings();
        const shopName = settings.shopName || 'Dokan Manager';
        const status = saleRecord.payMethod === 'Credit' ? 'UNPAID' : 'PAID';
        const qrText = `Shop: ${shopName}\nInvoice: ${saleRecord.id}\nDate: ${saleRecord.date}\nCustomer: ${saleRecord.customer}\nTotal: BDT ${saleRecord.total}\nStatus: ${status}`;

        const qrImg = document.getElementById('receiptQrImg');
        const qrCanvas = document.getElementById('receiptQrCanvas');

        if (window.QRCode && qrCanvas) {
            try {
                QRCode.toDataURL(qrText, { width: 150, margin: 1 }, (err, url) => {
                    if (!err && url && qrImg) {
                        qrImg.src = url;
                        return;
                    }
                });
            } catch (e) {
                console.warn('QRCode library error, fallback to QR server:', e);
            }
        }

        // Fallback to QR server API
        if (qrImg) {
            qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&margin=2&data=${encodeURIComponent(qrText)}`;
        }
    },

    bindGlobalSearch() {
        const input = document.getElementById('globalSearchInput');
        if (!input) return;

        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const query = input.value.toLowerCase().trim();
                if (!query) return;

                this.switchTab('pos');
                const posSearch = document.getElementById('posSearchInput');
                if (posSearch) {
                    posSearch.value = query;
                    window.PosEngine.searchQuery = query;
                    window.PosEngine.renderCatalog();
                }
            }
        });
    },

    bindModals() {
        const modalTriggers = [
            { btn: 'openAddProductModalBtn', modal: 'addProductModal' },
            { btn: 'openAddRepairModalBtn', modal: 'addRepairModal' },
            { btn: 'openAddTradeInModalBtn', modal: 'addTradeInModal' },
            { btn: 'openAddCustomerModalBtn', modal: 'addCustomerModal' },
            { btn: 'addNewCustomerQuickBtn', modal: 'addCustomerModal' },
            { btn: 'navToInventoryBtn', tab: 'inventory' },
            { btn: 'viewAllSalesBtn', tab: 'pos' }
        ];

        modalTriggers.forEach(item => {
            const btn = document.getElementById(item.btn);
            if (btn) {
                btn.addEventListener('click', () => {
                    if (item.modal) {
                        document.getElementById(item.modal)?.classList.add('active');
                    } else if (item.tab) {
                        this.switchTab(item.tab);
                    }
                });
            }
        });

        const closeBtns = document.querySelectorAll('[data-close]');
        closeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const modalId = btn.dataset.close;
                document.getElementById(modalId)?.classList.remove('active');
            });
        });

        const overlays = document.querySelectorAll('.modal-overlay');
        overlays.forEach(overlay => {
            let isMouseDownOnOverlay = false;
            overlay.addEventListener('mousedown', (e) => {
                isMouseDownOnOverlay = (e.target === overlay);
            });
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay && isMouseDownOnOverlay) {
                    overlay.classList.remove('active');
                }
                isMouseDownOnOverlay = false;
            });
        });
    },

    bindThemeToggle() {
        const toggleBtn = document.getElementById('themeToggleBtn');
        const hdrToggleBtn = document.getElementById('hdrThemeToggleBtn');

        const handleToggle = () => {
            const isLight = document.body.classList.contains('light-theme');
            this.setTheme(isLight ? 'dark' : 'light');
        };

        if (toggleBtn) toggleBtn.addEventListener('click', handleToggle);
        if (hdrToggleBtn) hdrToggleBtn.addEventListener('click', handleToggle);
    },

    bindShortcuts() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'F2') {
                e.preventDefault();
                this.switchTab('pos');
            }
            if (e.ctrlKey && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                document.getElementById('globalSearchInput')?.focus();
            }
        });
    }
};

document.addEventListener('DOMContentLoaded', () => {
    window.App.init();
});
