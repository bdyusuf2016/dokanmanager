const fs = require('fs');
const path = require('path');

const elements = {};
const mockDoc = {
    documentElement: {
        style: { setProperty: ()=>{} }
    },
    body: {
        classList: { add: ()=>{}, remove: ()=>{}, toggle: ()=>{}, contains: ()=>false },
        style: {}
    },
    getElementById: (id) => elements[id] || {
        id,
        value: '',
        style: { setProperty: ()=>{}, removeProperty: ()=>{} },
        classList: { add: ()=>{}, remove: ()=>{}, toggle: ()=>{}, contains: ()=>false },
        addEventListener: ()=>{},
        dispatchEvent: ()=>{},
        focus: ()=>{},
        children: [],
        dataset: {},
        querySelectorAll: () => [],
        querySelector: () => null
    },
    querySelectorAll: () => [],
    querySelector: () => null,
    addEventListener: () => {}
};

const mockStorage = {
    data: {},
    getItem(k) { return this.data[k] || null; },
    setItem(k, v) { this.data[k] = String(v); },
    removeItem(k) { delete this.data[k]; }
};

global.window = {
    document: mockDoc,
    localStorage: mockStorage,
    addEventListener: () => {},
    location: { search: '' }
};
global.document = mockDoc;
global.localStorage = mockStorage;
global.navigator = {};
global.Event = class {};

const dataJs = fs.readFileSync(path.join(__dirname, '../js/data.js'), 'utf8');
const appJs = fs.readFileSync(path.join(__dirname, '../js/app.js'), 'utf8');

eval(dataJs);
global.DataManager = window.DataManager;
eval(appJs);
global.App = window.App;

console.log("Testing DataManager.getUsers():", window.DataManager.getUsers().map(u => u.username));
console.log("Testing App.init()...");
try {
    window.App.init();
    console.log("✅ App.init() passed!");
    window.App.performProductionLogin();
    console.log("✅ App.performProductionLogin() passed!");
} catch (e) {
    console.error("❌ Exception during App.init:", e);
}

