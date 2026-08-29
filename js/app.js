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
        this.initializeFontSizeControl();

        // Initialize sub-engines
        if (window.PosEngine) window.PosEngine.init();
        if (window.InventoryManager) window.InventoryManager.init();
        if (window.LedgerManager) window.LedgerManager.init();
        if (window.RepairManager) window.RepairManager.init();
        if (window.TradeInManager) window.TradeInManager.init();
        if (window.ReportsManager) window.ReportsManager.init();

        this.refreshDashboard();
        this.renderBusinessModulePresets();
        this.renderTenantModuleToggles();
        this.renderCategorySettingsTable();
        this.renderPaymentMethodsSettingsTable();
        this.renderUsersSettingsTable();
        this.renderStaffAccessMatrixTable();
        this.renderPredefinedRolesTable();
        this.renderPermissionMatrixTable();
        this.syncCategoryDropdownsAndTabs();
        this.syncPaymentMethodsUI();
        this.applyTenantModulePermissions();
        this.bindSettingsCardCollapseControls();
        this.bindSuperAdminCardCollapseControls();
        this.updateTopBarUserBadge();
        this.applyOwnerOnlySettingsAccess();
        this.initProductionAuth();
        this.bindBarcodeScannerWakeListeners();
        this.renderSuperAdminTenantSelector();

        // Super Admin must land on the SaaS control hub where tenant creation and platform management are exposed.
        const isSuperAdmin = DataManager.isSuperAdminActive();
        if (isSuperAdmin) {
            this.switchTab('superadmin');
        } else {
            this.switchTab('pos');
            this.focusPosSearch();
        }
    },

    /* Production Auth & Role Access Engine */
    initProductionAuth() {
        const isLoggedIn = localStorage.getItem('dokan_logged_in_v1') === 'true';
        const overlay = document.getElementById('productionLoginOverlay');

        this.renderProdUserSelectOptions();
        this.renderProdUserAvatars();
        this.checkUrlQueryParams();

        if (!isLoggedIn) {
            if (overlay) overlay.style.display = 'flex';
        } else {
            if (overlay) overlay.style.display = 'none';
            this.applyUserRolePermissions();
        }
    },

    checkUrlQueryParams() {
        const urlParams = new URLSearchParams(window.location.search);
        const mode = urlParams.get('mode') || urlParams.get('portal');
        const tenantSlug = urlParams.get('tenant') || urlParams.get('shop');

        if (mode === 'superadmin' || mode === 'master') {
            setTimeout(() => {
                this.openSuperAdminModal();
            }, 200);
        } else if (mode === 'login') {
            const overlay = document.getElementById('productionLoginOverlay');
            if (overlay) overlay.style.display = 'flex';
        }

        if (tenantSlug) {
            const tenants = DataManager.getSaaSTenants();
            const foundTenant = tenants.find(t => t.id.toLowerCase().includes(tenantSlug.toLowerCase()) || t.shopName.toLowerCase().includes(tenantSlug.toLowerCase()));
            if (foundTenant) {
                const shopTitleEl = document.querySelector('.prod-login-brand h2');
                if (shopTitleEl) shopTitleEl.textContent = foundTenant.shopName;
            }
        }
    },

    renderProdUserSelectOptions() {
        const select = document.getElementById('prodUserSelect');
        if (!select) return;

        const users = DataManager.getUsers();
        const roles = DataManager.getRoles();

        select.innerHTML = users.filter(u => u.active).map(u => {
            const r = roles.find(role => role.id === u.roleId);
            const roleText = r ? (r.labelBn || r.name) : u.roleId;
            return `<option value="${u.id}">👤 ${u.name} — ${roleText}</option>`;
        }).join('');
    },

    renderProdUserAvatars() {
        const container = document.getElementById('quickUserAvatarsContainer');
        if (!container) return;

        const users = DataManager.getUsers();
        const roles = DataManager.getRoles();
        const currentUser = DataManager.getCurrentUser();

        const roleIcons = {
            'role-superadmin': 'fa-crown',
            'role-admin': 'fa-store',
            'role-manager': 'fa-user-tie',
            'role-salesman': 'fa-cash-register',
            'role-technician': 'fa-screwdriver-wrench'
        };

        container.innerHTML = users.filter(u => u.active).map(u => {
            const r = roles.find(role => role.id === u.roleId);
            const icon = roleIcons[u.roleId] || 'fa-user';
            const roleShort = r ? (r.labelBn || r.name) : u.roleId;
            const isSel = u.id === currentUser.id;

            return `
                <div class="user-avatar-card ${isSel ? 'active' : ''}" onclick="App.selectProdAvatar('${u.id}')">
                    <i class="fa-solid ${icon}"></i>
                    <span>${u.name.split(' ')[0]}</span>
                    <small style="font-size:0.65rem; color:var(--text-muted); display:block;">${roleShort}</small>
                </div>
            `;
        }).join('');
    },

    selectProdAvatar(userId) {
        const users = DataManager.getUsers();
        const found = users.find(u => u.id === userId);
        if (found) {
            const hiddenInput = document.getElementById('prodLoginUserId');
            if (hiddenInput) hiddenInput.value = found.id;

            const usernameInput = document.getElementById('prodUsernameInput');
            if (usernameInput) usernameInput.value = found.username || found.name;

            const pinInput = document.getElementById('prodUserPin');
            if (pinInput) pinInput.value = found.pin || '1234';

            const err = document.getElementById('prodLoginError');
            if (err) err.style.display = 'none';

            // Immediate 1-click login
            this.performProductionLogin();
        }
    },

    appendProdPin(digit) {
        const pinInput = document.getElementById('prodUserPin');
        if (pinInput) {
            if (pinInput.value.length < 6) {
                pinInput.value += digit;
            }
            pinInput.focus();
            pinInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    },

    clearProdPin() {
        const pinInput = document.getElementById('prodUserPin');
        if (pinInput) {
            pinInput.value = '';
            pinInput.focus();
            pinInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    },

    performProductionLogin() {
        const usernameInput = document.getElementById('prodUsernameInput');
        const pinInput = document.getElementById('prodUserPin');
        const errEl = document.getElementById('prodLoginError');
        if (errEl) errEl.style.display = 'none';

        const enteredUser = usernameInput ? usernameInput.value.trim().toLowerCase() : '';
        const enteredPin = pinInput ? pinInput.value.trim() : '';

        const users = DataManager.getUsers();
        let targetUser = null;

        // 1. Super Admin Master Bypass
        if (enteredPin === '9999' || enteredUser === 'superadmin' || enteredUser === 'master') {
            const superAdminUser = users.find(u => u.roleId === 'role-superadmin') || users[0];
            DataManager.setCurrentUser(superAdminUser.id);
            DataManager.setSuperAdminActive(true);
            DataManager.setCurrentTenant('default_shop');
            localStorage.setItem('dokan_logged_in_v1', 'true');

            const overlay = document.getElementById('productionLoginOverlay');
            if (overlay) overlay.style.display = 'none';

            this.updateTopBarUserBadge();
            this.applySettings();
            this.applyUserRolePermissions();
            this.switchTab('superadmin');
            return;
        }

        // 2. Identify Target User by Username / Phone / Name
        if (enteredUser) {
            targetUser = users.find(u => 
                (u.username && u.username.toLowerCase() === enteredUser) || 
                (u.phone && u.phone.replace(/[^0-9]/g, '').includes(enteredUser.replace(/[^0-9]/g, ''))) ||
                (u.name && u.name.toLowerCase().includes(enteredUser))
            );
        }

        // 3. If not found by username, look up by PIN
        if (!targetUser && enteredPin) {
            targetUser = users.find(u => u.pin === enteredPin);
        }

        // 4. If selected via avatar
        if (!targetUser) {
            const selectedAvatarUserId = document.getElementById('prodLoginUserId')?.value;
            if (selectedAvatarUserId) {
                targetUser = users.find(u => u.id === selectedAvatarUserId);
            }
        }

        // 5. Default fallback to Admin
        if (!targetUser) {
            targetUser = users.find(u => u.roleId === 'role-admin') || users[0];
        }

        if (!targetUser) {
            if (errEl) {
                errEl.textContent = '❌ কোনো সক্রিয় ইউজার অ্যাকাউন্ট পাওয়া যায়নি!';
                errEl.style.display = 'block';
            }
            return;
        }

        // 6. Validate PIN if PIN entered
        if (enteredPin && targetUser.pin && targetUser.pin !== enteredPin) {
            if (errEl) {
                errEl.textContent = `❌ ভুল PIN নম্বর! সঠিক ৪-ডিজিট PIN দিন। (ডিফল্ট: Admin 1234, Cashier 1111, Master 9999)`;
                errEl.style.display = 'block';
            }
            if (pinInput) {
                pinInput.value = '';
                pinInput.focus();
            }
            return;
        }

        // 7. Successful Login!
        const isSuperAdmin = targetUser.roleId === 'role-superadmin';
        DataManager.setSuperAdminActive(isSuperAdmin);
        localStorage.setItem('dokan_logged_in_v1', 'true');
        DataManager.setCurrentUser(targetUser.id);
        
        if (isSuperAdmin) {
            DataManager.setCurrentTenant('default_shop');
        } else {
            const tenantId = DataManager.getTenantForUser(targetUser);
            DataManager.setCurrentTenant(tenantId || 'tenant-demo-001');
        }

        const overlay = document.getElementById('productionLoginOverlay');
        if (overlay) overlay.style.display = 'none';

        this.updateTopBarUserBadge();
        this.applySettings();
        this.applyUserRolePermissions();

        if (isSuperAdmin) {
            this.switchTab('superadmin');
        } else if (targetUser.roleId === 'role-technician') {
            this.switchTab('repair');
        } else {
            this.switchTab('pos');
        }
    },

    logout() {
        if (confirm('আপনি কি নিশ্চিত যে সিস্টেম থেকে লগআউট করতে চান?')) {
            localStorage.removeItem('dokan_logged_in_v1');
            localStorage.removeItem('dokan_super_admin_v1');
            localStorage.removeItem('dokan_current_tenant_v1');
            
            const overlay = document.getElementById('productionLoginOverlay');
            if (overlay) overlay.style.display = 'flex';
            
            const pinInput = document.getElementById('prodUserPin');
            if (pinInput) pinInput.value = '';

            const err = document.getElementById('prodLoginError');
            if (err) err.style.display = 'none';
        }
    },

    refreshSystemStatusMonitor() {
        const tenants = DataManager.getSaaSTenants();
        const tenantCountEl = document.getElementById('sysMonitorTenantCount');
        if (tenantCountEl) {
            tenantCountEl.textContent = `${tenants.length} Shops`;
        }

        const feedBox = document.getElementById('systemLogFeedBox');
        if (feedBox) {
            const time = new Date().toLocaleTimeString();
            const newLog = document.createElement('div');
            newLog.textContent = `[HEALTH_CHECK ${time}] Latency check: ${(Math.random() * 1.5 + 0.5).toFixed(1)}ms - DB Ping OK. Active Tenants: ${tenants.length}.`;
            feedBox.appendChild(newLog);
            feedBox.scrollTop = feedBox.scrollHeight;
        }

        this.renderSuperAdminTenantSelector();
        this.renderSaaSTenantsSettingsTable();
        this.renderSaTenantModuleMatrix();
        this.renderUniversalCommonSettings();
    },

    renderUniversalCommonSettings() {
        const u = DataManager.getUniversalCommonSettings();
        const pName = document.getElementById('univPlatformName');
        const pFooter = document.getElementById('univPlatformFooterText');
        const pPhone = document.getElementById('univSupportPhone');
        const pEmail = document.getElementById('univSupportEmail');
        const rBkash = document.getElementById('univBkashRate');
        const rNagad = document.getElementById('univNagadRate');
        const rRocket = document.getElementById('univRocketRate');
        const sTimeout = document.getElementById('univSessionTimeout');
        const sBackup = document.getElementById('univBackupFreq');
        const sMaint = document.getElementById('univMaintenanceMode');

        if (pName) pName.value = u.platformName || '';
        if (pFooter) pFooter.value = u.platformFooterText || 'Dokan Manager ERP System';
        if (pPhone) pPhone.value = u.supportPhone || '';
        if (pEmail) pEmail.value = u.supportEmail || '';
        if (rBkash) rBkash.value = u.bkashRate || '1.85';
        if (rNagad) rNagad.value = u.nagadRate || '1.50';
        if (rRocket) rRocket.value = u.rocketRate || '1.80';
        if (sTimeout) sTimeout.value = u.sessionTimeout || '30';
        if (sBackup) sBackup.value = u.backupFreq || 'daily';
        if (sMaint) sMaint.value = u.maintenanceMode || 'off';
    },

    saveUniversalCommonSettings() {
        if (!this.canAccessPlatformControls()) {
            alert('সুপার এডমিনই প্ল্যাটফর্ম লেভেল ইউনিভার্সাল সেটিংস পরিচালনা করতে পারবেন।');
            return;
        }

        const settings = {
            platformName: document.getElementById('univPlatformName')?.value.trim() || 'দোকান ম্যানেজার SaaS ERP',
            platformFooterText: document.getElementById('univPlatformFooterText')?.value.trim() || 'Dokan Manager ERP System',
            supportPhone: document.getElementById('univSupportPhone')?.value.trim() || '01900000000',
            supportEmail: document.getElementById('univSupportEmail')?.value.trim() || 'support@dokanmanager.com',
            bkashRate: document.getElementById('univBkashRate')?.value.trim() || '1.85',
            nagadRate: document.getElementById('univNagadRate')?.value.trim() || '1.50',
            rocketRate: document.getElementById('univRocketRate')?.value.trim() || '1.80',
            sessionTimeout: document.getElementById('univSessionTimeout')?.value || '30',
            backupFreq: document.getElementById('univBackupFreq')?.value || 'daily',
            maintenanceMode: document.getElementById('univMaintenanceMode')?.value || 'off'
        };

        DataManager.saveUniversalCommonSettings(settings);
        alert('🌐 স্বাগতম! ইউনিভার্সাল প্ল্যাটফর্ম গ্লোবাল সেটিংস ও ফুটার টেক্সট সফলভাবে আপডেট ও সেভ করা হয়েছে।');
    },

    renderSaTenantModuleMatrix() {
        const tbody = document.getElementById('saTenantModuleMatrixTbody');
        if (!tbody) return;

        const tenants = DataManager.getSaaSTenants();
        const permMap = DataManager.getAllTenantModulePermissions();

        tbody.innerHTML = tenants.map(t => {
            const p = permMap[t.id] || { telecom: true, stationery: true, grocery: true, electronics: true, flexiload: true, repair: true, tradein: true };
            const planBadge = t.planId === 'plan-enterprise' ? '👑 Enterprise' : (t.planId === 'plan-pro' ? '🥈 Pro' : '🥉 Basic');
            return `
                <tr class="sa-tenant-perm-row" data-tenant-id="${t.id}">
                    <td style="text-align:left;">
                        <div style="display:flex; align-items:center; gap:0.65rem;">
                            <div style="width:36px; height:36px; border-radius:8px; background:rgba(6,182,212,0.14); color:var(--accent-cyan); display:flex; align-items:center; justify-content:center; font-size:1.15rem;">
                                <i class="fa-solid fa-store"></i>
                            </div>
                            <div>
                                <strong style="font-size:0.94rem; color:var(--text-main); display:block;">${t.shopName}</strong>
                                <small style="color:var(--text-secondary); font-size:0.75rem;">মালিক: ${t.ownerName} | <span class="badge badge-outline" style="font-size:0.68rem;">${planBadge}</span></small>
                            </div>
                        </div>
                    </td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-telecom" ${p.telecom ? 'checked' : ''} title="টেলিকম মডিউল"></div></td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-stationery" ${p.stationery ? 'checked' : ''} title="স্টেশনারি মডিউল"></div></td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-grocery" ${p.grocery ? 'checked' : ''} title="গ্রোসারি মডিউল"></div></td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-electronics" ${p.electronics ? 'checked' : ''} title="ইলেকট্রনিক্স মডিউল"></div></td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-flexiload" ${p.flexiload ? 'checked' : ''} title="ফ্লেক্সিলোড মডিউল"></div></td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-repair" ${p.repair ? 'checked' : ''} title="সার্ভিসিং মডিউল"></div></td>
                    <td style="text-align:center;"><div class="matrix-checkbox-wrapper"><input type="checkbox" class="matrix-checkbox mod-check-tradein" ${p.tradein ? 'checked' : ''} title="Trade-in মডিউল"></div></td>
                </tr>
            `;
        }).join('');
    },

    saveSaTenantModuleMatrix() {
        if (!this.canAccessPlatformControls()) {
            alert('সুপার এডমিন ছাড়া কারো জন্য টেন্যান্ট মডিউল ম্যাট্রিক্স সেভ করা যাবে না।');
            return;
        }

        const rows = document.querySelectorAll('.sa-tenant-perm-row');
        const permMap = DataManager.getAllTenantModulePermissions();

        rows.forEach(tr => {
            const tenantId = tr.getAttribute('data-tenant-id');
            if (tenantId) {
                permMap[tenantId] = {
                    telecom: tr.querySelector('.mod-check-telecom')?.checked ?? true,
                    stationery: tr.querySelector('.mod-check-stationery')?.checked ?? true,
                    grocery: tr.querySelector('.mod-check-grocery')?.checked ?? true,
                    electronics: tr.querySelector('.mod-check-electronics')?.checked ?? true,
                    flexiload: tr.querySelector('.mod-check-flexiload')?.checked ?? true,
                    repair: tr.querySelector('.mod-check-repair')?.checked ?? true,
                    tradein: tr.querySelector('.mod-check-tradein')?.checked ?? true
                };
            }
        });

        DataManager.saveAllTenantModulePermissions(permMap);
        this.applyTenantModulePermissions();
        alert('👑 স্বাগতম! সকল সাবস্ক্রাইভার দোকানের মাস্টার মডিউল পারমিশন সফলভাবে সেভ করা হয়েছে।');
    },

    applyTenantModulePermissions() {
        const currentTenantId = DataManager.getCurrentTenantId();
        const saasPermMap = DataManager.getAllTenantModulePermissions();
        const saasAssigned = saasPermMap[currentTenantId] || { telecom: true, stationery: true, grocery: true, flexiload: true, repair: true, tradein: true };

        const tenantPerms = DataManager.getTenantModulePermissions();
        const mods = tenantPerms.modules || {};

        const tabRecharge = document.querySelector('.sidebar-nav .nav-item[data-tab="recharge"]');
        const tabRepair = document.querySelector('.sidebar-nav .nav-item[data-tab="repair"]');
        const tabTradein = document.querySelector('.sidebar-nav .nav-item[data-tab="tradein"]');
        const tabSettings = document.querySelector('.sidebar-nav .nav-item[data-tab="settings"]');

        // STRICT HIERARCHY LOCK: System Admin SaaS Permission OVERRIDES Shop Local Permission
        if (tabRecharge) tabRecharge.style.display = (saasAssigned.flexiload !== false && mods.recharge !== false) ? '' : 'none';
        if (tabRepair) tabRepair.style.display = (saasAssigned.repair !== false && mods.repair !== false) ? '' : 'none';
        if (tabTradein) tabTradein.style.display = (saasAssigned.tradein !== false && mods.tradein !== false) ? '' : 'none';
        if (tabSettings) tabSettings.style.display = mods.settings !== false ? '' : 'none';
    },

    applyUserRolePermissions() {
        const currentUser = DataManager.getCurrentUser();
        const isSuperAdmin = DataManager.isSuperAdminActive();
        const roles = DataManager.getRoles();
        const role = roles.find(r => r.id === (currentUser ? currentUser.roleId : '')) || roles[1] || {};
        const roleId = role.id || 'role-salesman';

        const perms = role.permissions || {};
        const isAdmin = roleId === 'role-admin' || isSuperAdmin;
        const isManager = roleId === 'role-manager';

        // 1. POS Permissions
        const canSell = isAdmin || (perms.pos && perms.pos.sell !== false);
        const canDiscount = isAdmin || (perms.pos && perms.pos.discount !== false);
        const canVoidSale = isAdmin || (perms.pos && perms.pos.voidSale === true);

        const discountInput = document.getElementById('posDiscountInput');
        if (discountInput) discountInput.disabled = !canDiscount;

        // 2. Inventory Permissions
        const canViewBuyPrice = isAdmin || isManager || (perms.inventory && perms.inventory.viewBuyPrice === true);
        const canEditInventory = isAdmin || isManager || (perms.inventory && perms.inventory.edit !== false);
        const canDeleteInventory = isAdmin || (perms.inventory && perms.inventory.delete === true);

        // Mask/Unmask cost prices in tables & forms
        document.querySelectorAll('.inv-cost-price-val').forEach(el => {
            if (!canViewBuyPrice) {
                el.setAttribute('data-original-val', el.textContent);
                el.textContent = '••••';
                el.title = '🔒 পাইকারি দাম শুধুমাত্র অ্যাডমিন ও ম্যানেজার দেখতে পারবেন';
            }
        });

        // Toggle delete button in inventory
        document.querySelectorAll('.btn-inv-delete-prod').forEach(btn => {
            btn.style.display = canDeleteInventory ? '' : 'none';
        });

        // 3. Reports & Profit P&L Permissions
        const canViewProfit = isAdmin || (perms.reports && perms.reports.viewProfit === true);
        const profitCards = document.querySelectorAll('.report-profit-sensitive, #kpiTotalProfit, #saasMrrTotal, #reportTabBtn-overview');
        profitCards.forEach(el => {
            if (!canViewProfit) {
                el.style.opacity = '0.4';
                el.title = '🔒 নিট লাভ ও P&L বিবরণী শুধুমাত্র শপ অ্যাডমিন দেখতে পারবেন';
            } else {
                el.style.opacity = '1';
                el.title = '';
            }
        });

        // 4. Dues & Ledger Permissions
        const canDeleteDues = isAdmin || (perms.dues && perms.dues.delete === true);
        document.querySelectorAll('.btn-due-delete-account').forEach(btn => {
            btn.style.display = canDeleteDues ? '' : 'none';
        });

        // 5. Settings Permissions
        const canEditSettings = isAdmin || (perms.settings && perms.settings.edit === true);
        const settingsForms = ['settingsShopForm', 'settingsInvoiceForm', 'settingsAlertsForm'];
        settingsForms.forEach(formId => {
            const form = document.getElementById(formId);
            if (form) {
                const saveBtn = form.querySelector('button[type="submit"]');
                if (saveBtn) {
                    saveBtn.disabled = !canEditSettings;
                    saveBtn.title = canEditSettings ? '' : '🔒 সেটিংস পরিবর্তনের অনুমতি শুধুমাত্র শপ অ্যাডমিনের আছে';
                }
            }
        });

        // 6. Predefined Roles & Platform Settings (Super Admin Only)
        const customRoleModalBtn = document.querySelector('button[onclick="App.showAddCustomRoleModal()"]');
        if (customRoleModalBtn) {
            customRoleModalBtn.style.display = isSuperAdmin ? '' : 'none';
        }

        const saPlatformCard = document.getElementById('superAdminPlatformSettingsCard');
        if (saPlatformCard) {
            saPlatformCard.style.display = isSuperAdmin ? '' : 'none';
        }

        // Apply owner only settings access (like payment gateways)
        this.applyOwnerOnlySettingsAccess();
    },

    canAccessPlatformControls() {
        return DataManager.isSuperAdminActive();
    },

    canManageOwnerOnlySettings() {
        const currentUser = DataManager.getCurrentUser();
        const roles = DataManager.getRoles();
        const activeRole = roles.find(r => r.id === currentUser.roleId) || roles[0];

        // These settings are tenant/shop-owner specific. Super Admin manages the platform,
        // not each tenant's merchant payment account configuration.
        return activeRole.id === 'role-admin';
    },

    applyOwnerOnlySettingsAccess() {
        const card = document.getElementById('paymentMethodsMfsSettingsCard');
        const addBtn = document.getElementById('paymentMethodsAddBtn');
        const allowed = this.canManageOwnerOnlySettings();

        if (card) {
            card.style.display = allowed ? '' : 'none';
        }

        if (addBtn) {
            addBtn.disabled = !allowed;
            addBtn.style.display = allowed ? '' : 'none';
        }

        const form = document.getElementById('payMethodEditFormBox');
        if (form) {
            form.style.display = 'none';
        }
    },

    getSettingsCardStateStorageKey() {
        const currentUser = DataManager.getCurrentUser();
        const roles = DataManager.getRoles();
        const activeRole = roles.find(r => r.id === currentUser.roleId) || roles[0];
        const roleKey = activeRole && activeRole.id ? activeRole.id : 'guest';
        return `dokan_settings_cards_collapsed_${roleKey}`;
    },

    bindSettingsCardCollapseControls() {
        const cards = document.querySelectorAll('#view-settings .grid-card');
        const storageKey = this.getSettingsCardStateStorageKey();
        const savedState = (() => {
            try {
                return JSON.parse(localStorage.getItem(storageKey) || '{}');
            } catch (e) {
                return {};
            }
        })();

        cards.forEach((card, index) => {
            const key = card.id || `settings-card-${index}`;
            card.dataset.cardKey = key;

            const header = card.querySelector('.card-header');
            if (!header) return;

            let toggleBtn = header.querySelector('.settings-card-toggle');
            if (!toggleBtn) {
                toggleBtn = document.createElement('button');
                toggleBtn.type = 'button';
                toggleBtn.className = 'btn btn-outline btn-xs settings-card-toggle';
                toggleBtn.setAttribute('aria-label', 'Toggle settings card');
                toggleBtn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
                header.appendChild(toggleBtn);
            }

            toggleBtn.onclick = (event) => {
                event.preventDefault();
                event.stopPropagation();
                this.toggleSettingsCard(card);
            };

            if (card.dataset.cardToggleBound !== 'true') {
                header.onclick = (event) => {
                    if (event.target.closest('button, input, select, textarea, a, label, .btn, .form-control, .badge, .sa-console-tab-btn')) {
                        return;
                    }
                    this.toggleSettingsCard(card);
                };
                card.dataset.cardToggleBound = 'true';
            }

            const hasSavedState = Object.prototype.hasOwnProperty.call(savedState, key);
            // Default to expanded (false) so users can see all settings!
            const shouldCollapse = hasSavedState ? !!savedState[key] : false;
            this.applySettingsCardState(card, shouldCollapse);
        });
    },

    saveSettingsCardCollapseState() {
        const cards = document.querySelectorAll('#view-settings .grid-card');
        const storageKey = this.getSettingsCardStateStorageKey();
        const state = {};

        cards.forEach((card, index) => {
            const key = card.dataset.cardKey || card.id || `settings-card-${index}`;
            state[key] = card.classList.contains('collapsed');
        });

        localStorage.setItem(storageKey, JSON.stringify(state));
    },

    bindSuperAdminCardCollapseControls() {
        const cards = document.querySelectorAll('#view-superadmin .grid-card');
        const storageKey = 'dokan_superadmin_cards_collapsed_v1';
        const savedState = (() => {
            try {
                return JSON.parse(localStorage.getItem(storageKey) || '{}');
            } catch (e) {
                return {};
            }
        })();

        cards.forEach((card, index) => {
            const key = card.id || `superadmin-card-${index}`;
            card.dataset.cardKey = key;

            const header = card.querySelector('.card-header');
            if (!header) return;

            let toggleBtn = header.querySelector('.superadmin-card-toggle');
            if (!toggleBtn) {
                toggleBtn = document.createElement('button');
                toggleBtn.type = 'button';
                toggleBtn.className = 'btn btn-outline btn-xs settings-card-toggle superadmin-card-toggle';
                toggleBtn.setAttribute('aria-label', 'Toggle system card');
                toggleBtn.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
                header.appendChild(toggleBtn);
            }

            toggleBtn.onclick = (event) => {
                event.preventDefault();
                event.stopPropagation();
                this.toggleSuperAdminCard(card);
            };

            if (card.dataset.superAdminToggleBound !== 'true') {
                header.onclick = (event) => {
                    if (event.target.closest('button, input, select, textarea, a, label, .btn, .form-control, .badge, .sa-console-tab-btn')) {
                        return;
                    }
                    this.toggleSuperAdminCard(card);
                };
                card.dataset.superAdminToggleBound = 'true';
            }

            const hasSavedState = Object.prototype.hasOwnProperty.call(savedState, key);
            // Default to expanded (false) so console and tables are open!
            const shouldCollapse = hasSavedState ? !!savedState[key] : false;
            this.applySettingsCardState(card, shouldCollapse);
        });
    },

    saveSuperAdminCardCollapseState() {
        const cards = document.querySelectorAll('#view-superadmin .grid-card');
        const state = {};

        cards.forEach((card, index) => {
            const key = card.dataset.cardKey || card.id || `superadmin-card-${index}`;
            state[key] = card.classList.contains('collapsed');
        });

        localStorage.setItem('dokan_superadmin_cards_collapsed_v1', JSON.stringify(state));
    },

    toggleSuperAdminCard(card) {
        if (!card) return;
        const isCollapsed = card.classList.contains('collapsed') || card.dataset.collapsed === 'true';
        this.applySettingsCardState(card, !isCollapsed);
        this.saveSuperAdminCardCollapseState();
    },

    applySettingsCardState(card, collapsed) {
        if (!card) return;

        card.classList.toggle('collapsed', collapsed);
        card.dataset.collapsed = String(collapsed);

        const toggleBtn = card.querySelector('.settings-card-toggle');
        if (toggleBtn) {
            toggleBtn.title = collapsed ? 'Expand card (বড় করুন)' : 'Collapse card (সংকুচিত করুন)';
            toggleBtn.innerHTML = collapsed ? '<i class="fa-solid fa-chevron-down"></i>' : '<i class="fa-solid fa-chevron-up"></i>';
        }

        const contentNodes = Array.from(card.children).filter(node => !node.classList.contains('card-header'));
        contentNodes.forEach(node => {
            if (collapsed) {
                node.style.setProperty('display', 'none', 'important');
            } else {
                node.style.removeProperty('display');
                node.style.display = '';
                // If it's a tab pane inside saTenantShopConsoleCard, respect active tab
                if (node.classList.contains('sa-tab-pane')) {
                    const currentTab = App.saActiveConsoleTab || 'subscription';
                    const tabIdMap = {
                        subscription: 'saTabPanelSubscription',
                        permissions: 'saTabPanelPermissions',
                        settings: 'saTabPanelSettings',
                        staff: 'saTabPanelStaff'
                    };
                    node.style.display = (node.id === tabIdMap[currentTab]) ? 'block' : 'none';
                }
            }
        });
    },

    toggleSettingsCard(card) {
        if (!card) return;
        const isCollapsed = card.classList.contains('collapsed') || card.dataset.collapsed === 'true';
        this.applySettingsCardState(card, !isCollapsed);
        this.saveSettingsCardCollapseState();
    },

    expandAllSettingsCards() {
        document.querySelectorAll('#view-settings .grid-card, #view-superadmin .grid-card').forEach(card => {
            this.applySettingsCardState(card, false);
        });
        const storageKey = this.getSettingsCardStateStorageKey();
        localStorage.removeItem(storageKey);
        localStorage.removeItem('dokan_superadmin_cards_collapsed_v1');
        this.saveSettingsCardCollapseState();
        this.saveSuperAdminCardCollapseState();
    },

    collapseAllSettingsCards() {
        document.querySelectorAll('#view-settings .grid-card, #view-superadmin .grid-card').forEach(card => {
            this.applySettingsCardState(card, true);
        });
        this.saveSettingsCardCollapseState();
        this.saveSuperAdminCardCollapseState();
    },

    applyUserRolePermissions() {
        const currentUser = DataManager.getCurrentUser();
        const roles = DataManager.getRoles();
        const activeRole = roles.find(r => r.id === currentUser.roleId) || roles[0];
        const effectivePerms = DataManager.getEffectiveUserPermissions(currentUser);

        const isSuperAdmin = DataManager.isSuperAdminActive();
        const saNav = document.getElementById('superAdminSidebarNav');
        const platformUniversalCard = document.getElementById('platformUniversalSettingsCard');
        const platformTenantCard = document.getElementById('platformTenantManagementCard');
        const quickPosBtn = document.getElementById('quickPosBtn');

        const tenantTogglesCard = document.getElementById('tenantModuleTogglesCard');
        const shopProfileCard = document.getElementById('shopProfileCard');
        const shopInvoiceCard = document.getElementById('shopInvoiceOptionsCard');

        if (quickPosBtn) {
            quickPosBtn.style.display = isSuperAdmin ? 'none' : '';
        }

        if (platformUniversalCard) platformUniversalCard.style.display = isSuperAdmin ? '' : 'none';
        if (platformTenantCard) platformTenantCard.style.display = isSuperAdmin ? '' : 'none';
        if (tenantTogglesCard) tenantTogglesCard.style.display = isSuperAdmin ? 'none' : '';
        if (shopProfileCard) shopProfileCard.style.display = isSuperAdmin ? 'none' : '';
        if (shopInvoiceCard) shopInvoiceCard.style.display = isSuperAdmin ? 'none' : '';

        if (isSuperAdmin) {
            if (saNav) saNav.style.display = '';
            document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
                const tab = item.getAttribute('data-tab');
                // Platform super admin must keep access to Settings and the SaaS monitoring hub,
                // while shop-only tabs remain hidden from the platform layer.
                if (['settings', 'superadmin'].includes(tab)) {
                    item.style.display = '';
                } else {
                    item.style.display = 'none';
                }
            });
            return;
        } else {
            if (saNav) saNav.style.display = 'none';
        }

        const perms = effectivePerms || activeRole.permissions || {};

        // 1. Sidebar Nav Items Visibility according to Role and staff rules
        document.querySelectorAll('.sidebar-nav .nav-item').forEach(item => {
            const tab = item.getAttribute('data-tab');

            if (activeRole.id === 'role-admin') {
                item.style.display = '';
            } else if (activeRole.id === 'role-manager') {
                if (tab === 'settings' && perms.settings?.edit === false) item.style.display = 'none';
                else item.style.display = '';
            } else if (activeRole.id === 'role-salesman') {
                const isAllowed = ['pos', 'dues', 'recharge'].includes(tab) && (perms.pos?.sell !== false || perms.dues?.collect !== false || perms.recharge?.view !== false);
                item.style.display = isAllowed ? '' : 'none';
            } else if (activeRole.id === 'role-technician') {
                const isAllowed = ['repair', 'inventory'].includes(tab) && (perms.repair?.create !== false || perms.inventory?.view !== false);
                item.style.display = isAllowed ? '' : 'none';
            }
        });

        // 2. Hide Sensitive Financials / Buy Prices according to Matrix Checkboxes
        const canViewBuyPrice = isSuperAdmin || activeRole.id === 'role-admin' || (perms.inventory && perms.inventory.viewBuyPrice !== false);
        document.querySelectorAll('.buy-price-col').forEach(el => {
            el.style.display = canViewBuyPrice ? '' : 'none';
        });

        const canViewProfit = isSuperAdmin || activeRole.id === 'role-admin' || (perms.reports && perms.reports.viewProfit !== false);
        document.querySelectorAll('.profit-col, .sensitive-financial').forEach(el => {
            el.style.display = canViewProfit ? '' : 'none';
        });

        // 3. POS Discount Control
        const canDiscount = isSuperAdmin || activeRole.id === 'role-admin' || (perms.pos && perms.pos.discount !== false);
        const discountInput = document.getElementById('cartDiscountInput');
        if (discountInput) {
            discountInput.disabled = !canDiscount;
            if (!canDiscount) discountInput.value = 0;
        }

        this.applyOwnerOnlySettingsAccess();
    },

    /* Super Admin Portal Engine Methods */
    openSuperAdminModal() {
        const modal = document.getElementById('superAdminLoginModal');
        if (!modal) return;

        const passInput = document.getElementById('saPassword');
        if (passInput) passInput.value = '';

        const errEl = document.getElementById('saErrorMsg');
        if (errEl) errEl.style.display = 'none';

        modal.classList.add('active');
        if (passInput) passInput.focus();
    },

    closeSuperAdminModal() {
        const modal = document.getElementById('superAdminLoginModal');
        if (modal) modal.classList.remove('active');
    },

    appendSaPin(digit) {
        const passInput = document.getElementById('saPassword');
        if (passInput) {
            if (passInput.value.length < 10) {
                passInput.value += digit;
            }
            passInput.focus();
            passInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    },

    clearSaPin() {
        const passInput = document.getElementById('saPassword');
        if (passInput) {
            passInput.value = '';
            passInput.focus();
            passInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    },

    performSuperAdminLogin() {
        const userEl = document.getElementById('saUsername');
        const passEl = document.getElementById('saPassword');
        const errEl = document.getElementById('saErrorMsg');

        if (!userEl || !passEl) return;

        const username = userEl.value.trim().toLowerCase();
        const pin = passEl.value.trim();

        if ((username === 'superadmin' || username === 'admin') && (pin === '9999' || pin === '1234')) {
            const superAdminUser = DataManager.getUsers().find(u => u.roleId === 'role-superadmin') || DataManager.getUsers()[0];
            DataManager.setCurrentUser(superAdminUser.id);
            DataManager.setSuperAdminActive(true);
            localStorage.setItem('dokan_logged_in_v1', 'true');

            const overlay = document.getElementById('productionLoginOverlay');
            if (overlay) overlay.style.display = 'none';

            this.closeSuperAdminModal();
            this.updateTopBarUserBadge();
            this.applyUserRolePermissions();
            this.switchTab('settings');

            alert('👑 স্বাগতম! SaaS প্ল্যাটফর্ম সুপার এডমিন মাস্টার মোড সফলভাবে সক্রিয় হয়েছে। আপনি এখন সকল সাবস্ক্রিপশন, টেন্যান্ট একাউন্ট ও পারমিশন পূর্ণ নিয়ন্ত্রণ করতে পারবেন।');
        } else {
            if (errEl) {
                errEl.textContent = '❌ ভুল সুপার এডমিন ইউজারনেম বা মাস্টার PIN! সঠিক মাস্টার PIN (9999) দিন।';
                errEl.style.display = 'block';
            }
            passEl.value = '';
            passEl.focus();
        }
    },

    /* User Login & PIN Lock Screen Methods */
    openLoginModal() {
        const modal = document.getElementById('userLoginModal');
        if (!modal) return;

        const select = document.getElementById('loginUserSelect');
        const users = DataManager.getUsers();
        const roles = DataManager.getRoles();
        const currentUser = DataManager.getCurrentUser();

        if (select) {
            select.innerHTML = users.filter(u => u.active).map(u => {
                const r = roles.find(role => role.id === u.roleId);
                const roleLabel = r ? (r.labelBn || r.name) : u.roleId;
                const isSelected = u.id === currentUser.id;
                return `<option value="${u.id}" ${isSelected ? 'selected' : ''}>👤 ${u.name} (${roleLabel})</option>`;
            }).join('');
        }

        const pinInput = document.getElementById('loginUserPin');
        if (pinInput) pinInput.value = '';

        const errEl = document.getElementById('loginErrorMsg');
        if (errEl) errEl.style.display = 'none';

        modal.classList.add('active');
        if (pinInput) pinInput.focus();
    },

    closeLoginModal() {
        const modal = document.getElementById('userLoginModal');
        if (modal) modal.classList.remove('active');
    },

    appendLoginPin(digit) {
        const pinInput = document.getElementById('loginUserPin');
        if (pinInput) {
            if (pinInput.value.length < 6) {
                pinInput.value += digit;
            }
            pinInput.focus();
            pinInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    },

    clearLoginPin() {
        const pinInput = document.getElementById('loginUserPin');
        if (pinInput) {
            pinInput.value = '';
            pinInput.focus();
            pinInput.dispatchEvent(new Event('input', { bubbles: true }));
        }
    },

    performUserLogin() {
        const select = document.getElementById('loginUserSelect');
        const pinInput = document.getElementById('loginUserPin');
        const errEl = document.getElementById('loginErrorMsg');

        if (!select || !pinInput) return;

        const userId = select.value;
        const enteredPin = pinInput.value.trim();

        const users = DataManager.getUsers();
        const targetUser = users.find(u => u.id === userId);

        if (!targetUser) {
            if (errEl) {
                errEl.textContent = 'ইউজার অ্যাকাউন্ট পাওয়া যায়নি!';
                errEl.style.display = 'block';
            }
            return;
        }

        if (targetUser.pin !== enteredPin) {
            if (errEl) {
                errEl.textContent = '❌ ভুল PIN নম্বর! সঠিক ৪-ডিজিট PIN দিন।';
                errEl.style.display = 'block';
            }
            pinInput.value = '';
            pinInput.focus();
            return;
        }

        // Login successful! Reset any stale platform context and reapply tenant/shop RBAC rules.
        DataManager.setCurrentUser(targetUser.id);
        DataManager.setSuperAdminActive(false);
        this.updateTopBarUserBadge();
        this.applyUserRolePermissions();
        this.closeLoginModal();

        if (targetUser.roleId === 'role-technician') {
            this.switchTab('repair');
        } else {
            this.switchTab('pos');
        }

        alert(`✅ সফলভাবে ইউজার লগইন সম্পন্ন হয়েছে! স্বাগতম, ${targetUser.name}`);
    },

    renderTenantContextSelector() {
        const wrap = document.getElementById('tenantContextWrap');
        const selector = document.getElementById('tenantContextSelector');
        if (!wrap || !selector) return;

        const u = DataManager.getCurrentUser();
        const currentTenantId = DataManager.getCurrentTenantId();
        const userTenants = DataManager.getTenantsForUser(u);
        const isSuperAdmin = DataManager.isSuperAdminActive();

        if (isSuperAdmin || userTenants.length > 1) {
            wrap.style.display = 'flex';
        } else {
            wrap.style.display = 'none';
            return;
        }

        const options = isSuperAdmin 
            ? [{ id: 'default_shop', label: '👑 Platform Master' }].concat(userTenants.map(t => ({ id: t.id, label: t.shopName || t.id })))
            : userTenants.map(t => ({ id: t.id, label: `🏬 ${t.shopName}` }));

        selector.innerHTML = options.map(opt => `
            <option value="${opt.id}" ${opt.id === currentTenantId ? 'selected' : ''}>${opt.label}</option>
        `).join('');

        selector.onchange = () => {
            const nextTenantId = selector.value;
            DataManager.setCurrentTenant(nextTenantId);
            this.applySettings();
            this.updateTopBarUserBadge();
            if (!DataManager.isSuperAdminActive()) {
                this.switchTab('pos');
            }
        };
    },

    updateTopBarUserBadge() {
        const badge = document.getElementById('topBarUserBadge');
        if (!badge) return;

        const u = DataManager.getCurrentUser();
        const roles = DataManager.getRoles();
        const r = roles.find(role => role.id === u.roleId);
        const roleText = r ? (r.labelBn || r.name) : u.roleId;

        const tenantId = DataManager.getCurrentTenantId();
        const tenant = DataManager.getSaaSTenants().find(t => t.id === tenantId);
        const tenantLabel = tenant ? ` • ${tenant.shopName}` : '';

        badge.textContent = `${u.name} (${roleText})${tenantLabel}`;
        this.renderTenantContextSelector();
    },

    /* Mobile Camera Scanner Engine Methods */
    html5QrcodeScanner: null,
    cameraScanContext: 'pos',

    playBeepSound() {
        try {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.value = 1800;
            gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start();
            osc.stop(audioCtx.currentTime + 0.15);
        } catch(e){}
        if (navigator.vibrate) {
            try { navigator.vibrate(100); } catch(e){}
        }
    },

    openCameraScanner(targetContext = 'pos') {
        this.cameraScanContext = targetContext;
        const modal = document.getElementById('cameraScannerModal');
        if (modal) modal.classList.add('active');

        const statusEl = document.getElementById('cameraScannerStatus');
        if (statusEl) statusEl.textContent = '📷 ক্যামেরা সংযোগ স্থাপন করা হচ্ছে...';

        if (typeof Html5Qrcode === 'undefined') {
            if (statusEl) statusEl.innerHTML = '<span style="color:var(--accent-rose);">ক্যামেরা স্ক্যানার লাইব্রেরি লোড হয়নি! ইন্টারনেট চেক করুন।</span>';
            return;
        }

        setTimeout(() => {
            if (!this.html5QrcodeScanner) {
                this.html5QrcodeScanner = new Html5Qrcode("cameraScannerVideoBox");
            }

            const config = {
                fps: 15,
                qrbox: { width: 280, height: 180 },
                aspectRatio: 1.333333
            };

            this.html5QrcodeScanner.start(
                { facingMode: "environment" },
                config,
                (decodedText, decodedResult) => {
                    this.onBarcodeDetected(decodedText);
                },
                (errorMessage) => {
                    // Scanning...
                }
            ).then(() => {
                if (statusEl) statusEl.innerHTML = '<span style="color:var(--accent-emerald);">⚡ বারকোড বা QR কোডটি ক্যামেরার সামনে রাখুন...</span>';
            }).catch(err => {
                console.warn('Camera Access Error:', err);
                if (statusEl) statusEl.innerHTML = `<span style="color:var(--accent-rose);">ক্যামেরা পারমিশন পাওয়া যায়নি বা ক্যামেরা কানেক্ট করা সম্ভব হয়নি।</span>`;
            });
        }, 300);
    },

    onBarcodeDetected(code) {
        if (!code) return;
        this.playBeepSound();
        this.closeCameraScanner();

        if (this.cameraScanContext === 'pos') {
            const posSearch = document.getElementById('posSearchInput');
            if (posSearch) {
                posSearch.value = code;
                if (window.PosEngine) {
                    window.PosEngine.searchQuery = code.toLowerCase().trim();
                    window.PosEngine.renderCatalog();
                    
                    const products = DataManager.getProducts();
                    const exact = products.find(p => p.barcode === code || (p.imei && p.imei.includes(code)));
                    if (exact) {
                        window.PosEngine.addToCart(exact.id);
                    }
                }
            }
        } else if (this.cameraScanContext === 'newProd') {
            const prodBarcode = document.getElementById('newProdBarcode');
            if (prodBarcode) {
                prodBarcode.value = code;
                prodBarcode.focus();
            }
        }
    },

    closeCameraScanner() {
        const modal = document.getElementById('cameraScannerModal');
        if (modal) modal.classList.remove('active');

        if (this.html5QrcodeScanner) {
            this.html5QrcodeScanner.stop().then(() => {
                this.html5QrcodeScanner.clear();
                this.html5QrcodeScanner = null;
            }).catch(err => {
                this.html5QrcodeScanner = null;
            });
        }
    },

    bindBarcodeScannerWakeListeners() {
        // 1. Auto-Focus when Screen turns back on / Sleep Wakeup / Window Focus / Tab Visibility
        const reFocusHandler = () => {
            if (document.visibilityState === 'visible') {
                this.focusPosSearch();
            }
        };

        window.addEventListener('focus', reFocusHandler);
        window.addEventListener('pageshow', reFocusHandler);
        document.addEventListener('visibilitychange', reFocusHandler);

        // 2. Global Barcode Interceptor & Auto-Redirect
        document.addEventListener('keydown', (e) => {
            const settings = DataManager.getSettings();
            if (settings.autoScannerFocus === false) return;

            const activeElem = document.activeElement;
            const isInput = activeElem && (activeElem.tagName === 'INPUT' || activeElem.tagName === 'TEXTAREA' || activeElem.tagName === 'SELECT');

            // CRITICAL FIX: If user is actively focused in ANY input/textarea/select, NEVER interrupt typing!
            if (isInput) return;

            const isModalOpen = document.querySelector('.modal-overlay.active');
            if (isModalOpen) return;

            // Skip control keys, F-keys, Escape, Tab, etc.
            if (e.ctrlKey || e.altKey || e.metaKey || e.key.startsWith('F') || e.key === 'Tab' || e.key === 'Escape') {
                return;
            }

            // Only redirect if current view is POS
            const posPanel = document.getElementById('view-pos');
            if (!posPanel || !posPanel.classList.contains('active')) return;

            const posSearchInput = document.getElementById('posSearchInput');
            if (posSearchInput && activeElem !== posSearchInput) {
                try {
                    posSearchInput.focus();
                } catch(err){}
            }
        }, true);
    },

    focusPosSearch() {
        const settings = DataManager.getSettings();
        if (settings.autoScannerFocus === false) return;

        const posPanel = document.getElementById('view-pos');
        if (!posPanel || !posPanel.classList.contains('active')) return;

        const activeElem = document.activeElement;
        const isInput = activeElem && (activeElem.tagName === 'INPUT' || activeElem.tagName === 'TEXTAREA' || activeElem.tagName === 'SELECT');
        if (isInput && activeElem.id !== 'posSearchInput') return;

        const tryFocus = () => {
            const input = document.getElementById('posSearchInput');
            if (input && input.offsetParent !== null) {
                try {
                    input.focus();
                    input.select();
                } catch(e){}
                return true;
            }
            return false;
        };

        if (!tryFocus()) {
            setTimeout(tryFocus, 50);
            setTimeout(tryFocus, 150);
            setTimeout(tryFocus, 400);
        }
    },

    toggleAutoScannerFocus(enabled) {
        const settings = DataManager.getSettings();
        settings.autoScannerFocus = enabled;
        DataManager.saveSettings(settings);

        const onBtn = document.getElementById('focusLockOnBtn');
        const offBtn = document.getElementById('focusLockOffBtn');

        if (onBtn && offBtn) {
            if (enabled) {
                onBtn.classList.add('active');
                offBtn.classList.remove('active');
            } else {
                onBtn.classList.remove('active');
                offBtn.classList.add('active');
            }
        }
    },

    applySettings() {
        const settings = DataManager.getSettings();

        // 0. Auto Scanner Focus Lock Sync
        this.toggleAutoScannerFocus(settings.autoScannerFocus !== false);

        // 1. Theme
        this.setTheme(settings.theme || 'dark');

        // 2. Shop Profile in UI
        const sidebarShop = document.getElementById('sidebarShopName');
        const sidebarBranch = document.getElementById('sidebarShopBranch');
        const recHeaderName = document.querySelector('#printableReceiptContent .receipt-header h2');
        const recHeaderBranch = document.querySelector('#printableReceiptContent .receipt-header p:nth-child(2)');

        const currentTenantId = DataManager.getCurrentTenantId();
        const currentTenant = DataManager.getSaaSTenants().find(t => t.id === currentTenantId);
        const shopLabel = currentTenant ? currentTenant.shopName : settings.shopName;
        const shopSubtitle = currentTenant ? (currentTenant.domain || settings.shopBranch) : settings.shopBranch;

        if (sidebarShop) sidebarShop.textContent = shopLabel;
        if (sidebarBranch) sidebarBranch.textContent = shopSubtitle;
        if (recHeaderName) recHeaderName.textContent = shopLabel;
        if (recHeaderBranch) recHeaderBranch.textContent = shopSubtitle;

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

        this.renderTenantContextSelector();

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
        const isLight = themeName === 'light';
        const settings = DataManager.getSettings();
        settings.theme = isLight ? 'light' : 'dark';
        DataManager.saveSettings(settings);

        if (document.body) {
            document.body.classList.toggle('light-theme', isLight);
        }
        if (document.documentElement && document.documentElement.classList) {
            document.documentElement.classList.toggle('light-theme', isLight);
        }

        const iconHtml = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
        const toggleBtn = document.getElementById('themeToggleBtn');
        const hdrToggleBtn = document.getElementById('hdrThemeToggleBtn');
        if (toggleBtn) toggleBtn.innerHTML = iconHtml;
        if (hdrToggleBtn) hdrToggleBtn.innerHTML = iconHtml;

        // Highlight Settings buttons
        const darkBtn = document.getElementById('themeDarkBtn');
        const lightBtn = document.getElementById('themeLightBtn');
        if (darkBtn && lightBtn) {
            if (isLight) {
                lightBtn.classList.add('btn-primary', 'active');
                lightBtn.classList.remove('btn-outline');
                darkBtn.classList.remove('btn-primary', 'active');
                darkBtn.classList.add('btn-outline');
            } else {
                darkBtn.classList.add('btn-primary', 'active');
                darkBtn.classList.remove('btn-outline');
                lightBtn.classList.remove('btn-primary', 'active');
                lightBtn.classList.add('btn-outline');
            }
        }
    },

    setFontSizePreset(sizePercent) {
        const slider = document.getElementById('fontSizeSlider');
        if (slider) {
            slider.value = sizePercent;
        }
        this.setFontSize(sizePercent);
    },

    setFontSize(sizePercent) {
        const percent = parseInt(sizePercent) || 100;
        const scale = percent / 100;
        
        // Dynamically scale root documentElement and body
        document.documentElement.style.setProperty('--font-size-scale', scale);
        document.documentElement.style.fontSize = (15.5 * scale) + 'px';
        document.body.style.fontSize = (14.5 * scale) + 'px';
        
        const displayValue = document.getElementById('fontSizeDisplayValue');
        if (displayValue) {
            displayValue.textContent = percent + '%';
        }

        const slider = document.getElementById('fontSizeSlider');
        if (slider && parseInt(slider.value) !== percent) {
            slider.value = percent;
        }

        // Highlight matching preset button
        const presetBtns = document.querySelectorAll('.font-preset-btn');
        presetBtns.forEach(btn => {
            btn.classList.remove('active');
            btn.classList.remove('btn-primary');
            btn.classList.add('btn-outline');
        });

        const activeBtn = document.getElementById(`fontPresetBtn${percent}`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            activeBtn.classList.remove('btn-outline');
            activeBtn.classList.add('btn-primary');
        }

        // Save to localStorage
        const settings = DataManager.getSettings();
        settings.fontSizeScale = scale;
        settings.fontSizePercent = percent;
        DataManager.saveSettings(settings);
    },

    toggleCompactMode(isEnabled) {
        if (isEnabled) {
            document.body.classList.add('compact-ui');
        } else {
            document.body.classList.remove('compact-ui');
        }

        // Save to localStorage
        const settings = DataManager.getSettings();
        settings.compactMode = isEnabled;
        DataManager.saveSettings(settings);
    },

    initializeFontSizeControl() {
        const settings = DataManager.getSettings();
        const savedPercent = settings.fontSizePercent || (settings.fontSizeScale ? Math.round(settings.fontSizeScale * 100) : 100);
        const compactMode = settings.compactMode || false;
        
        // Apply saved font size scale
        this.setFontSize(savedPercent);
        
        // Initialize slider listeners
        const slider = document.getElementById('fontSizeSlider');
        if (slider) {
            slider.value = savedPercent;
            slider.addEventListener('input', (e) => {
                this.setFontSize(e.target.value);
            });
            slider.addEventListener('change', (e) => {
                this.setFontSize(e.target.value);
            });
        }

        // Apply compact mode
        if (compactMode) {
            document.body.classList.add('compact-ui');
            const compactCheckbox = document.getElementById('compactModeToggle');
            if (compactCheckbox) compactCheckbox.checked = true;
        }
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
            const canOwnerChangeRates = this.canManageOwnerOnlySettings();
            const cfgLowStock = document.getElementById('cfgLowStockLimit');
            const cfgFlexi = document.getElementById('cfgFlexiRate');
            const cfgMfs = document.getElementById('cfgMfsRate');
            if (cfgLowStock) cfgLowStock.disabled = !canOwnerChangeRates;
            if (cfgFlexi) cfgFlexi.disabled = !canOwnerChangeRates;
            if (cfgMfs) cfgMfs.disabled = !canOwnerChangeRates;

            alertForm.addEventListener('submit', (e) => {
                e.preventDefault();
                if (!this.canManageOwnerOnlySettings()) {
                    alert('শুধু দোকান মালিক বা সুপার এডমিনই MFS/কমিশন ও সেটিংস পরিবর্তন করতে পারবেন।');
                    return;
                }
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

        if (tabId === 'pos') this.focusPosSearch();
        if (tabId === 'dashboard') this.refreshDashboard();
        if (tabId === 'inventory') window.InventoryManager?.renderInventoryTable();
        if (tabId === 'recharge') window.LedgerManager?.renderRechargeTable();
        if (tabId === 'dues') window.LedgerManager?.renderDuesTable();
        if (tabId === 'repair') window.RepairManager?.renderRepairTable();
        if (tabId === 'tradein') window.TradeInManager?.renderTradeInTable();
        if (tabId === 'stickers') window.InventoryManager?.openStickerHubTab();
        if (tabId === 'superadmin') {
            this.refreshSystemStatusMonitor();
            this.renderSuperAdminTenantSelector();
        }
        if (tabId === 'settings') {
            this.renderBusinessModulePresets();
            this.renderTenantModuleToggles();
            this.renderSuperAdminTenantSelector();
            this.renderSaaSTenantsSettingsTable();
            this.renderCategorySettingsTable();
            this.initCategoryDynamicPropsSettings();
            this.renderPaymentMethodsSettingsTable();
            this.renderUsersSettingsTable();
            this.renderPermissionMatrixTable();

            if (DataManager.isSuperAdminActive()) {
                const saasControlCard = document.getElementById('platformTenantManagementCard');
                if (saasControlCard) {
                    this.applySettingsCardState(saasControlCard, false);
                }
            }
        }

        document.querySelector('.sidebar')?.classList.remove('active');
    },

    initCategoryDynamicPropsSettings() {
        const select = document.getElementById('dynPropSettingsCatSelect');
        if (!select) return;

        const categories = DataManager.getCategories();
        select.innerHTML = categories.map(c => `<option value="${c.name}">📂 ${c.titleBn || c.name} (${c.name})</option>`).join('');

        this.renderCategoryDynamicPropsSettingsTable();
    },

    renderCategoryDynamicPropsSettingsTable() {
        const select = document.getElementById('dynPropSettingsCatSelect');
        const tbody = document.getElementById('dynPropsSettingsTbody');
        if (!select || !tbody) return;

        const cat = select.value;
        const allFields = DataManager.getCategoryDynamicFields();
        const catFields = allFields[cat] || [
            { id: 'brand', label: 'ব্র্যান্ড (Brand)', type: 'text', placeholder: 'যেমন: Brand Name' },
            { id: 'variant', label: 'রং / ভ্যারিয়েন্ট (Variant)', type: 'text', placeholder: 'যেমন: Red, Blue' }
        ];

        tbody.innerHTML = catFields.map((f, index) => `
            <tr class="dyn-prop-setting-row">
                <td>
                    <input type="text" class="form-control form-control-sm prop-field-id" value="${f.id}" placeholder="field_key">
                </td>
                <td>
                    <input type="text" class="form-control form-control-sm prop-field-label" value="${f.label}" placeholder="ফিল্ডের নাম">
                </td>
                <td>
                    <select class="form-control form-control-sm prop-field-type">
                        <option value="text" ${f.type === 'text' ? 'selected' : ''}>Text (লেখা)</option>
                        <option value="number" ${f.type === 'number' ? 'selected' : ''}>Number (সংখ্যা)</option>
                        <option value="date" ${f.type === 'date' ? 'selected' : ''}>Date (তারিখ)</option>
                    </select>
                </td>
                <td>
                    <input type="text" class="form-control form-control-sm prop-field-placeholder" value="${f.placeholder || ''}" placeholder="যেমন: 20W Fast Charge">
                </td>
                <td style="text-align:right;">
                    <button type="button" class="btn btn-outline btn-xs btn-text-danger" onclick="this.closest('tr').remove()"><i class="fa-solid fa-trash"></i></button>
                </td>
            </tr>
        `).join('');
    },

    addDynamicPropFieldRow() {
        const tbody = document.getElementById('dynPropsSettingsTbody');
        if (!tbody) return;

        const tr = document.createElement('tr');
        tr.className = 'dyn-prop-setting-row';
        tr.innerHTML = `
            <td>
                <input type="text" class="form-control form-control-sm prop-field-id" value="field_${Date.now().toString().slice(-4)}" placeholder="field_key">
            </td>
            <td>
                <input type="text" class="form-control form-control-sm prop-field-label" value="নতুন ফিল্ড" placeholder="ফিল্ডের নাম">
            </td>
            <td>
                <select class="form-control form-control-sm prop-field-type">
                    <option value="text" selected>Text (লেখা)</option>
                    <option value="number">Number (সংখ্যা)</option>
                    <option value="date">Date (তারিখ)</option>
                </select>
            </td>
            <td>
                <input type="text" class="form-control form-control-sm prop-field-placeholder" value="" placeholder="যেমন: 20W Fast Charge">
            </td>
            <td style="text-align:right;">
                <button type="button" class="btn btn-outline btn-xs btn-text-danger" onclick="this.closest('tr').remove()"><i class="fa-solid fa-trash"></i></button>
            </td>
        `;
        tbody.appendChild(tr);
    },

    saveCategoryDynamicPropsFromSettings() {
        const select = document.getElementById('dynPropSettingsCatSelect');
        if (!select) return;

        const cat = select.value;
        const rows = document.querySelectorAll('.dyn-prop-setting-row');
        const fields = [];

        rows.forEach(tr => {
            const idInput = tr.querySelector('.prop-field-id');
            const labelInput = tr.querySelector('.prop-field-label');
            const typeSelect = tr.querySelector('.prop-field-type');
            const phInput = tr.querySelector('.prop-field-placeholder');

            if (idInput && labelInput && idInput.value.trim() && labelInput.value.trim()) {
                fields.push({
                    id: idInput.value.trim().toLowerCase().replace(/\s+/g, '_'),
                    label: labelInput.value.trim(),
                    type: typeSelect ? typeSelect.value : 'text',
                    placeholder: phInput ? phInput.value.trim() : ''
                });
            }
        });

        const allFields = DataManager.getCategoryDynamicFields();
        allFields[cat] = fields;
        DataManager.saveCategoryDynamicFields(allFields);

        alert(`✅ ${cat} ক্যাটাগরির ডাইনামিক প্রপার্টি ফিল্ডস সফলভাবে সেভ করা হয়েছে! প্রোডাক্ট যোগ করার সময় এই নতুন কাস্টম ফিল্ডগুলো শো করবে।`);
    },

    /* ====================================================================
       SUPERADMIN TENANT SHOP & SUBSCRIPTION CONSOLE CONTROLLER METHODS
       ==================================================================== */
    saSelectedTenantId: 'tenant-demo-001',
    saActiveConsoleTab: 'subscription',

    renderSuperAdminTenantSelector() {
        const dropdown = document.getElementById('saSelectedTenantDropdown');
        const tenants = DataManager.getSaaSTenants();
        if (!dropdown || !tenants || tenants.length === 0) return;

        if (!tenants.some(t => t.id === this.saSelectedTenantId)) {
            this.saSelectedTenantId = tenants[0].id;
        }

        dropdown.innerHTML = tenants.map(t => {
            const planBadge = t.planId === 'plan-enterprise' ? '👑' : (t.planId === 'plan-pro' ? '🥈' : '🥉');
            const statusIcon = t.status === 'active' ? '🟢' : '🔴';
            const isSelected = t.id === this.saSelectedTenantId ? 'selected' : '';
            return `<option value="${t.id}" ${isSelected}>${statusIcon} ${planBadge} ${t.shopName} (${t.ownerName})</option>`;
        }).join('');

        this.renderSelectedTenantManagementConsole();
    },

    onSuperAdminTenantSelected(tenantId) {
        this.saSelectedTenantId = tenantId;
        this.renderSelectedTenantManagementConsole();
    },

    selectSuperAdminTenant(tenantId) {
        this.saSelectedTenantId = tenantId;
        
        // Switch to the Super Admin control hub tab
        this.switchTab('superadmin');

        const dropdown = document.getElementById('saSelectedTenantDropdown');
        if (dropdown) dropdown.value = tenantId;
        
        const saCard = document.getElementById('saTenantShopConsoleCard');
        if (saCard) {
            this.applySettingsCardState(saCard, false);
            setTimeout(() => {
                saCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
        this.renderSelectedTenantManagementConsole();
    },

    switchSaConsoleTab(tabKey) {
        this.saActiveConsoleTab = tabKey;
        const tabKeys = ['subscription', 'permissions', 'settings', 'staff'];
        
        tabKeys.forEach(key => {
            const btn = document.getElementById(`tabBtnSa${key.charAt(0).toUpperCase() + key.slice(1)}`);
            const pane = document.getElementById(`saTabPanel${key.charAt(0).toUpperCase() + key.slice(1)}`);
            if (btn) {
                if (key === tabKey) {
                    btn.className = 'btn btn-sm sa-console-tab-btn active';
                } else {
                    btn.className = 'btn btn-sm sa-console-tab-btn btn-outline';
                }
            }
            if (pane) {
                pane.style.display = key === tabKey ? 'block' : 'none';
            }
        });

        if (tabKey === 'staff') {
            this.renderSelectedTenantStaff();
        }
    },

    renderSelectedTenantManagementConsole() {
        const tenants = DataManager.getSaaSTenants();
        const t = tenants.find(item => item.id === this.saSelectedTenantId) || tenants[0];
        if (!t) return;
        this.saSelectedTenantId = t.id;

        const plans = DataManager.getSaaSPlans();
        const plan = plans.find(p => p.id === t.planId) || plans[2] || { titleBn: '👑 এন্টারপ্রাইজ প্যাকেজ', priceMonthly: 3999 };

        // 1. Render Banner
        const banner = document.getElementById('saSelectedTenantBanner');
        if (banner) {
            const isExpired = new Date(t.expiryDate) < new Date();
            const daysLeft = Math.ceil((new Date(t.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
            const statusBadge = t.status === 'active' 
                ? (isExpired ? '<span class="badge badge-rose">⚠️ Expired (মেয়াদোত্তীর্ণ)</span>' : '<span class="badge badge-success">🟢 Active (সক্রিয়)</span>')
                : '<span class="badge badge-warning">🔴 Suspended (স্থগিত)</span>';

            const planBadgeClass = t.planId === 'plan-enterprise' ? 'badge-primary' : (t.planId === 'plan-pro' ? 'badge-info' : 'badge-telecom');

            banner.innerHTML = `
                <div style="display:flex; align-items:center; gap:0.85rem; flex-wrap:wrap;">
                    <div style="width:46px; height:46px; border-radius:10px; background:var(--gradient-card); border:1px solid var(--accent-cyan); display:flex; align-items:center; justify-content:center; font-size:1.5rem; color:var(--accent-cyan);">
                        <i class="fa-solid fa-shop"></i>
                    </div>
                    <div>
                        <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                            <h4 style="margin:0; font-size:1.15rem; font-weight:800; color:var(--text-main);">${t.shopName}</h4>
                            <span class="badge ${planBadgeClass}">${plan.titleBn || t.planName}</span>
                            ${statusBadge}
                        </div>
                        <div style="margin-top:3px; font-size:0.82rem; color:var(--text-secondary); display:flex; gap:0.75rem; flex-wrap:wrap;">
                            <span><i class="fa-solid fa-user color-cyan"></i> স্বত্বাধিকারী: <strong>${t.ownerName}</strong> (${t.phone})</span>
                            <span><i class="fa-solid fa-globe color-cyan"></i> ডোমেইন/ID: <code>${t.domain || t.id}</code></span>
                            <span><i class="fa-solid fa-calendar color-warning"></i> মেয়াদ: <strong>${t.expiryDate}</strong> (${daysLeft > 0 ? `${daysLeft} দিন বাকি` : 'মেয়াদ শেষ'})</span>
                            <span><i class="fa-solid fa-tag color-emerald"></i> নিট ফি: <strong>৳${t.netFee || t.monthlyFee || 1500}/মাস</strong></span>
                        </div>
                    </div>
                </div>

                <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" onclick="App.quickSwitchToSelectedShop('${t.id}')" title="এই দোকানে সরাসরি লগইন করে POS ও সেলস দেখুন" style="box-shadow: 0 0 12px rgba(6, 182, 212, 0.4);">
                        <i class="fa-solid fa-arrow-right-to-bracket"></i> এই দোকানে প্রবেশ করুন (Switch to POS)
                    </button>
                    <button type="button" class="btn btn-outline btn-sm" onclick="App.toggleTenantStatus('${t.id}')" title="${t.status === 'active' ? 'শপ সাময়িক স্থগিত করুন' : 'শপ পুনরায় সক্রিয় করুন'}">
                        <i class="fa-solid ${t.status === 'active' ? 'fa-ban color-warning' : 'fa-check color-success'}"></i> ${t.status === 'active' ? 'স্থগিত' : 'সক্রিয়'}
                    </button>
                </div>
            `;
        }

        // 2. Populate Tab 1: Subscription & Billing
        const subPlanSelect = document.getElementById('saSubPlanSelect');
        const subBillingCycle = document.getElementById('saSubBillingCycle');
        const subPaymentStatus = document.getElementById('saSubPaymentStatus');
        const subMonthlyFee = document.getElementById('saSubMonthlyFee');
        const subDiscount = document.getElementById('saSubDiscount');
        const subNetFee = document.getElementById('saSubNetFee');
        const subExpiryDate = document.getElementById('saSubExpiryDate');

        if (subPlanSelect) subPlanSelect.value = t.planId || 'plan-enterprise';
        if (subBillingCycle) subBillingCycle.value = t.billingCycle || 'monthly';
        if (subPaymentStatus) subPaymentStatus.value = t.paymentStatus || 'paid';
        if (subMonthlyFee) subMonthlyFee.value = t.monthlyFee || (plan ? plan.priceMonthly : 3999);
        if (subDiscount) subDiscount.value = t.discountAmount || 0;
        if (subNetFee) subNetFee.value = t.netFee || (parseFloat(subMonthlyFee?.value || 3999) - parseFloat(subDiscount?.value || 0));
        if (subExpiryDate) subExpiryDate.value = t.expiryDate || '';

        const subSubdomain = document.getElementById('saSubSubdomainInput');
        const subCustomDomain = document.getElementById('saSubCustomDomainInput');
        if (subSubdomain) subSubdomain.value = t.subdomain || (t.domain ? t.domain.split('.')[0] : t.id.toLowerCase());
        if (subCustomDomain) subCustomDomain.value = t.customDomain || '';

        // 3. Populate Tab 2: Module Permissions Checkboxes
        const modulesContainer = document.getElementById('saSelectedTenantModulesContainer');
        if (modulesContainer) {
            const allModules = DataManager.getAvailableTenantModules();
            const assigned = Array.isArray(t.assignedModules) ? t.assignedModules : ['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'rbac', 'settings'];

            modulesContainer.innerHTML = allModules.map(mod => {
                const isChecked = assigned.includes(mod.key) ? 'checked' : '';
                return `
                    <div class="sa-module-card" style="padding:0.75rem 0.85rem; border-radius:var(--radius-sm); background:var(--bg-main); border:1px solid var(--border-color); display:flex; align-items:center; justify-content:space-between; transition:all 0.2s ease;">
                        <div style="display:flex; align-items:center; gap:0.6rem;">
                            <div style="width:30px; height:30px; border-radius:6px; background:rgba(6, 182, 212, 0.12); display:flex; align-items:center; justify-content:center; color:var(--accent-cyan); font-size:0.95rem;">
                                <i class="fa-solid ${mod.icon}"></i>
                            </div>
                            <div>
                                <strong style="font-size:0.85rem; display:block; color:var(--text-main);">${mod.labelBn || mod.label}</strong>
                                <small style="font-size:0.72rem; color:var(--text-secondary); font-family:monospace;">${mod.key}</small>
                            </div>
                        </div>
                        <input type="checkbox" class="sa-selected-module-checkbox form-check-input" value="${mod.key}" ${isChecked} style="width:1.25rem; height:1.25rem; accent-color:var(--accent-cyan); cursor:pointer;">
                    </div>
                `;
            }).join('');
        }

        // 4. Populate Tab 3: Shop Profile & Settings
        const settings = DataManager.getTenantSettings(t.id);
        const nameInp = document.getElementById('saShopNameInput');
        const branchInp = document.getElementById('saShopBranchInput');
        const hotInp = document.getElementById('saShopHotlineInput');
        const footerInp = document.getElementById('saShopReceiptFooterInput');
        const paperInp = document.getElementById('saShopPaperSizeInput');
        const vatInp = document.getElementById('saShopVatRateInput');
        const mfsInp = document.getElementById('saShopMfsRateInput');
        const flexiInp = document.getElementById('saShopFlexiRateInput');
        const warInp = document.getElementById('saShopWarrantyInput');

        if (nameInp) nameInp.value = settings.shopName || t.shopName || '';
        if (branchInp) branchInp.value = settings.shopBranch || '';
        if (hotInp) hotInp.value = settings.hotline || t.phone || '';
        if (footerInp) footerInp.value = settings.receiptFooter || '*** ধন্যবাদ আবার আসবেন ***';
        if (paperInp) paperInp.value = settings.receiptPaperSize || '80mm';
        if (vatInp) vatInp.value = settings.vatRate !== undefined ? settings.vatRate : 0;
        if (mfsInp) mfsInp.value = settings.mfsRate !== undefined ? settings.mfsRate : 0.4;
        if (flexiInp) flexiInp.value = settings.flexiRate !== undefined ? settings.flexiRate : 2.7;
        if (warInp) warInp.value = settings.defaultWarranty || '৭ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য';

        // 5. Populate Tab 4: Staff & Users
        this.renderSelectedTenantStaff();
    },

    onSaPlanChange(planId) {
        const plans = DataManager.getSaaSPlans();
        const p = plans.find(plan => plan.id === planId);
        if (p) {
            const feeInp = document.getElementById('saSubMonthlyFee');
            if (feeInp) feeInp.value = p.priceMonthly;
            this.calcSaNetFee();
        }
    },

    calcSaNetFee() {
        const fee = parseFloat(document.getElementById('saSubMonthlyFee')?.value) || 0;
        const discount = parseFloat(document.getElementById('saSubDiscount')?.value) || 0;
        const netInp = document.getElementById('saSubNetFee');
        if (netInp) {
            netInp.value = Math.max(0, fee - discount);
        }
    },

    quickExtendSelectedTenant(months) {
        const expiryInp = document.getElementById('saSubExpiryDate');
        if (!expiryInp) return;
        const current = expiryInp.value ? new Date(expiryInp.value) : new Date();
        const baseDate = isNaN(current.getTime()) ? new Date() : (current < new Date() ? new Date() : current);
        baseDate.setMonth(baseDate.getMonth() + parseInt(months));
        expiryInp.value = baseDate.toISOString().split('T')[0];
        alert(`📅 মেয়াদের তারিখ বাড়িয়ে ${expiryInp.value} করা হয়েছে। সাবস্ক্রিপশন সেভ করতে বাটনে ক্লিক করুন।`);
    },

    saveSelectedTenantSubscription() {
        if (!this.canAccessPlatformControls()) {
            alert('শুধুমাত্র Super Admin সাবস্ক্রিপশন পরিবর্তন করতে পারবেন।');
            return;
        }

        const tenants = DataManager.getSaaSTenants();
        const t = tenants.find(item => item.id === this.saSelectedTenantId);
        if (!t) return;

        const plans = DataManager.getSaaSPlans();
        const planId = document.getElementById('saSubPlanSelect')?.value || 'plan-enterprise';
        const selPlan = plans.find(p => p.id === planId);

        const subDomainVal = (document.getElementById('saSubSubdomainInput')?.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
        const customDomainVal = (document.getElementById('saSubCustomDomainInput')?.value || '').trim();

        t.planId = planId;
        t.plan = selPlan ? selPlan.name : 'Enterprise';
        t.planName = selPlan ? selPlan.titleBn : '👑 এন্টারপ্রাইজ প্যাকেজ';
        t.billingCycle = document.getElementById('saSubBillingCycle')?.value || 'monthly';
        t.paymentStatus = document.getElementById('saSubPaymentStatus')?.value || 'paid';
        t.monthlyFee = parseFloat(document.getElementById('saSubMonthlyFee')?.value) || 3999;
        t.discountAmount = parseFloat(document.getElementById('saSubDiscount')?.value) || 0;
        t.netFee = Math.max(0, t.monthlyFee - t.discountAmount);
        t.expiryDate = document.getElementById('saSubExpiryDate')?.value || t.expiryDate;
        
        if (subDomainVal) {
            t.subdomain = subDomainVal;
            t.domain = `${subDomainVal}.dokanmanager.com`;
        }
        if (customDomainVal) {
            t.customDomain = customDomainVal;
        }

        DataManager.saveSaaSTenants(tenants);
        this.renderSuperAdminTenantSelector();
        this.renderSaaSTenantsSettingsTable();
        this.renderSelectedTenantManagementConsole();
        alert(`✅ '${t.shopName}' দোকানের সাবস্ক্রিপশন ও ডোমেন সফলভাবে আপডেট করা হয়েছে!`);
    },

    applyModulePreset(presetType) {
        const checkboxes = document.querySelectorAll('.sa-selected-module-checkbox');
        let allowed = [];
        if (presetType === 'telecom') {
            allowed = ['pos', 'inventory', 'recharge', 'dues', 'tradein', 'stickers', 'reports', 'settings'];
        } else if (presetType === 'repair') {
            allowed = ['pos', 'inventory', 'repair', 'dues', 'tradein', 'stickers', 'reports', 'settings'];
        } else if (presetType === 'all') {
            allowed = ['pos', 'inventory', 'electronics', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'rbac', 'settings'];
        }

        checkboxes.forEach(cb => {
            cb.checked = allowed.includes(cb.value);
        });
    },

    saveSelectedTenantPermissions() {
        if (!this.canAccessPlatformControls()) {
            alert('শুধুমাত্র Super Admin মডিউল পারমিশন পরিবর্তন করতে পারবেন।');
            return;
        }

        const tenants = DataManager.getSaaSTenants();
        const t = tenants.find(item => item.id === this.saSelectedTenantId);
        if (!t) return;

        const checkedModules = Array.from(document.querySelectorAll('.sa-selected-module-checkbox:checked')).map(cb => cb.value);
        t.assignedModules = checkedModules;
        DataManager.saveSaaSTenants(tenants);

        // Update SaaS Master Matrix and DB
        const saasPermMap = DataManager.getAllTenantModulePermissions();
        saasPermMap[t.id] = {
            telecom: checkedModules.includes('pos') || checkedModules.includes('inventory'),
            stationery: checkedModules.includes('pos') || checkedModules.includes('inventory'),
            grocery: checkedModules.includes('pos') || checkedModules.includes('inventory'),
            electronics: checkedModules.includes('electronics'),
            flexiload: checkedModules.includes('recharge'),
            repair: checkedModules.includes('repair'),
            tradein: checkedModules.includes('tradein')
        };
        DataManager.saveAllTenantModulePermissions(saasPermMap);

        this.renderSaaSTenantsSettingsTable();
        this.renderSaTenantModuleMatrix();
        alert(`✅ '${t.shopName}' দোকানের জন্য ${checkedModules.length}টি মডিউল পারমিশন সফলভাবে সেভ ও কার্যকর করা হয়েছে!`);
    },

    saveSelectedTenantProfile() {
        if (!this.canAccessPlatformControls()) {
            alert('শুধুমাত্র Super Admin শপ প্রোফাইল আপডেট করতে পারবেন।');
            return;
        }

        const tenants = DataManager.getSaaSTenants();
        const t = tenants.find(item => item.id === this.saSelectedTenantId);
        if (!t) return;

        const shopName = document.getElementById('saShopNameInput')?.value.trim() || t.shopName;
        const shopBranch = document.getElementById('saShopBranchInput')?.value.trim() || '';
        const hotline = document.getElementById('saShopHotlineInput')?.value.trim() || '';
        const receiptFooter = document.getElementById('saShopReceiptFooterInput')?.value.trim() || '*** ধন্যবাদ আবার আসবেন ***';
        const receiptPaperSize = document.getElementById('saShopPaperSizeInput')?.value || '80mm';
        const vatRate = parseFloat(document.getElementById('saShopVatRateInput')?.value) || 0;
        const mfsRate = parseFloat(document.getElementById('saShopMfsRateInput')?.value) || 0.4;
        const flexiRate = parseFloat(document.getElementById('saShopFlexiRateInput')?.value) || 2.7;
        const defaultWarranty = document.getElementById('saShopWarrantyInput')?.value.trim() || '৭ দিনের রিপ্লেসমেন্ট ওয়ারেন্টি প্রযোজ্য';

        const updatedSettings = {
            shopName,
            shopBranch,
            hotline,
            receiptFooter,
            receiptPaperSize,
            vatRate,
            mfsRate,
            flexiRate,
            defaultWarranty
        };

        DataManager.saveTenantSettings(t.id, updatedSettings);

        // Also update shop name in tenant list if modified
        t.shopName = shopName;
        if (hotline) t.phone = hotline;
        DataManager.saveSaaSTenants(tenants);

        this.renderSuperAdminTenantSelector();
        this.renderSaaSTenantsSettingsTable();
        alert(`✅ '${shopName}' শপের প্রোফাইল সেটিংস ও প্রিন্ট কনফিগারেশন সফলভাবে সেভ হয়েছে!`);
    },

    renderSelectedTenantStaff() {
        const tbody = document.getElementById('saSelectedTenantStaffTbody');
        if (!tbody) return;

        const users = DataManager.getUsers();
        const tenantUsers = users.filter(u => (u.tenantId === this.saSelectedTenantId) || (!u.tenantId && this.saSelectedTenantId === 'tenant-demo-001'));
        const roles = DataManager.getRoles();

        if (tenantUsers.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-secondary); padding:1rem;">এই দোকানের জন্য এখনো কোনো আলাদা স্টাফ তৈরি করা হয়নি।</td></tr>`;
            return;
        }

        tbody.innerHTML = tenantUsers.map(u => {
            const role = roles.find(r => r.id === u.roleId);
            return `
                <tr>
                    <td><strong>${u.name}</strong><br><small style="color:var(--accent-cyan);">${u.username}</small></td>
                    <td>${u.phone || '01700000000'}</td>
                    <td><span class="badge badge-info">${role ? role.nameBn : u.roleId}</span></td>
                    <td><span class="badge ${u.status === 'active' ? 'badge-success' : 'badge-warning'}">${u.status === 'active' ? 'Active' : 'Inactive'}</span></td>
                    <td style="text-align:right;">
                        <button class="btn btn-outline btn-xs" onclick="App.openResetUserPinModal('${u.id}')" title="PIN রিসেট"><i class="fa-solid fa-key"></i> PIN</button>
                    </td>
                </tr>
            `;
        }).join('');
    },

    openAddUserModalForTenant() {
        this.showAddUserForm(this.saSelectedTenantId);
    },

    quickSwitchToSelectedShop(tenantId) {
        const tenants = DataManager.getSaaSTenants();
        const shop = tenants.find(t => t.id === tenantId);
        if (!shop) return;

        DataManager.setCurrentTenant(tenantId);

        // Update top-bar badge & sidebar info
        const topBarBadge = document.getElementById('topBarUserBadge');
        if (topBarBadge) {
            topBarBadge.textContent = `${shop.shopName} (SaaS Mode)`;
        }
        const sideShopName = document.getElementById('sidebarShopName');
        const sideShopBranch = document.getElementById('sidebarShopBranch');
        const settings = DataManager.getTenantSettings(tenantId);

        if (sideShopName) sideShopName.textContent = settings.shopName || shop.shopName;
        if (sideShopBranch) sideShopBranch.textContent = settings.shopBranch || shop.domain || '';

        // Apply module permissions to sidebar navigation
        const assigned = Array.isArray(shop.assignedModules) ? shop.assignedModules : ['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'rbac', 'settings'];
        const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
        navItems.forEach(item => {
            const tab = item.getAttribute('data-tab');
            if (tab && tab !== 'superadmin' && tab !== 'settings' && tab !== 'dashboard') {
                item.style.display = assigned.includes(tab) ? '' : 'none';
            }
        });

        // Switch to Dashboard
        this.switchTab('dashboard');
        alert(`🚀 '${shop.shopName}' শপে সফলভাবে প্রবেশ করা হয়েছে!\nএখন এই দোকানের ইনভেন্টরি, কাস্টম মডিউল ও POS কার্যকর।`);
    },

    /* SaaS System Admin Subscription Management Methods */
    renderSaaSTenantsSettingsTable() {
        const tbody = document.getElementById('saasTenantsSettingsTbody');
        if (!tbody) return;

        const tenants = DataManager.getSaaSTenants();
        const plans = DataManager.getSaaSPlans();

        let totalMRR = 0;
        let activeCount = 0;
        let pendingCount = 0;

        tenants.forEach(t => {
            if (t.status === 'active') activeCount++;
            if (t.paymentStatus === 'pending' || t.status === 'expired') pendingCount++;
            const p = plans.find(plan => plan.id === t.planId);
            if (t.status === 'active' && p) totalMRR += (t.netFee || p.priceMonthly);
        });

        const totalEl = document.getElementById('saasTotalTenantsCount');
        const activeEl = document.getElementById('saasActiveTenantsCount');
        const mrrEl = document.getElementById('saasMrrTotal');
        const pendingEl = document.getElementById('saasPendingTenantsCount');

        if (totalEl) totalEl.textContent = tenants.length;
        if (activeEl) activeEl.textContent = activeCount;
        if (mrrEl) mrrEl.textContent = totalMRR.toLocaleString();
        if (pendingEl) pendingEl.textContent = pendingCount;

        tbody.innerHTML = tenants.map(t => {
            const p = plans.find(plan => plan.id === t.planId) || { titleBn: t.planName || 'এন্টারপ্রাইজ প্যাকেজ', priceMonthly: t.monthlyFee || 3999 };
            const isSelected = t.id === this.saSelectedTenantId;
            const isExpired = new Date(t.expiryDate) < new Date();
            const daysLeft = Math.ceil((new Date(t.expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
            
            // Plan Tier Badge Styling
            const planBadgeClass = t.planId === 'plan-enterprise' 
                ? 'background:rgba(234,179,8,0.15); color:#facc15; border:1px solid rgba(234,179,8,0.35);'
                : (t.planId === 'plan-pro' 
                    ? 'background:rgba(6,182,212,0.15); color:var(--accent-cyan); border:1px solid rgba(6,182,212,0.35);'
                    : 'background:rgba(148,163,184,0.15); color:#cbd5e1; border:1px solid rgba(148,163,184,0.35);');

            // Module Mapping with Icons
            const modIcons = {
                pos: { label: 'POS', icon: 'fa-cart-shopping', color: '#06b6d4' },
                inventory: { label: 'স্টক', icon: 'fa-boxes-stacked', color: '#10b981' },
                recharge: { label: 'MFS', icon: 'fa-bolt', color: '#f59e0b' },
                dues: { label: 'বাকি', icon: 'fa-book', color: '#60a5fa' },
                repair: { label: 'সার্ভিসিং', icon: 'fa-wrench', color: '#f43f5e' },
                tradein: { label: 'Trade-in', icon: 'fa-repeat', color: '#a855f7' },
                stickers: { label: 'বারকোড', icon: 'fa-barcode', color: '#14b8a6' },
                reports: { label: 'রিপোর্ট', icon: 'fa-chart-pie', color: '#fb923c' },
                rbac: { label: 'RBAC', icon: 'fa-user-shield', color: '#8b5cf6' },
                settings: { label: 'সেটিংস', icon: 'fa-sliders', color: '#94a3b8' }
            };

            const modules = Array.isArray(t.assignedModules) && t.assignedModules.length ? t.assignedModules : ['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'settings'];
            
            const moduleBadges = modules.slice(0, 4).map(key => {
                const info = modIcons[key] || { label: key, icon: 'fa-check', color: '#06b6d4' };
                return `
                    <span style="display:inline-flex; align-items:center; gap:4px; padding:3px 7px; border-radius:6px; font-size:0.75rem; font-weight:600; background:rgba(255,255,255,0.04); border:1px solid var(--border-color); color:var(--text-main); margin:2px;">
                        <i class="fa-solid ${info.icon}" style="color:${info.color}; font-size:0.72rem;"></i> ${info.label}
                    </span>
                `;
            }).join('');

            const remainingCount = modules.length - 4;

            // Expiry Badge
            let expiryBadge = '';
            if (isExpired) {
                expiryBadge = `<span class="badge badge-rose" style="font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;"><i class="fa-solid fa-triangle-exclamation"></i> মেয়াদোত্তীর্ণ</span>`;
            } else if (daysLeft <= 30) {
                expiryBadge = `<span class="badge badge-warning" style="font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;"><i class="fa-solid fa-hourglass-half"></i> ${daysLeft} দিন বাকি</span>`;
            } else {
                expiryBadge = `<span class="badge badge-success" style="font-size:0.75rem; display:inline-flex; align-items:center; gap:4px;"><i class="fa-solid fa-clock"></i> ${daysLeft} দিন বাকি</span>`;
            }

            // Billing Status Chip
            const billingChip = t.paymentStatus === 'paid'
                ? `<span class="badge badge-success" style="font-size:0.8rem; font-weight:700; padding:0.35rem 0.65rem; display:inline-flex; align-items:center; gap:4px;"><i class="fa-solid fa-circle-check"></i> পরিশোধিত</span>`
                : `<span class="badge badge-warning" style="font-size:0.8rem; font-weight:700; padding:0.35rem 0.65rem; display:inline-flex; align-items:center; gap:4px;"><i class="fa-solid fa-clock-rotate-left"></i> বকেয়া</span>`;

            // Active / Suspended Border Accent
            const selectedStyle = isSelected 
                ? 'background: linear-gradient(90deg, rgba(6,182,212,0.12) 0%, rgba(6,182,212,0.03) 100%); border-left: 4px solid var(--accent-cyan);' 
                : '';

            return `
                <tr style="${selectedStyle}">
                    <td>
                        <div style="display:flex; align-items:center; gap:0.75rem;">
                            <div style="width:40px; height:40px; border-radius:10px; background:rgba(6,182,212,0.14); border:1px solid rgba(6,182,212,0.3); color:var(--accent-cyan); display:flex; align-items:center; justify-content:center; font-size:1.25rem; flex-shrink:0;">
                                <i class="fa-solid fa-store"></i>
                            </div>
                            <div>
                                <strong style="font-size:0.96rem; color:var(--text-main); display:block; line-height:1.3;">${t.shopName}</strong>
                                <div style="display:flex; align-items:center; gap:0.4rem; margin-top:3px; flex-wrap:wrap;">
                                    <span style="font-family:monospace; font-size:0.76rem; color:var(--accent-cyan); background:rgba(6,182,212,0.08); padding:1px 6px; border-radius:4px; border:1px solid rgba(6,182,212,0.2);">
                                        <i class="fa-solid fa-globe" style="font-size:0.7rem;"></i> ${t.domain || t.id}
                                    </span>
                                    ${isSelected ? '<span class="badge badge-primary" style="font-size:0.65rem; padding:1px 5px;">সক্রিয় ভিউ</span>' : ''}
                                </div>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div style="display:flex; align-items:center; gap:0.5rem;">
                            <div style="width:30px; height:30px; border-radius:50%; background:rgba(255,255,255,0.05); color:var(--text-main); display:flex; align-items:center; justify-content:center; font-size:0.82rem; font-weight:700;">
                                <i class="fa-solid fa-user"></i>
                            </div>
                            <div>
                                <strong style="font-size:0.9rem; color:var(--text-main); display:block;">${t.ownerName}</strong>
                                <a href="tel:${t.phone}" style="color:var(--text-secondary); text-decoration:none; font-size:0.8rem; display:inline-flex; align-items:center; gap:4px; margin-top:2px;">
                                    <i class="fa-solid fa-phone" style="color:var(--accent-emerald); font-size:0.72rem;"></i> ${t.phone}
                                </a>
                            </div>
                        </div>
                    </td>
                    <td>
                        <div style="display:flex; flex-wrap:wrap; gap:2px; max-width:260px;">
                            ${moduleBadges}
                            ${remainingCount > 0 ? `<span style="font-size:0.72rem; color:var(--text-secondary); padding:2px 5px; font-weight:600; background:rgba(255,255,255,0.03); border-radius:4px;">+${remainingCount}টি মডিউল</span>` : ''}
                        </div>
                    </td>
                    <td>
                        <div>
                            <span class="role-pill" style="${planBadgeClass} font-size:0.78rem; padding:0.25rem 0.6rem; display:inline-block; margin-bottom:4px;">
                                ${p.titleBn || t.planName}
                            </span>
                            <div style="font-size:0.95rem; font-weight:800; color:var(--accent-emerald); display:flex; align-items:center; gap:4px;">
                                ৳${(t.netFee !== undefined ? t.netFee : (t.monthlyFee || 1500)).toLocaleString()}<small style="font-size:0.75rem; color:var(--text-secondary); font-weight:normal;">/মাস</small>
                            </div>
                            ${t.discountAmount > 0 ? `<span class="badge badge-success" style="font-size:0.68rem; margin-top:2px; display:inline-block;"><i class="fa-solid fa-tag"></i> ৳${t.discountAmount} ছাড়</span>` : ''}
                        </div>
                    </td>
                    <td style="text-align:center;">
                        <div style="font-weight:700; font-size:0.88rem; color:var(--text-main); font-family:monospace; margin-bottom:4px;">
                            ${t.expiryDate}
                        </div>
                        ${expiryBadge}
                    </td>
                    <td style="text-align:center;">
                        ${billingChip}
                    </td>
                    <td style="text-align:right; white-space:nowrap;">
                        <div style="display:inline-flex; align-items:center; gap:6px;">
                            <button type="button" class="btn btn-primary btn-sm" onclick="App.selectSuperAdminTenant('${t.id}')" title="কনসোলে লোড করে সেটিংস, সাবস্ক্রিপশন, ডোমেন ও পারমিশন ম্যানেজ ও আপডেট করুন" style="box-shadow: 0 0 8px rgba(6,182,212,0.35); font-weight:700; font-size:0.82rem; padding:0.35rem 0.75rem;">
                                <i class="fa-solid fa-sliders"></i> ম্যানেজ
                            </button>
                            <button type="button" class="btn btn-outline btn-sm" onclick="App.toggleTenantStatus('${t.id}')" title="${t.status === 'active' ? 'শপ সাময়িক স্থগিত করুন' : 'শপ পুনরায় সক্রিয় করুন'}" style="padding:0.35rem 0.55rem;">
                                <i class="fa-solid ${t.status === 'active' ? 'fa-ban color-warning' : 'fa-check color-success'}"></i>
                            </button>
                            ${t.id !== 'tenant-demo-001' && t.id !== 'shop-101' ? `
                                <button type="button" class="btn btn-outline btn-sm" onclick="App.deleteSaaSTenant('${t.id}')" style="padding:0.35rem 0.55rem; color:var(--accent-rose); border-color:rgba(244,63,94,0.3);" title="দোকান একাউন্ট মুছে ফেলুন">
                                    <i class="fa-solid fa-trash"></i>
                                </button>
                            ` : ''}
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },

    autoSuggestSubdomain(shopName) {
        const subdomainInp = document.getElementById('tFormSubdomain');
        if (!subdomainInp) return;
        if (!document.getElementById('tFormId')?.value) {
            const clean = shopName.toLowerCase()
                .replace(/[^a-z0-9]/g, '')
                .slice(0, 20);
            if (clean) subdomainInp.value = clean;
        }
    },

    toggleTenantOwnerMode(mode) {
        const wrap = document.getElementById('tFormExistingOwnerWrap');
        const isExisting = mode === 'existing';
        if (wrap) wrap.style.display = isExisting ? 'block' : 'none';

        if (isExisting) {
            this.populateExistingOwnersDropdown();
        }
    },

    populateExistingOwnersDropdown() {
        const select = document.getElementById('tFormExistingOwnerSelect');
        if (!select) return;
        const owners = DataManager.getUniqueShopOwners();
        if (!owners.length) {
            select.innerHTML = '<option value="">কোনো পূর্ববর্তী মালিক পাওয়া যায়নি</option>';
            return;
        }
        select.innerHTML = '<option value="">-- মালিক নির্বাচন করুন --</option>' + owners.map((o, idx) => `
            <option value="${idx}">${o.name} (${o.phone}) - [${o.shops.length}টি দোকান চালিত]</option>
        `).join('');
    },

    onSelectExistingTenantOwner(ownerIdx) {
        if (ownerIdx === '') return;
        const owners = DataManager.getUniqueShopOwners();
        const o = owners[parseInt(ownerIdx)];
        if (!o) return;

        const nameInp = document.getElementById('tFormOwnerName');
        const phoneInp = document.getElementById('tFormOwnerPhone');
        const userInp = document.getElementById('tFormOwnerUsername');
        const pinInp = document.getElementById('tFormOwnerPin');

        if (nameInp) nameInp.value = o.name;
        if (phoneInp) phoneInp.value = o.phone;
        if (userInp) userInp.value = o.username || o.phone;
        if (pinInp) pinInp.value = o.pin || '1234';
    },

    onTenantFormPlanChange(planId) {
        const plans = DataManager.getSaaSPlans();
        const p = plans.find(plan => plan.id === planId);
        if (p) {
            const feeInp = document.getElementById('tFormMonthlyFee');
            if (feeInp) feeInp.value = p.priceMonthly;
            this.calculateTenantNetFee();
        }
    },

    showAddTenantForm() {
        if (!this.canAccessPlatformControls()) {
            alert('টেন্যান্ট যোগ করার জন্য Super Admin হিসেবে লগইন করুন।');
            return;
        }

        const modal = document.getElementById('tenantEditModal');
        if (!modal) return;

        document.getElementById('tFormId').value = '';
        document.getElementById('tFormShopName').value = '';
        document.getElementById('tFormIndustry').value = 'telecom';
        document.getElementById('tFormSubdomain').value = '';
        document.getElementById('tFormCustomDomain').value = '';
        document.getElementById('tFormOwnerName').value = '';
        document.getElementById('tFormOwnerPhone').value = '';
        document.getElementById('tFormOwnerUsername').value = '';
        document.getElementById('tFormOwnerPin').value = '1234';
        document.getElementById('tFormPlan').value = 'plan-enterprise';
        document.getElementById('tFormBillingCycle').value = 'monthly';
        document.getElementById('tFormPaymentStatus').value = 'paid';
        document.getElementById('tFormMonthlyFee').value = '3999';
        document.getElementById('tFormDiscountAmount').value = '0';
        document.getElementById('tFormNetFee').value = '3999';
        document.getElementById('tFormDiscountReason').value = '';
        document.getElementById('tFormExpiry').value = new Date(Date.now() + 365*24*60*60*1000).toISOString().split('T')[0];

        const radioNew = document.getElementById('tOwnerModeNew');
        if (radioNew) radioNew.checked = true;
        this.toggleTenantOwnerMode('new');

        this.renderTenantModuleCheckboxes(['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'stickers', 'reports', 'rbac', 'settings']);
        document.getElementById('tenantFormTitle').innerHTML = '<i class="fa-solid fa-store color-cyan"></i> নতুন দোকান / টেন্যান্ট একাউন্ট যুক্ত করুন';

        modal.classList.add('active');
        document.getElementById('tFormShopName').focus();
    },

    hideTenantForm() {
        const modal = document.getElementById('tenantEditModal');
        if (modal) modal.classList.remove('active');
    },

    editSaaSTenant(tenantId) {
        const tenants = DataManager.getSaaSTenants();
        const t = tenants.find(item => item.id === tenantId);
        if (!t) return;

        const modal = document.getElementById('tenantEditModal');
        if (!modal) return;

        document.getElementById('tFormId').value = t.id;
        document.getElementById('tFormShopName').value = t.shopName;
        document.getElementById('tFormIndustry').value = t.industry || 'telecom';
        document.getElementById('tFormSubdomain').value = t.subdomain || (t.domain ? t.domain.split('.')[0] : t.id.toLowerCase());
        document.getElementById('tFormCustomDomain').value = t.customDomain || '';
        document.getElementById('tFormOwnerName').value = t.ownerName || '';
        document.getElementById('tFormOwnerPhone').value = t.phone || '';
        document.getElementById('tFormOwnerUsername').value = t.ownerUsername || t.phone || '';
        document.getElementById('tFormOwnerPin').value = t.ownerPin || '1234';
        document.getElementById('tFormPlan').value = t.planId || 'plan-enterprise';
        document.getElementById('tFormBillingCycle').value = t.billingCycle || 'monthly';
        document.getElementById('tFormPaymentStatus').value = t.paymentStatus || 'paid';
        document.getElementById('tFormMonthlyFee').value = t.monthlyFee || 3999;
        document.getElementById('tFormDiscountAmount').value = t.discountAmount || 0;
        document.getElementById('tFormNetFee').value = t.netFee || (t.monthlyFee || 3999) - (t.discountAmount || 0);
        document.getElementById('tFormExpiry').value = t.expiryDate || '';
        document.getElementById('tFormDiscountReason').value = t.discountReason || '';

        const radioNew = document.getElementById('tOwnerModeNew');
        if (radioNew) radioNew.checked = true;
        this.toggleTenantOwnerMode('new');

        this.renderTenantModuleCheckboxes(t.assignedModules || []);
        document.getElementById('tenantFormTitle').innerHTML = `<i class="fa-solid fa-pen-to-square color-cyan"></i> '${t.shopName}' টেন্যান্ট তথ্য ও ডোমেন আপডেট`;
        
        modal.classList.add('active');
    },

    saveTenantFromForm() {
        if (!this.canAccessPlatformControls()) {
            alert('টেন্যান্ট/সাবস্ক্রিপশন তৈরি বা আপডেট শুধুমাত্র Super Admin করতে পারবেন।');
            return;
        }

        const id = document.getElementById('tFormId').value;
        const shopName = document.getElementById('tFormShopName').value.trim();
        const industry = document.getElementById('tFormIndustry').value;
        const rawSubdomain = (document.getElementById('tFormSubdomain')?.value || '').trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
        const customDomain = (document.getElementById('tFormCustomDomain')?.value || '').trim();
        
        const ownerName = document.getElementById('tFormOwnerName').value.trim();
        const ownerPhone = document.getElementById('tFormOwnerPhone').value.trim();
        const ownerUsername = (document.getElementById('tFormOwnerUsername')?.value || '').trim().toLowerCase();
        const ownerPin = (document.getElementById('tFormOwnerPin')?.value || '').trim() || '1234';

        const planId = document.getElementById('tFormPlan').value;
        const billingCycle = document.getElementById('tFormBillingCycle')?.value || 'monthly';
        const paymentStatus = document.getElementById('tFormPaymentStatus').value;
        const expiryDate = document.getElementById('tFormExpiry').value;
        const monthlyFee = parseFloat(document.getElementById('tFormMonthlyFee')?.value) || 3999;
        const discountAmount = parseFloat(document.getElementById('tFormDiscountAmount')?.value) || 0;
        const netFee = Math.max(0, monthlyFee - discountAmount);
        const discountReason = document.getElementById('tFormDiscountReason')?.value.trim() || '';

        const assignedModules = Array.from(document.querySelectorAll('.tenant-module-checkbox:checked')).map(cb => cb.value);

        if (!shopName || !ownerName || !ownerPhone || !expiryDate) {
            alert('দোকানের নাম, মালিকের নাম, ফোন নম্বর ও সাবস্ক্রিপশনের মেয়াদ দেওয়া আবশ্যক!');
            return;
        }

        const subdomain = rawSubdomain || shopName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || 'shop' + Date.now().toString().slice(-4);
        const domain = `${subdomain}.dokanmanager.com`;

        let tenants = DataManager.getSaaSTenants();
        const plans = DataManager.getSaaSPlans();
        const selPlan = plans.find(p => p.id === planId);

        let targetTenantId = id;

        if (id) {
            const idx = tenants.findIndex(t => t.id === id);
            if (idx !== -1) {
                tenants[idx].shopName = shopName;
                tenants[idx].industry = industry;
                tenants[idx].subdomain = subdomain;
                tenants[idx].domain = domain;
                tenants[idx].customDomain = customDomain;
                tenants[idx].ownerName = ownerName;
                tenants[idx].phone = ownerPhone;
                tenants[idx].ownerUsername = ownerUsername || ownerPhone;
                tenants[idx].ownerPin = ownerPin;
                tenants[idx].planId = planId;
                tenants[idx].plan = selPlan ? selPlan.name : 'Enterprise';
                tenants[idx].planName = selPlan ? selPlan.titleBn : '👑 এন্টারপ্রাইজ প্যাকেজ';
                tenants[idx].expiryDate = expiryDate;
                tenants[idx].paymentStatus = paymentStatus;
                tenants[idx].assignedModules = assignedModules;
                tenants[idx].monthlyFee = monthlyFee;
                tenants[idx].discountAmount = discountAmount;
                tenants[idx].netFee = netFee;
                tenants[idx].billingCycle = billingCycle;
                tenants[idx].discountReason = discountReason;
            }
        } else {
            targetTenantId = 'shop-' + Date.now();
            const newTenant = {
                id: targetTenantId,
                shopName,
                industry,
                subdomain,
                domain,
                customDomain,
                ownerName,
                phone: ownerPhone,
                ownerUsername: ownerUsername || ownerPhone,
                ownerPin: ownerPin,
                planId,
                plan: selPlan ? selPlan.name : 'Enterprise',
                planName: selPlan ? selPlan.titleBn : '👑 এন্টারপ্রাইজ প্যাকেজ',
                status: 'active',
                expiryDate,
                paymentStatus,
                assignedModules,
                monthlyFee,
                discountAmount,
                netFee,
                billingCycle,
                discountReason
            };
            tenants.push(newTenant);
        }

        DataManager.saveSaaSTenants(tenants);

        // Auto-create/sync Admin User for this shop
        const users = DataManager.getUsers();
        const existingUserIdx = users.findIndex(u => (u.username && u.username === (ownerUsername || ownerPhone)) || (u.tenantId === targetTenantId && u.roleId === 'role-admin'));
        if (existingUserIdx !== -1) {
            users[existingUserIdx].name = `${ownerName} (মালিক / Admin)`;
            users[existingUserIdx].phone = ownerPhone;
            users[existingUserIdx].username = ownerUsername || ownerPhone;
            users[existingUserIdx].pin = ownerPin;
            users[existingUserIdx].tenantId = targetTenantId;
            users[existingUserIdx].active = true;
        } else {
            users.push({
                id: 'usr-shop-' + Date.now(),
                username: ownerUsername || ownerPhone,
                name: `${ownerName} (মালিক / Admin)`,
                roleId: 'role-admin',
                pin: ownerPin,
                phone: ownerPhone,
                tenantId: targetTenantId,
                active: true
            });
        }
        DataManager.saveUsers(users);

        // Update SaaS Master Tenant Module Permissions for this tenant
        const saasPermMap = DataManager.getAllTenantModulePermissions();
        if (targetTenantId) {
            saasPermMap[targetTenantId] = {
                preset_telecom: industry === 'telecom' || industry === 'hybrid',
                preset_stationery: industry === 'stationery' || industry === 'hybrid',
                preset_grocery: industry === 'grocery' || industry === 'hybrid',
                preset_electronics: industry === 'electronics' || industry === 'hybrid',
                preset_hybrid: industry === 'hybrid',
                telecom: assignedModules.includes('pos') || assignedModules.includes('inventory'),
                stationery: assignedModules.includes('pos') || assignedModules.includes('inventory'),
                grocery: assignedModules.includes('pos') || assignedModules.includes('inventory'),
                electronics: assignedModules.includes('electronics'),
                flexiload: assignedModules.includes('recharge'),
                repair: assignedModules.includes('repair'),
                tradein: assignedModules.includes('tradein')
            };
            DataManager.saveAllTenantModulePermissions(saasPermMap);
        }

        this.hideTenantForm();
        this.renderSaaSTenantsSettingsTable();
        this.renderSaTenantModuleMatrix();
        this.renderSuperAdminTenantSelector();
        this.renderSelectedTenantManagementConsole();
        this.renderTenantContextSelector();

        alert(`🎉 '${shopName}' দোকান একাউন্ট সফলভাবে সংরক্ষিত হয়েছে!\n\n👑 মালিকের লগইন ইউজারনেম: ${ownerUsername || ownerPhone}\n🔑 পাসওয়ার্ড PIN: ${ownerPin}\n🌐 ডোমেন: ${domain}`);
    },

    toggleTenantStatus(tenantId) {
        let tenants = DataManager.getSaaSTenants();
        const t = tenants.find(item => item.id === tenantId);
        if (t) {
            t.status = t.status === 'active' ? 'suspended' : 'active';
            DataManager.saveSaaSTenants(tenants);
            this.renderSaaSTenantsSettingsTable();
        }
    },

    deleteSaaSTenant(tenantId) {
        const tenants = DataManager.getSaaSTenants();
        const target = tenants.find(t => t.id === tenantId);
        const name = target ? target.shopName : tenantId;

        if (!confirm(`⚠️ আপনি কি নিশ্চিত যে '${name}' শপ একাউন্ট ও সাবস্ক্রিপশনটি পুরোপুরি মুছে ফেলতে চান?`)) return;

        let filtered = tenants.filter(t => t.id !== tenantId);
        DataManager.saveSaaSTenants(filtered);

        if (this.saSelectedTenantId === tenantId) {
            this.saSelectedTenantId = filtered[0]?.id || 'tenant-demo-001';
        }

        this.renderSuperAdminTenantSelector();
        this.renderSaaSTenantsSettingsTable();
        this.renderSelectedTenantManagementConsole();
        alert(`✅ '${name}' শপটি সফলভাবে ডিলিট করা হয়েছে!`);
    },

    /* Tenant SaaS Feature & Module Permissions Methods */
    renderTenantModuleToggles() {
        const container = document.getElementById('tenantModuleTogglesContainer');
        if (!container) return;

        if (!this.canManageOwnerOnlySettings() && !this.canAccessPlatformControls()) {
            container.style.display = 'none';
            return;
        }
        container.style.display = '';

        const tenantPerms = DataManager.getTenantModulePermissions();
        const mods = tenantPerms.modules || {};

        const availableModules = [
            { key: 'pos', name: 'POS Billing', icon: 'fa-cart-shopping', desc: 'কুইক বিলিং ও পজ লেনদেন' },
            { key: 'inventory', name: 'Inventory Management', icon: 'fa-boxes-stacked', desc: 'স্টক, ইনভেন্টরি ও ক্যাটাগরি' },
            { key: 'recharge', name: 'ফ্লেক্সিলোড ও MFS', icon: 'fa-bolt', desc: 'ক্যাশ ইন/আউট ও কমিশন ট্র্যাকিং' },
            { key: 'dues', name: 'কাস্টমার বাকির খাতা', icon: 'fa-book', desc: 'বাকি অ্যাকাউন্ট ও কালেকশন' },
            { key: 'repair', name: 'মোবাইল সার্ভিসিং', icon: 'fa-screwdriver-wrench', desc: 'জবশিট ও টেকনিশিয়ান নোট' },
            { key: 'tradein', name: 'পুরাতন ফোন ক্রয়-বিক্রয়', icon: 'fa-handshake', desc: 'NID ও আইনি রেকর্ড বুক' },
            { key: 'stickers', name: 'বারকোড ও স্টিকার প্রিন্ট', icon: 'fa-barcode', desc: 'লেবেল ও ব্যাচ স্টিকার হাব' },
            { key: 'reports', name: 'লাভ-ক্ষতি ও খরচ রিপোর্ট', icon: 'fa-file-invoice-dollar', desc: 'নিট লাভ ও ক্যাশফ্লো এনালাইসিস' },
            { key: 'rbac', name: 'RBAC & Staff Access Control', icon: 'fa-user-shield', desc: 'রোল-ভিত্তিক স্টাফ পারমিশন' },
            { key: 'settings', name: 'Settings & SaaS Control Hub', icon: 'fa-gear', desc: 'সেটিংস, SaaS কনফিগ ও পারমিশন সেন্টার' }
        ];

        container.innerHTML = `
            <div style="display:flex; justify-content:flex-end; margin-bottom:0.75rem;">
                <button type="button" class="btn btn-outline btn-xs" onclick="App.selectAllTenantModules()"><i class="fa-solid fa-check-double"></i> সব নির্বাচন</button>
            </div>
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:0.9rem;">
                ${availableModules.map(m => {
                    const isEnabled = mods[m.key] !== false;
                    return `
                        <div style="background:var(--bg-card); padding:0.9rem; border-radius:var(--radius-md); border:1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center; gap:0.75rem;">
                            <div>
                                <div style="font-weight:600; font-size:0.88rem;"><i class="fa-solid ${m.icon}" style="margin-right:6px; color:var(--accent-cyan);"></i> ${m.name}</div>
                                <small style="color:var(--text-muted); font-size:0.75rem;">${m.desc}</small>
                            </div>
                            <label style="cursor:pointer; display:inline-flex; align-items:center; gap:4px; white-space:nowrap;">
                                <input type="checkbox" ${isEnabled ? 'checked' : ''} onchange="App.toggleTenantModule('${m.key}', this.checked)">
                                <span style="font-size:0.78rem; font-weight:600; color:${isEnabled ? 'var(--accent-emerald)' : 'var(--text-muted)'};">${isEnabled ? 'চালু' : 'বন্ধ'}</span>
                            </label>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
    },

    selectAllTenantModules() {
        const tenantPerms = DataManager.getTenantModulePermissions();
        const nextModules = { ...tenantPerms.modules };
        Object.keys(nextModules).forEach(key => {
            nextModules[key] = true;
        });
        tenantPerms.modules = nextModules;
        DataManager.saveTenantModulePermissions(tenantPerms);
        this.renderTenantModuleToggles();
        this.applyTenantModulePermissions();
    },

    toggleTenantModule(moduleKey, enabled) {
        // Enforce Super Admin SaaS Assignment Lock
        const currentTenantId = DataManager.getCurrentTenantId();
        const saasPermMap = DataManager.getAllTenantModulePermissions();
        const saasAssigned = saasPermMap[currentTenantId] || { telecom: true, stationery: true, grocery: true, flexiload: true, repair: true, tradein: true };

        const saasKeyMap = {
            recharge: 'flexiload',
            repair: 'repair',
            tradein: 'tradein'
        };

        const targetSaasKey = saasKeyMap[moduleKey];
        if (enabled && targetSaasKey && saasAssigned[targetSaasKey] === false && !DataManager.isSuperAdminActive()) {
            alert(`🔒 এই মডিউলটি (${moduleKey.toUpperCase()}) Super Admin দ্বারা আপনার দোকানের সাবস্ক্রিপশন প্ল্যানে ব্লক করা আছে। মডিউলটি অন করতে Super Admin-এর সাথে যোগাযোগ করুন।`);
            this.renderTenantModuleToggles();
            return;
        }

        let tenantPerms = DataManager.getTenantModulePermissions();
        if (!tenantPerms.modules) tenantPerms.modules = {};
        tenantPerms.modules[moduleKey] = enabled;
        DataManager.saveTenantModulePermissions(tenantPerms);
        this.renderTenantModuleToggles();
        this.applyTenantModulePermissions();
    },

    applyTenantModulePermissions() {
        const tenantPerms = DataManager.getTenantModulePermissions();
        const mods = tenantPerms.modules || {};

        const navItems = document.querySelectorAll('.sidebar-nav .nav-item');
        navItems.forEach(item => {
            const tab = item.dataset.tab;
            if (!tab) return;

            const moduleEnabled = mods[tab] !== false;
            item.style.display = moduleEnabled ? 'block' : 'none';
        });
    },

    /* Multi-Industry Business Module Methods */
    renderBusinessModulePresets() {
        const container = document.getElementById('businessModulePresetsContainer');
        if (!container) return;

        const modules = DataManager.getBusinessModules();
        const activeKeys = DataManager.getActiveBusinessModules();

        const currentTenantId = DataManager.getCurrentTenantId();
        const saasPermMap = DataManager.getAllTenantModulePermissions();
        const saasAssigned = saasPermMap[currentTenantId] || { telecom: true, stationery: true, grocery: true, flexiload: true, repair: true, tradein: true };

        container.innerHTML = modules.map(m => {
            const isActive = activeKeys.includes(m.id);
            
            let isAllowed = true;
            if (m.id === 'telecom' && saasAssigned.telecom === false) isAllowed = false;
            if (m.id === 'stationery' && saasAssigned.stationery === false) isAllowed = false;
            if (m.id === 'grocery' && saasAssigned.grocery === false) isAllowed = false;

            if (!isAllowed && !DataManager.isSuperAdminActive()) {
                return `
                    <div class="preset-card locked" style="border: 1px dashed var(--border-color); background: rgba(15, 23, 42, 0.4); padding: 1rem; border-radius: var(--radius-md); opacity: 0.6; cursor: not-allowed;" onclick="alert('🔒 এই প্রিসেট মডিউলটি (${m.titleBn}) Super Admin দ্বারা আপনার সাবস্ক্রিপশন প্ল্যানে ব্লক করা আছে।')">
                        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                            <i class="fa-solid ${m.icon}" style="font-size:1.5rem; color:var(--text-muted);"></i>
                            <span class="badge badge-warning" style="font-size:0.7rem;"><i class="fa-solid fa-lock"></i> প্ল্যানে ব্লকড</span>
                        </div>
                        <h4 style="font-size: 0.95rem; font-weight: 600; margin-bottom: 0.25rem; color:var(--text-muted);">${m.titleBn}</h4>
                        <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.3;">${m.desc}</p>
                    </div>
                `;
            }

            return `
                <div class="preset-card ${isActive ? 'active' : ''}" style="border: 2px solid ${isActive ? 'var(--accent-cyan)' : 'var(--border-color)'}; background: ${isActive ? 'rgba(6, 182, 212, 0.08)' : 'var(--bg-card)'}; padding: 1rem; border-radius: var(--radius-md); cursor: pointer; transition: all 0.2s ease;" onclick="App.toggleBusinessModuleSelection('${m.id}')">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.5rem;">
                        <i class="fa-solid ${m.icon}" style="font-size:1.5rem; color:${isActive ? 'var(--accent-cyan)' : 'var(--text-secondary)'};"></i>
                        <span class="badge ${isActive ? 'badge-success' : 'badge-outline'}" style="font-size:0.75rem;">
                            <i class="fa-solid ${isActive ? 'fa-square-check' : 'fa-square'}"></i> ${isActive ? 'সক্রিয় (Active)' : 'সিলেক্ট করুন'}
                        </span>
                    </div>
                    <h4 style="font-size: 0.95rem; font-weight: 600; margin-bottom: 0.25rem;">${m.titleBn}</h4>
                    <p style="font-size: 0.78rem; color: var(--text-muted); line-height: 1.3;">${m.desc}</p>
                </div>
            `;
        }).join('');
    },

    toggleBusinessModuleSelection(moduleKey) {
        let activeKeys = DataManager.getActiveBusinessModules();
        
        if (activeKeys.includes(moduleKey)) {
            if (activeKeys.length <= 1) {
                alert('কমপক্ষে একটি ব্যবসার মডিউল সক্রিয় থাকা আবশ্যক!');
                return;
            }
            activeKeys = activeKeys.filter(k => k !== moduleKey);
        } else {
            activeKeys.push(moduleKey);
        }

        DataManager.setActiveBusinessModules(activeKeys);

        let tenantPerms = DataManager.getTenantModulePermissions();
        if (!tenantPerms.modules) tenantPerms.modules = {};

        const saasPermMap = DataManager.getAllTenantModulePermissions();
        const currentTenantId = DataManager.getCurrentTenantId();
        const saasAssigned = saasPermMap[currentTenantId] || { flexiload: true, repair: true, tradein: true };

        const hasTelecom = activeKeys.includes('telecom') || activeKeys.includes('hybrid');
        tenantPerms.modules.recharge = hasTelecom && saasAssigned.flexiload !== false;
        tenantPerms.modules.repair = hasTelecom && saasAssigned.repair !== false;
        tenantPerms.modules.tradein = hasTelecom && saasAssigned.tradein !== false;
        tenantPerms.modules.dues = true;
        tenantPerms.modules.stickers = true;
        tenantPerms.modules.reports = true;

        DataManager.saveTenantModulePermissions(tenantPerms);

        this.renderBusinessModulePresets();
        this.renderTenantModuleToggles();
        this.renderCategorySettingsTable();
        this.syncCategoryDropdownsAndTabs();
        this.applyTenantModulePermissions();
    },

    selectBusinessModule(moduleKey) {
        this.toggleBusinessModuleSelection(moduleKey);
    },

    /* User Permission Matrix & Staff RBAC Methods */
    renderUsersSettingsTable() {
        const tbody = document.getElementById('usersSettingsTbody');
        if (!tbody) return;

        const users = DataManager.getUsers();
        const roles = DataManager.getRoles();
        const tenants = DataManager.getSaaSTenants();

        tbody.innerHTML = users.map(u => {
            const r = roles.find(role => role.id === u.roleId);
            const tenant = tenants.find(t => t.id === u.tenantId) || tenants.find(t => t.id === DataManager.getCurrentTenantId());
            const tenantLabel = u.roleId === 'role-superadmin' ? 'Platform' : (tenant ? tenant.shopName : 'Unassigned');

            return `
                <tr>
                    <td><strong>${u.username}</strong></td>
                    <td>${u.name} ${u.phone ? `<br><small style="color:var(--text-muted);">${u.phone}</small>` : ''}</td>
                    <td><span class="badge badge-telecom">${r ? r.labelBn || r.name : u.roleId}</span></td>
                    <td><span class="badge badge-outline">${tenantLabel}</span></td>
                    <td><code style="background:var(--bg-main); padding:2px 6px; border-radius:4px;">${u.pin}</code></td>
                    <td>
                        <label style="cursor:pointer; display:inline-flex; align-items:center; gap:4px;">
                            <input type="checkbox" ${u.active ? 'checked' : ''} onchange="App.toggleUserActive('${u.id}', this.checked)" ${u.username === 'admin' ? 'disabled' : ''}>
                            <span style="font-size:0.8rem; font-weight:600; color:${u.active ? 'var(--accent-emerald)' : 'var(--text-muted)'};">${u.active ? 'সক্রিয়' : 'নিষ্ক্রিয়'}</span>
                        </label>
                    </td>
                    <td style="text-align:right;">
                        <button class="btn btn-outline btn-xs" onclick="App.editUser('${u.id}')" title="সম্পাদনা"><i class="fa-solid fa-pen"></i></button>
                        ${u.username !== 'admin' ? `<button class="btn-text-danger btn-xs" onclick="App.deleteUser('${u.id}')" style="margin-left:6px;" title="মুছুন"><i class="fa-solid fa-trash"></i></button>` : '<small style="color:var(--text-muted); margin-left:6px;">প্রধান এডমিন</small>'}
                    </td>
                </tr>
            `;
        }).join('');
    },

    renderStaffAccessMatrixTable() {
        const tbody = document.getElementById('staffAccessMatrixTbody');
        if (!tbody) return;

        const users = DataManager.getUsers().filter(u => u.roleId !== 'role-superadmin');
        const roles = DataManager.getRoles();
        const tenants = DataManager.getSaaSTenants();

        const modIcons = {
            pos: 'fa-cart-shopping',
            inventory: 'fa-boxes-stacked',
            recharge: 'fa-bolt',
            dues: 'fa-book',
            repair: 'fa-wrench',
            tradein: 'fa-repeat',
            stickers: 'fa-barcode',
            reports: 'fa-chart-pie',
            settings: 'fa-sliders'
        };

        const modNames = {
            pos: 'POS বিলিং',
            inventory: 'ইনভেন্টরি',
            recharge: 'ফ্লেক্সি/MFS',
            dues: 'বাকির খাতা',
            repair: 'সার্ভিসিং',
            tradein: 'Trade-in',
            stickers: 'বারকোড',
            reports: 'রিপোর্ট',
            settings: 'সেটিংস'
        };

        if (users.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" style="text-align:center; padding:1.5rem; color:var(--text-secondary);">কোনো আলাদা স্টাফ ইউজার পাওয়া যায়নি</td></tr>`;
            return;
        }

        tbody.innerHTML = users.map(u => {
            const role = roles.find(r => r.id === u.roleId) || { labelBn: u.roleId };
            const tenant = tenants.find(t => t.id === u.tenantId);
            const rule = DataManager.getUserStaffRule(u.id);

            let allowedPills = '';
            if (rule.allowedModules && rule.allowedModules.length) {
                allowedPills = rule.allowedModules.map(m => `
                    <span class="module-tag-pill module-tag-allowed">
                        <i class="fa-solid ${modIcons[m] || 'fa-check'}"></i> ${modNames[m] || m}
                    </span>
                `).join('');
            } else {
                allowedPills = `<span class="badge badge-success" style="font-size:0.75rem;"><i class="fa-solid fa-circle-check"></i> সকল মডিউল উন্মুক্ত</span>`;
            }

            let blockedPills = '';
            if (rule.blockedModules && rule.blockedModules.length) {
                blockedPills = rule.blockedModules.map(m => `
                    <span class="module-tag-pill module-tag-blocked">
                        <i class="fa-solid ${modIcons[m] || 'fa-ban'}"></i> ${modNames[m] || m}
                    </span>
                `).join('');
            } else {
                blockedPills = `<span style="color:var(--text-secondary); font-size:0.8rem; font-style:italic;">কোনোটি নিষিদ্ধ নয়</span>`;
            }

            const roleBadgeClass = u.roleId === 'role-admin' ? 'badge-primary' : (u.roleId === 'role-manager' ? 'badge-info' : 'badge-telecom');

            return `
                <tr>
                    <td>
                        <div style="display:flex; align-items:center; gap:0.6rem;">
                            <div style="width:34px; height:34px; border-radius:50%; background:rgba(6,182,212,0.15); color:var(--accent-cyan); display:flex; align-items:center; justify-content:center; font-weight:700; font-size:0.9rem;">
                                ${u.name.charAt(0)}
                            </div>
                            <div>
                                <strong style="font-size:0.92rem; color:var(--text-main); display:block;">${u.name}</strong>
                                <small style="color:var(--accent-cyan); font-family:monospace; font-size:0.75rem;">@${u.username}</small>
                            </div>
                        </div>
                    </td>
                    <td><span class="badge ${roleBadgeClass}" style="font-size:0.8rem;"><i class="fa-solid fa-id-badge"></i> ${role.labelBn || role.name || u.roleId}</span></td>
                    <td><span style="font-weight:600; font-size:0.86rem; color:var(--text-main);">${tenant ? tenant.shopName : '<span class="badge badge-outline">সকল শাখা</span>'}</span></td>
                    <td><div style="display:flex; flex-wrap:wrap; gap:2px; max-width:280px;">${allowedPills}</div></td>
                    <td><div style="display:flex; flex-wrap:wrap; gap:2px; max-width:200px;">${blockedPills}</div></td>
                    <td style="text-align:center;">
                        <span class="badge ${u.active !== false ? 'badge-success' : 'badge-warning'}" style="font-size:0.78rem;">
                            ${u.active !== false ? '🟢 Active' : '⏸️ Inactive'}
                        </span>
                    </td>
                </tr>
            `;
        }).join('');
    },

    renderPredefinedRolesTable() {
        const tbody = document.getElementById('predefinedRolesSettingsTbody');
        if (!tbody) return;

        const roles = DataManager.getRoles();
        const isSuperAdmin = DataManager.isSuperAdminActive();

        const roleDescMap = {
            'role-superadmin': 'প্ল্যাটফর্মের কেন্দ্রীয় অভিভাবক — সকল দোকান, ডোমেইন, টেন্যান্ট ও ডাটাবেজ ব্যাকআপ পরিচালনা।',
            'role-admin': 'দোকানের মূল মালিক — POS বিলিং, ইনভেন্টরি, লাভ-ক্ষতি, স্টাফ পরিচালনা ও কাস্টম সেটিংস।',
            'role-manager': 'শাখা ম্যানেজার — দৈনন্দিন বিক্রয়, পণ্য স্টক এন্ট্রি, বাকি কালেকশন ও রিপোর্ট পরিদর্শন।',
            'role-salesman': 'ক্যাশিয়ার ও বিক্রয়কর্মী — POS কাউন্টারে সরাসরি বিলিং, মেমো প্রিন্ট ও বেসিক স্টক দেখা।',
            'role-technician': 'সার্ভিস ইঞ্জিনিয়ার — মোবাইল মেরামত জবশিট তৈরি, পার্টস খরচ ও সার্ভিস ডেলিভারি।'
        };

        tbody.innerHTML = roles.map(r => {
            const isSystemDefault = ['role-superadmin', 'role-admin', 'role-manager', 'role-salesman', 'role-technician'].includes(r.id);
            const desc = r.description || roleDescMap[r.id] || 'কাস্টম ইউজার রোল ও অ্যাক্সেস কনফিগারেশন';

            let typeBadge = isSystemDefault 
                ? '<span class="badge badge-success" style="font-size:0.75rem;"><i class="fa-solid fa-lock"></i> সিস্টেম ডিফল্ট</span>' 
                : '<span class="badge badge-warning" style="font-size:0.75rem;"><i class="fa-solid fa-wand-magic-sparkles"></i> কাস্টম রোল</span>';

            let actionBtns = '';
            if (isSuperAdmin) {
                actionBtns = `
                    <div style="display:flex; justify-content:flex-end; gap:0.35rem;">
                        <button class="btn btn-outline btn-xs" onclick="App.editCustomRole('${r.id}')" title="সম্পাদনা"><i class="fa-solid fa-pen"></i></button>
                        ${!isSystemDefault ? `<button class="btn btn-outline btn-xs btn-text-danger" onclick="App.deleteCustomRole('${r.id}')" title="মুছুন"><i class="fa-solid fa-trash"></i></button>` : ''}
                    </div>
                `;
            } else {
                actionBtns = `<span style="font-size:0.75rem; color:var(--text-muted);"><i class="fa-solid fa-shield-halved"></i> Super Admin Only</span>`;
            }

            return `
                <tr>
                    <td><code>${r.id}</code></td>
                    <td><strong style="color:var(--text-main); font-size:0.92rem;">${r.labelBn || r.name}</strong> <br><small style="color:var(--text-muted);">${r.name}</small></td>
                    <td style="font-size:0.84rem; color:var(--text-secondary); max-width:320px;">${desc}</td>
                    <td>${typeBadge}</td>
                    <td style="text-align:right;">${actionBtns}</td>
                </tr>
            `;
        }).join('');
    },

    showAddCustomRoleModal() {
        if (!DataManager.isSuperAdminActive()) {
            alert('🔒 এই সেটিংসটি শুধুমাত্র Super Admin পরিচালনা করতে পারবে!');
            return;
        }

        const modal = document.getElementById('customRoleModal');
        if (!modal) return;

        document.getElementById('roleFormId').value = '';
        document.getElementById('roleFormCode').value = 'role-custom-' + Math.floor(100 + Math.random() * 900);
        document.getElementById('roleFormCode').readOnly = false;
        document.getElementById('roleFormTitleBn').value = '';
        document.getElementById('roleFormTitleEn').value = '';
        document.getElementById('roleFormDesc').value = '';

        const title = document.getElementById('customRoleModalTitle');
        if (title) title.innerHTML = '<i class="fa-solid fa-plus color-warning"></i> <span>নতুন কাস্টম রোল তৈরি (Super Admin)</span>';

        modal.classList.add('active');
        document.getElementById('roleFormTitleBn').focus();
    },

    hideCustomRoleModal() {
        const modal = document.getElementById('customRoleModal');
        if (modal) modal.classList.remove('active');
    },

    editCustomRole(roleId) {
        if (!DataManager.isSuperAdminActive()) {
            alert('🔒 এই সেটিংসটি শুধুমাত্র Super Admin পরিচালনা করতে পারবে!');
            return;
        }

        const roles = DataManager.getRoles();
        const r = roles.find(role => role.id === roleId);
        if (!r) return;

        const modal = document.getElementById('customRoleModal');
        if (!modal) return;

        document.getElementById('roleFormId').value = r.id;
        document.getElementById('roleFormCode').value = r.id;
        document.getElementById('roleFormCode').readOnly = ['role-superadmin', 'role-admin'].includes(r.id);
        document.getElementById('roleFormTitleBn').value = r.labelBn || r.name;
        document.getElementById('roleFormTitleEn').value = r.name || '';
        document.getElementById('roleFormDesc').value = r.description || '';

        const title = document.getElementById('customRoleModalTitle');
        if (title) title.innerHTML = `<i class="fa-solid fa-pen color-warning"></i> <span>'${r.labelBn || r.name}' রোল সম্পাদনা</span>`;

        modal.classList.add('active');
        document.getElementById('roleFormTitleBn').focus();
    },

    saveCustomRole() {
        if (!DataManager.isSuperAdminActive()) {
            alert('🔒 এই সেটিংসটি শুধুমাত্র Super Admin পরিচালনা করতে পারবে!');
            return;
        }

        const id = document.getElementById('roleFormId').value;
        const code = document.getElementById('roleFormCode').value.trim().toLowerCase();
        const titleBn = document.getElementById('roleFormTitleBn').value.trim();
        const titleEn = document.getElementById('roleFormTitleEn').value.trim();
        const desc = document.getElementById('roleFormDesc').value.trim();

        if (!code || !titleBn) {
            alert('রোল কোড এবং বাংলা পদবীর নাম আবশ্যক!');
            return;
        }

        let roles = DataManager.getRoles();

        if (id) {
            const idx = roles.findIndex(r => r.id === id);
            if (idx !== -1) {
                roles[idx].labelBn = titleBn;
                roles[idx].name = titleEn || roles[idx].name;
                roles[idx].description = desc;
            }
        } else {
            if (roles.some(r => r.id === code)) {
                alert(`⚠️ '${code}' কোডের একটি রোল ইতিমধ্যে তৈরি আছে! ভিন্ন কোড দিন।`);
                return;
            }
            roles.push({
                id: code,
                name: titleEn || titleBn,
                labelBn: titleBn,
                description: desc,
                isDefault: false,
                permissions: {
                    pos: { sell: true, discount: false, voidSale: false },
                    inventory: { view: true, viewBuyPrice: false, edit: false, delete: false },
                    reports: { viewProfit: false, export: false },
                    dues: { view: true, collect: true, delete: false },
                    repairs: { create: false, update: false, delete: false },
                    settings: { view: false, edit: false }
                }
            });
        }

        DataManager.saveRoles(roles);
        this.hideCustomRoleModal();
        this.renderPredefinedRolesTable();
        this.renderPermissionMatrixTable();
        this.applyUserRolePermissions();

        alert(`✅ রোল '${titleBn}' সফলভাবে সংরক্ষণ করা হয়েছে!`);
    },

    deleteCustomRole(roleId) {
        if (!DataManager.isSuperAdminActive()) {
            alert('🔒 এই সেটিংসটি শুধুমাত্র Super Admin পরিচালনা করতে পারবে!');
            return;
        }

        const isSystemDefault = ['role-superadmin', 'role-admin', 'role-manager', 'role-salesman', 'role-technician'].includes(roleId);
        if (isSystemDefault) {
            alert('⚠️ সিস্টেমের ডিফল্ট রোল মুছে ফেলা যাবে না!');
            return;
        }

        if (!confirm('আপনি কি এই কাস্টম রোলটি মুছে ফেলতে চান?')) return;

        let roles = DataManager.getRoles();
        roles = roles.filter(r => r.id !== roleId);
        DataManager.saveRoles(roles);

        this.renderPredefinedRolesTable();
        this.renderPermissionMatrixTable();
        this.applyUserRolePermissions();
    },

    bulkToggleRolePermissions(mode) {
        let roles = DataManager.getRoles();

        const defaultPerms = {
            'role-manager': {
                pos: { sell: true, discount: true, voidSale: false },
                inventory: { view: true, viewBuyPrice: true, edit: true, delete: false },
                reports: { viewProfit: false, export: true },
                dues: { view: true, collect: true, delete: false },
                repairs: { create: true, update: true, delete: false },
                settings: { view: false, edit: false }
            },
            'role-salesman': {
                pos: { sell: true, discount: false, voidSale: false },
                inventory: { view: true, viewBuyPrice: false, edit: false, delete: false },
                reports: { viewProfit: false, export: false },
                dues: { view: true, collect: true, delete: false },
                repairs: { create: true, update: false, delete: false },
                settings: { view: false, edit: false }
            },
            'role-technician': {
                pos: { sell: false, discount: false, voidSale: false },
                inventory: { view: true, viewBuyPrice: false, edit: false, delete: false },
                reports: { viewProfit: false, export: false },
                dues: { view: false, collect: false, delete: false },
                repairs: { create: true, update: true, delete: false },
                settings: { view: false, edit: false }
            }
        };

        roles.forEach(r => {
            if (['role-superadmin', 'role-admin'].includes(r.id)) return; // Admin always has full access

            if (mode === 'grant_all') {
                ['pos', 'inventory', 'reports', 'dues', 'repairs', 'settings'].forEach(mod => {
                    if (!r.permissions) r.permissions = {};
                    if (!r.permissions[mod]) r.permissions[mod] = {};
                    Object.keys(r.permissions[mod] || {}).forEach(act => {
                        r.permissions[mod][act] = true;
                    });
                });
            } else if (mode === 'revoke_all') {
                ['pos', 'inventory', 'reports', 'dues', 'repairs', 'settings'].forEach(mod => {
                    if (!r.permissions) r.permissions = {};
                    if (!r.permissions[mod]) r.permissions[mod] = {};
                    Object.keys(r.permissions[mod] || {}).forEach(act => {
                        r.permissions[mod][act] = false;
                    });
                });
            } else if (mode === 'reset_default') {
                if (defaultPerms[r.id]) {
                    r.permissions = JSON.parse(JSON.stringify(defaultPerms[r.id]));
                }
            }
        });

        DataManager.saveRoles(roles);
        this.renderPermissionMatrixTable();
        this.applyUserRolePermissions();

        const msgMap = {
            'grant_all': '✅ সকল রোলের জন্য পারমিশন উন্মুক্ত করা হয়েছে!',
            'revoke_all': '🛑 সকল রোলের অতিরিক্ত পারমিশন নিষিদ্ধ করা হয়েছে!',
            'reset_default': '🔄 রোল পারমিশন ফ্যাক্টরি ডিফল্টে রিসেট করা হয়েছে!'
        };
        alert(msgMap[mode] || 'পারমিশন আপডেট সফল!');
    },

    renderPermissionMatrixTable() {
        const tbody = document.getElementById('permissionMatrixTbody');
        if (!tbody) return;

        const roles = DataManager.getRoles();

        const permissionGroups = [
            {
                groupName: '🛒 বিক্রয় ও POS বিলিং (POS Sales & Invoicing)',
                groupColor: 'var(--accent-cyan)',
                items: [
                    { key: 'pos.sell', module: 'pos', action: 'sell', icon: 'fa-cash-register', title: 'POS বিক্রি ও রসিদ তৈরি', desc: 'ক্যাশ ও কার্ডে সরাসরি পণ্য বিক্রি করে কাস্টমার ইনভয়েস প্রিন্ট করা' },
                    { key: 'pos.discount', module: 'pos', action: 'discount', icon: 'fa-percent', title: 'কাস্টম ছাড় বা ডিসকাউন্ট প্রদান', desc: 'বিক্রয়ের সময় পণ্যের মূল্যে ছাড় বা বিশেষ ডিসকাউন্ট দেওয়া' },
                    { key: 'pos.voidSale', module: 'pos', action: 'voidSale', icon: 'fa-trash-can', title: 'বিক্রয় চালান বাতিল / মুছা (Void Invoice)', desc: 'পূর্বে সম্পন্ন হওয়া ইনভয়েস মুছে ফেলা বা রিফান্ড এন্ট্রি করা' }
                ]
            },
            {
                groupName: '📦 ইনভেন্টরি ও প্রোডাক্ট কন্ট্রোল (Inventory & Stock Control)',
                groupColor: 'var(--accent-emerald)',
                items: [
                    { key: 'inventory.view', module: 'inventory', action: 'view', icon: 'fa-boxes-stacked', title: 'ইনভেন্টরি স্টক তালিকা দেখা', desc: 'দোকানের বর্তমান প্রোডাক্ট স্টক ও বিক্রয় মূল্য তালিকা দেখা' },
                    { key: 'inventory.viewBuyPrice', module: 'inventory', action: 'viewBuyPrice', icon: 'fa-lock', title: 'পণ্যের পাইকারি/কেনা দাম (Cost Price) দেখা', desc: 'স্টাফদের কাছ থেকে কেনা দাম ও লাভ মার্জিন গোপন বা উন্মুক্ত রাখা' },
                    { key: 'inventory.edit', module: 'inventory', action: 'edit', icon: 'fa-pen-to-square', title: 'নতুন স্টক যোগ ও তথ্য এডিট', desc: 'নতুন পণ্য এন্ট্রি, স্টক পরিমাণ বাড়ানো ও দাম আপডেট করা' },
                    { key: 'inventory.delete', module: 'inventory', action: 'delete', icon: 'fa-circle-xmark', title: 'ইনভেন্টরি থেকে প্রোডাক্ট ডিলিট করা', desc: 'স্টক ডাটাবেজ থেকে স্থায়ীভাবে কোনো পণ্য মুছে ফেলা' }
                ]
            },
            {
                groupName: '📊 আর্থিক হিসাব, রিপোর্ট ও ব্যাকআপ (Financials & Reports)',
                groupColor: 'var(--accent-amber)',
                items: [
                    { key: 'reports.viewProfit', module: 'reports', action: 'viewProfit', icon: 'fa-chart-line', title: 'দোকানের মোট লাভ-ক্ষতি রিপোর্ট (Net Profit)', desc: 'দৈনিক ও মাসিক নিট মুনাফা ও ব্যালেন্সশিট এনালিটিক্স দেখা' },
                    { key: 'reports.export', module: 'reports', action: 'export', icon: 'fa-file-export', title: 'ডাটাবেজ ব্যাকআপ ও JSON এক্সপোর্ট', desc: 'দোকানের ডাটাবেজ ফাইল ডাউনলোড ও এক্সপোর্ট করা' }
                ]
            },
            {
                groupName: '🔧 সার্ভিসিং, বাকি ও সেটিংস (Repairs, Dues & Settings)',
                groupColor: 'var(--accent-purple)',
                items: [
                    { key: 'dues.collect', module: 'dues', action: 'collect', icon: 'fa-book-open-reader', title: 'কাস্টমার বাকির হিসাব ও কালেকশন', desc: 'নতুন কাস্টমার বাকির খাতা খোলা ও কিস্তি জমা নেওয়া' },
                    { key: 'repairs.create', module: 'repairs', action: 'create', icon: 'fa-wrench', title: 'মোবাইল সার্ভিসিং জবশিট তৈরি ও ডেলিভারি', desc: 'কাস্টমারের ফোন মেরামত টোকেন দেওয়া ও স্ট্যাটাস পরিবর্তন' },
                    { key: 'settings.edit', module: 'settings', action: 'edit', icon: 'fa-sliders', title: 'দোকান প্রোফাইল ও সিস্টেম সেটিংস এডিট', desc: 'দোকানের নাম, প্রিন্ট রসিদ ফুটার ও ভ্যাট রেট পরিবর্তন করা' }
                ]
            }
        ];

        let html = '';

        permissionGroups.forEach(group => {
            html += `
                <tr class="matrix-category-header">
                    <td colspan="${roles.length + 1}" style="color:${group.groupColor}; font-weight:700; background:rgba(255,255,255,0.03); padding:0.6rem 0.75rem;">
                        <i class="fa-solid fa-layer-group"></i> ${group.groupName}
                    </td>
                </tr>
            `;

            group.items.forEach(m => {
                html += `
                    <tr>
                        <td style="text-align:left;">
                            <div class="matrix-feature-name" style="display:flex; align-items:center; gap:0.6rem;">
                                <div class="matrix-feature-icon" style="width:30px; height:30px; border-radius:6px; background:rgba(255,255,255,0.05); display:flex; align-items:center; justify-content:center; color:var(--accent-cyan);">
                                    <i class="fa-solid ${m.icon}"></i>
                                </div>
                                <div>
                                    <strong style="color:var(--text-main); font-size:0.9rem; display:block;">${m.title}</strong>
                                    <div class="matrix-feature-desc" style="font-size:0.75rem; color:var(--text-secondary);">${m.desc}</div>
                                </div>
                            </div>
                        </td>
                        ${roles.map(r => {
                            const hasPerm = r.permissions && r.permissions[m.module] && r.permissions[m.module][m.action] !== false;
                            const isDisabled = ['role-superadmin', 'role-admin'].includes(r.id);
                            return `
                                <td style="text-align:center;">
                                    <div class="matrix-checkbox-wrapper">
                                        <input type="checkbox" class="matrix-checkbox" 
                                            ${hasPerm ? 'checked' : ''} 
                                            ${isDisabled ? 'disabled' : ''} 
                                            title="${r.labelBn || r.name} রোলের জন্য ${m.title} ${hasPerm ? 'অনুমোদিত' : 'নিষিদ্ধ'}"
                                            onchange="App.toggleRolePermission('${r.id}', '${m.module}', '${m.action}', this.checked)">
                                    </div>
                                </td>
                            `;
                        }).join('')}
                    </tr>
                `;
            });
        });

        tbody.innerHTML = html;
    },

    toggleRolePermission(roleId, module, action, enabled) {
        let roles = DataManager.getRoles();
        const r = roles.find(role => role.id === roleId);
        if (r) {
            if (!r.permissions) r.permissions = {};
            if (!r.permissions[module]) r.permissions[module] = {};
            r.permissions[module][action] = enabled;
            DataManager.saveRoles(roles);
            this.applyUserRolePermissions();
        }
    },

    toggleUserActive(userId, active) {
        let users = DataManager.getUsers();
        const u = users.find(usr => usr.id === userId);
        if (u) {
            u.active = active;
            DataManager.saveUsers(users);
            this.renderUsersSettingsTable();
        }
    },

    renderUserStaffRuleCheckboxes(selectedAllowed = [], selectedBlocked = []) {
        const container = document.getElementById('staffRuleModulesContainer');
        if (!container) return;

        const options = [
            { key: 'pos', label: 'POS' },
            { key: 'inventory', label: 'Inventory' },
            { key: 'recharge', label: 'MFS / Recharge' },
            { key: 'dues', label: 'Dues' },
            { key: 'repair', label: 'Repair' },
            { key: 'tradein', label: 'Trade-in' },
            { key: 'reports', label: 'Reports' },
            { key: 'settings', label: 'Settings' }
        ];

        const allowedSet = new Set(selectedAllowed || []);
        const blockedSet = new Set(selectedBlocked || []);

        container.innerHTML = `
            <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:0.5rem; margin-top:0.5rem;">
                ${options.map(option => `
                    <label style="display:flex; align-items:center; gap:0.5rem; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.45rem 0.6rem; background:var(--bg-card);">
                        <input type="checkbox" class="staff-rule-allow-mod" value="${option.key}" ${allowedSet.has(option.key) ? 'checked' : ''}>
                        <span style="font-size:0.78rem; font-weight:600;">${option.label}</span>
                    </label>
                `).join('')}
            </div>
            <div style="margin-top:0.75rem;">
                <label style="font-size:0.78rem; font-weight:700; color:var(--accent-rose);">Block modules for this user</label>
                <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(130px,1fr)); gap:0.5rem; margin-top:0.35rem;">
                    ${options.map(option => `
                        <label style="display:flex; align-items:center; gap:0.5rem; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:0.45rem 0.6rem; background:var(--bg-card);">
                            <input type="checkbox" class="staff-rule-block-mod" value="${option.key}" ${blockedSet.has(option.key) ? 'checked' : ''}>
                            <span style="font-size:0.78rem; font-weight:600;">${option.label}</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
    },

    showAddUserForm(targetTenantId = null) {
        const modal = document.getElementById('staffUserEditModal');
        const box = document.getElementById('userEditFormBox');

        const roles = DataManager.getRoles();
        const roleSel = document.getElementById('usrFormRole');
        if (roleSel) {
            roleSel.innerHTML = roles
                .filter(r => r.id !== 'role-superadmin')
                .map(r => `<option value="${r.id}">${r.labelBn || r.name}</option>`).join('');
        }

        const tenantSel = document.getElementById('usrFormTenant');
        if (tenantSel) {
            const tenants = DataManager.getSaaSTenants();
            if (!tenants.length) {
                alert('দোকান/টেন্যান্ট আগে তৈরি করুন তারপর স্টাফ ইউজারকে লিংক করুন।');
                return;
            }
            tenantSel.innerHTML = tenants.map(t => `<option value="${t.id}">${t.shopName}</option>`).join('');
            const selId = targetTenantId || this.saSelectedTenantId || DataManager.getCurrentTenantId();
            tenantSel.value = tenants.some(t => t.id === selId) ? selId : tenants[0].id;
        }

        this.renderUserStaffRuleCheckboxes(['pos', 'inventory', 'recharge', 'dues', 'repair', 'tradein', 'reports', 'settings'], []);

        document.getElementById('usrFormId').value = '';
        document.getElementById('usrFormUsername').value = '';
        document.getElementById('usrFormName').value = '';
        document.getElementById('usrFormPin').value = '1234';
        document.getElementById('usrFormPhone').value = '';
        
        const titleModal = document.getElementById('staffUserFormModalTitle');
        if (titleModal) titleModal.innerHTML = '<i class="fa-solid fa-user-plus color-cyan"></i> নতুন স্টাফ / কর্মচারী একাউন্ট যোগ করুন';
        const titleBox = document.getElementById('userFormTitle');
        if (titleBox) titleBox.innerHTML = '<i class="fa-solid fa-user-plus"></i> নতুন স্টাফ ইউজার যোগ করুন';

        if (modal) modal.classList.add('active');
        if (box) box.style.display = 'block';
        document.getElementById('usrFormUsername').focus();
    },

    hideUserForm() {
        const modal = document.getElementById('staffUserEditModal');
        if (modal) modal.classList.remove('active');
        const box = document.getElementById('userEditFormBox');
        if (box) box.style.display = 'none';
    },

    editUser(userId) {
        const users = DataManager.getUsers();
        const u = users.find(usr => usr.id === userId);
        if (!u) return;

        const modal = document.getElementById('staffUserEditModal');
        const box = document.getElementById('userEditFormBox');

        const roles = DataManager.getRoles();
        const roleSel = document.getElementById('usrFormRole');
        if (roleSel) {
            roleSel.innerHTML = roles
                .filter(r => r.id !== 'role-superadmin')
                .map(r => `<option value="${r.id}" ${r.id === u.roleId ? 'selected' : ''}>${r.labelBn || r.name}</option>`).join('');
        }

        const tenantSel = document.getElementById('usrFormTenant');
        if (tenantSel) {
            const tenants = DataManager.getSaaSTenants();
            tenantSel.innerHTML = tenants.map(t => `<option value="${t.id}" ${String(u.tenantId || DataManager.getCurrentTenantId()) === String(t.id) ? 'selected' : ''}>${t.shopName}</option>`).join('');
            if (!tenantSel.value && tenants.length) {
                tenantSel.value = tenants[0].id;
            }
        }

        const userRule = DataManager.getUserStaffRule(u.id);
        this.renderUserStaffRuleCheckboxes(userRule.allowedModules || [], userRule.blockedModules || []);

        document.getElementById('usrFormId').value = u.id;
        document.getElementById('usrFormUsername').value = u.username;
        document.getElementById('usrFormName').value = u.name;
        document.getElementById('usrFormPin').value = u.pin;
        document.getElementById('usrFormPhone').value = u.phone || '';

        const titleModal = document.getElementById('staffUserFormModalTitle');
        if (titleModal) titleModal.innerHTML = `<i class="fa-solid fa-user-pen color-cyan"></i> '${u.name}' স্টাফ অ্যাকাউন্ট সম্পাদনা`;
        const titleBox = document.getElementById('userFormTitle');
        if (titleBox) titleBox.innerHTML = '<i class="fa-solid fa-user-pen"></i> স্টাফ অ্যাকাউন্ট সম্পাদনা করুন';

        if (modal) modal.classList.add('active');
        if (box) box.style.display = 'block';
        document.getElementById('usrFormUsername').focus();
        this.validateUsernameUniqueness(document.getElementById('usrFormUsername'));
    },

    validateUsernameUniqueness(inputEl) {
        if (!inputEl) return;
        const val = inputEl.value.trim().toLowerCase();
        const hint = document.getElementById('usrUsernameHint');
        const id = document.getElementById('usrFormId')?.value;

        if (!val) {
            inputEl.style.borderColor = '';
            if (hint) {
                hint.textContent = 'ইউজারনেম অনন্য (Unique) হতে হবে';
                hint.style.color = 'var(--text-muted)';
            }
            return;
        }

        const users = DataManager.getUsers();
        const existing = users.find(u => u.username && u.username.toLowerCase() === val && u.id !== id);

        if (existing) {
            inputEl.style.borderColor = 'var(--accent-rose)';
            if (hint) {
                hint.textContent = `❌ "${val}" ইউজারনেমটি ইতিমধ্যে '${existing.name}' একাউন্টে ব্যবহ্রত হচ্ছে!`;
                hint.style.color = 'var(--accent-rose)';
            }
        } else {
            inputEl.style.borderColor = 'var(--accent-emerald)';
            if (hint) {
                hint.textContent = `✅ "${val}" ইউজারনেমটি অ্যাভেইলএবল (Unique Username)!`;
                hint.style.color = 'var(--accent-emerald)';
            }
        }
    },

    saveUserFromForm() {
        const id = document.getElementById('usrFormId').value;
        const username = document.getElementById('usrFormUsername').value.trim();
        const name = document.getElementById('usrFormName').value.trim();
        const roleId = document.getElementById('usrFormRole').value;
        const pin = document.getElementById('usrFormPin').value.trim();
        const phone = document.getElementById('usrFormPhone').value.trim();
        const tenantId = document.getElementById('usrFormTenant')?.value || DataManager.getCurrentTenantId();
        const allowedModules = Array.from(document.querySelectorAll('.staff-rule-allow-mod:checked')).map(el => el.value);
        const blockedModules = Array.from(document.querySelectorAll('.staff-rule-block-mod:checked')).map(el => el.value);

        if (!username || !name || !pin) {
            alert('ইউজারনেম, নাম এবং চার ডিজিটের PIN আবশ্যক!');
            return;
        }

        if (!tenantId || tenantId === 'default_shop') {
            const tenants = DataManager.getSaaSTenants();
            if (!tenants.length) {
                alert('স্টাফ ইউজারকে লিংক করার জন্য আগে একটি দোকান/টেন্যান্ট তৈরি করুন।');
                return;
            }
        }

        let users = DataManager.getUsers();

        // 1. Strict Case-Insensitive Unique Username Validation Check
        const cleanUsername = username.toLowerCase();
        const existingUser = users.find(u => u.username && u.username.toLowerCase() === cleanUsername && u.id !== id);

        if (existingUser) {
            alert(`⚠️ ইউজারনেম (Username) অনন্য (Unique) হতে হবে!\n\n"${username}" ইউজারনেমটি ইতিমধ্যে '${existingUser.name}' একাউন্টে ব্যবহার করা হচ্ছে। অনুগ্রহ করে একটি ভিন্ন ইউনিক ইউজারনেম টাইপ করুন।`);
            const uInput = document.getElementById('usrFormUsername');
            if (uInput) {
                uInput.focus();
                uInput.style.borderColor = 'var(--accent-rose)';
            }
            return;
        }

        let targetUserId = id;

        if (id) {
            const idx = users.findIndex(u => u.id === id);
            if (idx !== -1) {
                users[idx] = { ...users[idx], username, name, roleId, pin, phone, tenantId };
            }
        } else {
            targetUserId = 'usr-' + Date.now();
            const newUsr = {
                id: targetUserId,
                username: username,
                name: name,
                roleId: roleId,
                pin: pin,
                phone: phone,
                tenantId: tenantId,
                active: true
            };
            users.push(newUsr);
        }

        const rules = DataManager.getStaffRules();
        rules[targetUserId] = {
            userId: targetUserId,
            tenantId,
            allowedModules,
            blockedModules,
            permissionsOverride: {}
        };
        DataManager.saveStaffRules(rules);
        DataManager.saveUsers(users);

        this.hideUserForm();
        this.renderUsersSettingsTable();
        this.renderSelectedTenantStaff();
        this.renderStaffAccessMatrixTable();
        this.applyUserRolePermissions();

        alert(`✅ '${name}' স্টাফ অ্যাকাউন্ট সফলভাবে সংরক্ষণ করা হয়েছে!\n🔑 ইউজারনেম: ${username} | পিন: ${pin}`);
    },

    deleteUser(userId) {
        let users = DataManager.getUsers();
        const u = users.find(usr => usr.id === userId);
        if (u && u.username === 'admin') {
            alert('প্রধান এডমিন মোছা যাবে না!');
            return;
        }

        if (!confirm('আপনি কি নিশ্চিত যে এই স্টাফ ইউজারটি মুছতে চান?')) return;
        users = users.filter(usr => usr.id !== userId);
        DataManager.saveUsers(users);
        this.renderUsersSettingsTable();
    },

    /* Payment Methods Management Methods */
    renderPaymentMethodsSettingsTable() {
        const tbody = document.getElementById('paymentMethodsSettingsTbody');
        if (!tbody) return;

        const methods = DataManager.getPaymentMethods();
        tbody.innerHTML = methods.map(pm => `
            <tr>
                <td>
                    <label style="cursor:pointer; display:inline-flex; align-items:center; gap:6px;">
                        <input type="checkbox" ${pm.enabled ? 'checked' : ''} onchange="App.togglePaymentMethodEnabled('${pm.id}', this.checked)" ${pm.isDefault && pm.name === 'Cash' ? 'disabled' : ''}>
                        <span style="font-size:0.8rem; font-weight:600; color:${pm.enabled ? 'var(--accent-emerald)' : 'var(--text-muted)'};">${pm.enabled ? 'সক্রিয় (Active)' : 'বন্ধ (Disabled)'}</span>
                    </label>
                </td>
                <td>
                    <i class="fa-solid ${pm.icon || 'fa-wallet'}" style="margin-right:6px; color:var(--accent-cyan);"></i>
                    <strong>${pm.labelBn || pm.name}</strong>
                    <small style="color:var(--text-muted); font-family:monospace; margin-left:6px;">(${pm.name})</small>
                </td>
                <td>
                    <input type="text" class="form-control form-control-sm" style="max-width:240px;" placeholder="যেমন: 01911175276 (Personal)" value="${pm.accountNumber || ''}" onchange="App.updatePaymentMethodNumber('${pm.id}', this.value)">
                </td>
                <td style="text-align:right;">
                    ${!pm.isDefault ? `<button class="btn-text-danger btn-xs" onclick="App.deletePaymentMethod('${pm.id}')" title="মুছুন"><i class="fa-solid fa-trash"></i></button>` : '<small style="color:var(--text-muted);">ডিফল্ট</small>'}
                </td>
            </tr>
        `).join('');
    },

    togglePaymentMethodEnabled(id, enabled) {
        if (!this.canManageOwnerOnlySettings()) {
            alert('শুধু দোকান মালিক/শপ অ্যাডমিনই পেমেন্ট মেথড ও MFS অ্যাকাউন্ট সেটিংস পরিচালনা করতে পারবেন।');
            return;
        }

        let methods = DataManager.getPaymentMethods();
        const pm = methods.find(m => m.id === id);
        if (pm) {
            pm.enabled = enabled;
            DataManager.savePaymentMethods(methods);
            this.renderPaymentMethodsSettingsTable();
            this.syncPaymentMethodsUI();
        }
    },

    updatePaymentMethodNumber(id, number) {
        if (!this.canManageOwnerOnlySettings()) {
            alert('শুধু দোকান মালিক/শপ অ্যাডমিনই পেমেন্ট মেথড ও MFS অ্যাকাউন্ট সেটিংস পরিচালনা করতে পারবেন।');
            return;
        }

        let methods = DataManager.getPaymentMethods();
        const pm = methods.find(m => m.id === id);
        if (pm) {
            pm.accountNumber = number.trim();
            DataManager.savePaymentMethods(methods);
            this.syncPaymentMethodsUI();
        }
    },

    showAddPayMethodForm() {
        if (!this.canManageOwnerOnlySettings()) {
            alert('শুধু দোকান মালিক/শপ অ্যাডমিনই পেমেন্ট মেথড ও MFS অ্যাকাউন্ট সেটিংস পরিচালনা করতে পারবেন।');
            return;
        }

        const box = document.getElementById('payMethodEditFormBox');
        if (!box) return;
        document.getElementById('pmFormName').value = '';
        document.getElementById('pmFormLabelBn').value = '';
        document.getElementById('pmFormNumber').value = '';
        box.style.display = 'block';
        document.getElementById('pmFormName').focus();
    },

    hidePayMethodForm() {
        const box = document.getElementById('payMethodEditFormBox');
        if (box) box.style.display = 'none';
    },

    saveCustomPayMethod() {
        if (!this.canManageOwnerOnlySettings()) {
            alert('শুধু দোকান মালিক/শপ অ্যাডমিনই পেমেন্ট মেথড ও MFS অ্যাকাউন্ট সেটিংস পরিচালনা করতে পারবেন।');
            return;
        }

        const name = document.getElementById('pmFormName').value.trim();
        const labelBn = document.getElementById('pmFormLabelBn').value.trim();
        const accountNumber = document.getElementById('pmFormNumber').value.trim();

        if (!name || !labelBn) {
            alert('পেমেন্ট নাম ও বাংলা লেবেল উভয়ই দেওয়া আবশ্যক!');
            return;
        }

        let methods = DataManager.getPaymentMethods();
        const newMethod = {
            id: 'pm-' + Date.now(),
            name: name,
            labelBn: labelBn,
            icon: 'fa-wallet',
            enabled: true,
            isDefault: false,
            accountNumber: accountNumber
        };

        methods.push(newMethod);
        DataManager.savePaymentMethods(methods);
        this.hidePayMethodForm();
        this.renderPaymentMethodsSettingsTable();
        this.syncPaymentMethodsUI();
    },

    deletePaymentMethod(id) {
        if (!this.canManageOwnerOnlySettings()) {
            alert('শুধু দোকান মালিক/শপ অ্যাডমিনই পেমেন্ট মেথড ও MFS অ্যাকাউন্ট সেটিংস পরিচালনা করতে পারবেন।');
            return;
        }

        let methods = DataManager.getPaymentMethods();
        const pm = methods.find(m => m.id === id);
        if (pm && pm.isDefault) {
            alert('ডিফল্ট পেমেন্ট মেথড মোছা যাবে না!');
            return;
        }

        if (!confirm('আপনি কি নিশ্চিত যে এই পেমেন্ট মেথডটি মুছতে চান?')) return;
        methods = methods.filter(m => m.id !== id);
        DataManager.savePaymentMethods(methods);
        this.renderPaymentMethodsSettingsTable();
        this.syncPaymentMethodsUI();
    },

    syncPaymentMethodsUI() {
        const methods = DataManager.getPaymentMethods();
        const enabledMethods = methods.filter(m => m.enabled);

        // Render POS Checkout Radio Group (.payment-method-group)
        const payGroup = document.querySelector('.payment-method-group');
        if (payGroup) {
            payGroup.innerHTML = enabledMethods.map((pm, idx) => `
                <label class="pay-method ${idx === 0 ? 'active' : ''}">
                    <input type="radio" name="payMethod" value="${pm.name}" ${idx === 0 ? 'checked' : ''}>
                    <i class="fa-solid ${pm.icon || 'fa-wallet'}"></i> <span>${pm.labelBn || pm.name}</span>
                </label>
            `).join('');

            // Re-bind POS radio group click events
            if (window.PosEngine && window.PosEngine.bindPaymentMethodRadioEvents) {
                window.PosEngine.bindPaymentMethodRadioEvents();
            }
        }
    },

    /* Dynamic Category Settings & Customization Methods */
    renderCategorySettingsTable() {
        const tbody = document.getElementById('categorySettingsTbody');
        if (!tbody) return;

        const categories = DataManager.getCategories();
        tbody.innerHTML = categories.map(cat => `
            <tr>
                <td><i class="fa-solid ${cat.icon || 'fa-tag'}" style="font-size:1.1rem; color:var(--accent-cyan);"></i></td>
                <td><strong>${cat.titleBn || cat.name}</strong></td>
                <td><span class="badge badge-telecom">${cat.name}</span></td>
                <td style="text-align:right;">
                    <button class="btn btn-outline btn-xs" onclick="App.editCategory('${cat.id}')" title="সম্পাদনা"><i class="fa-solid fa-pen"></i></button>
                    ${!cat.isDefault ? `<button class="btn-text-danger btn-xs" onclick="App.deleteCategory('${cat.id}')" style="margin-left:6px;" title="মুছুন"><i class="fa-solid fa-trash"></i></button>` : '<small style="color:var(--text-muted); margin-left:6px;">ডিফল্ট</small>'}
                </td>
            </tr>
        `).join('');
    },

    showAddCategoryForm() {
        if (!document.getElementById('categoryEditFormBox')) return;
        document.getElementById('catFormId').value = '';
        document.getElementById('catFormName').value = '';
        document.getElementById('catFormTitleBn').value = '';
        document.getElementById('catFormIcon').value = 'fa-tag';
        document.getElementById('catFormTitle').innerHTML = '<i class="fa-solid fa-folder-plus"></i> নতুন ক্যাটাগরি তৈরি করুন';
        document.getElementById('categoryEditFormBox').style.display = 'block';
        document.getElementById('catFormName').focus();
    },

    hideCategoryForm() {
        if (document.getElementById('categoryEditFormBox')) {
            document.getElementById('categoryEditFormBox').style.display = 'none';
        }
    },

    editCategory(id) {
        const categories = DataManager.getCategories();
        const cat = categories.find(c => c.id === id);
        if (!cat) return;

        document.getElementById('catFormId').value = cat.id;
        document.getElementById('catFormName').value = cat.name;
        document.getElementById('catFormTitleBn').value = cat.titleBn || cat.name;
        document.getElementById('catFormIcon').value = cat.icon || 'fa-tag';
        document.getElementById('catFormTitle').innerHTML = '<i class="fa-solid fa-pen-to-square"></i> ক্যাটাগরি সম্পাদনা করুন';
        document.getElementById('categoryEditFormBox').style.display = 'block';
        document.getElementById('catFormName').focus();
    },

    saveCategoryFromForm() {
        const id = document.getElementById('catFormId').value;
        const name = document.getElementById('catFormName').value.trim();
        const titleBn = document.getElementById('catFormTitleBn').value.trim();
        const icon = document.getElementById('catFormIcon').value;

        if (!name || !titleBn) {
            alert('ক্যাটাগরি কোড ও বাংলা নাম দুটোই আবশ্যক!');
            return;
        }

        let categories = DataManager.getCategories();

        if (id) {
            // Edit existing
            const index = categories.findIndex(c => c.id === id);
            if (index !== -1) {
                categories[index] = { ...categories[index], name, titleBn, icon };
            }
        } else {
            // Add new
            const newCat = {
                id: 'cat-' + Date.now(),
                name: name,
                titleBn: titleBn,
                icon: icon,
                isDefault: false
            };
            categories.push(newCat);
        }

        DataManager.saveCategories(categories);
        this.hideCategoryForm();
        this.renderCategorySettingsTable();
        this.syncCategoryDropdownsAndTabs();
    },

    deleteCategory(id) {
        let categories = DataManager.getCategories();
        const target = categories.find(c => c.id === id);
        if (target && target.isDefault) {
            alert('ডিফল্ট সিস্টেমে থাকা ক্যাটাগরি মোছা যাবে না!');
            return;
        }
        if (!confirm('আপনি কি নিশ্চিত যে এই ক্যাটাগরি মুছে ফেলতে চান?')) return;

        categories = categories.filter(c => c.id !== id);
        DataManager.saveCategories(categories);
        this.renderCategorySettingsTable();
        this.syncCategoryDropdownsAndTabs();
    },

    syncCategoryDropdownsAndTabs() {
        const categories = DataManager.getCategories();

        // 1. Inventory Filter Category Select (#invCategorySelect)
        const invCatSel = document.getElementById('invCategorySelect');
        if (invCatSel) {
            const currentVal = invCatSel.value || 'all';
            let optionsHtml = `<option value="all" data-i18n="catAll">সকল ক্যাটাগরি</option>`;
            optionsHtml += categories.map(c => `<option value="${c.name}">${c.titleBn || c.name}</option>`).join('');
            invCatSel.innerHTML = optionsHtml;
            invCatSel.value = currentVal;
        }

        // 2. New Product Modal Category Select (#newProdCat)
        const newProdCat = document.getElementById('newProdCat');
        if (newProdCat) {
            let optionsHtml = categories.map(c => `<option value="${c.name}">${c.titleBn || c.name}</option>`).join('');
            newProdCat.innerHTML = optionsHtml;
            if (categories.length > 0) {
                newProdCat.value = categories[0].name;
            }
        }

        // 3. POS Category Pills (#posCategoryPills)
        const posPills = document.getElementById('posCategoryPills') || document.getElementById('posCategoryTabs');
        if (posPills) {
            let pillsHtml = `<button class="pill active" data-cat="all"><i class="fa-solid fa-border-all"></i> <span data-i18n="catAll">সব (All)</span></button>`;
            pillsHtml += categories.map(c => `
                <button class="pill" data-cat="${c.name}">
                    <i class="fa-solid ${c.icon || 'fa-tag'}"></i> <span>${c.titleBn || c.name}</span>
                </button>
            `).join('');
            posPills.innerHTML = pillsHtml;

            // Re-bind click events for category pills
            const pills = posPills.querySelectorAll('.pill');
            pills.forEach(pill => {
                pill.addEventListener('click', () => {
                    pills.forEach(p => p.classList.remove('active'));
                    pill.classList.add('active');
                    if (window.PosEngine) {
                        window.PosEngine.selectedCat = pill.dataset.cat;
                        window.PosEngine.renderCatalog();
                    }
                });
            });
        }

        // 4. Re-render Inventory Dynamic Props & Tables
        if (window.PosEngine) window.PosEngine.renderCatalog();
        if (window.InventoryManager) {
            window.InventoryManager.renderInventoryTable();
            if (newProdCat && newProdCat.value) {
                window.InventoryManager.renderDynamicProps(newProdCat.value);
            }
        }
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
        
        // Dynamic Warranty Box: Only show if any item in sale has warranty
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

        const modal = document.getElementById('thermalReceiptModal');
        const paperSelect = document.getElementById('receiptModalPaperSelector');
        const pSize = settings.receiptPaperSize || 'A4';
        if (paperSelect) paperSelect.value = pSize;
        this.changeReceiptPaperSize(pSize);
        this.renderInvoiceQrCode(saleRecord);

        if (modal) modal.classList.add('active');
    },

    changeReceiptPaperSize(paperSize) {
        const modal = document.getElementById('thermalReceiptModal');
        const modalCard = modal?.querySelector('.modal-card');
        const normalizedPaperSize = (paperSize || '80mm').toLowerCase();
        if (modalCard) {
            modalCard.classList.remove('paper-80mm', 'paper-57mm', 'paper-a4', 'paper-a5', 'paper-a5r');
            modalCard.classList.add(`paper-${normalizedPaperSize}`);
        }

        if (modal) {
            modal.classList.toggle('paper-print-a4', normalizedPaperSize === 'a4');
        }

        let printPageStyle = document.getElementById('receiptPrintPageStyle');
        if (!printPageStyle) {
            printPageStyle = document.createElement('style');
            printPageStyle.id = 'receiptPrintPageStyle';
            document.head.appendChild(printPageStyle);
        }
        printPageStyle.textContent = normalizedPaperSize === 'a4'
            ? '@media print { @page { size: A4 portrait; margin: 10mm 12mm; } html, body { height: 100% !important; overflow: hidden !important; } }'
            : '@media print { @page { size: auto; margin: 4mm 6mm; } }';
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
