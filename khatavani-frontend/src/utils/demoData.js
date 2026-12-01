export const DEMO_USER = {
  email: 'demo.sharma@khatavani.ai',
  shopName: 'Sharma General & Kirana Store',
  role: 'ROLE_SHOPKEEPER',
  plan: 'ENTERPRISE_COPILOT',
  isDemo: true,
};

export const DEMO_PRODUCTS = [
  { id: 101, name: 'Fortune Sunlite Oil 1L', barcode: '8901234001', unit: 'LITRE', costPrice: 125, sellingPrice: 155, stockQuantity: 4, minThreshold: 8 },
  { id: 102, name: 'India Gate Basmati Rice 5kg', barcode: '8901234002', unit: 'BAG', costPrice: 410, sellingPrice: 495, stockQuantity: 18, minThreshold: 5 },
  { id: 103, name: 'Tata Tea Premium 500g', barcode: '8901234003', unit: 'PACKET', costPrice: 195, sellingPrice: 235, stockQuantity: 3, minThreshold: 6 },
  { id: 104, name: 'Aashirvaad Shudh Chakki Atta 10kg', barcode: '8901234004', unit: 'BAG', costPrice: 380, sellingPrice: 440, stockQuantity: 14, minThreshold: 5 },
  { id: 105, name: 'Amul Taaza Toned Milk 1L', barcode: '8901234005', unit: 'PACK', costPrice: 64, sellingPrice: 72, stockQuantity: 2, minThreshold: 10 },
  { id: 106, name: 'Surf Excel Matic Liquid 1L', barcode: '8901234006', unit: 'BOTTLE', costPrice: 185, sellingPrice: 225, stockQuantity: 11, minThreshold: 4 },
];

export const DEMO_CUSTOMERS = [
  { id: 201, name: 'Ramesh Kumar', phone: '9876501234', email: 'ramesh.demo@example.com', currentDue: 1450, creditLimit: 5000, dueDate: '2026-11-20' },
  { id: 202, name: 'Sunita Verma', phone: '9876505678', email: 'sunita.demo@example.com', currentDue: 820, creditLimit: 3000, dueDate: '2026-11-28' },
  { id: 203, name: 'Vikram Singh', phone: '9876509911', email: 'vikram.demo@example.com', currentDue: 2340, creditLimit: 5000, dueDate: '2026-11-18' },
];

export const DEMO_DASHBOARD = {
  todaySales: 14850.00,
  pendingUdhaar: 4610.00,
  lowStockCount: 3,
  totalSkus: 6,
  todayBillCount: 19,
  avgBasketValue: 781.50,
  stockHealthPercentage: 78.5,
  udhaarCollectionScore: 84.0,
  dailyTrends: [
    { date: '19 Nov', sales: 9200, stockSold: 42, bills: 14 },
    { date: '20 Nov', sales: 11450, stockSold: 51, bills: 17 },
    { date: '21 Nov', sales: 10800, stockSold: 48, bills: 15 },
    { date: '22 Nov', sales: 13900, stockSold: 63, bills: 21 },
    { date: '23 Nov', sales: 12100, stockSold: 55, bills: 18 },
    { date: '24 Nov', sales: 15600, stockSold: 70, bills: 23 },
    { date: '25 Nov', sales: 14850, stockSold: 64, bills: 19 },
  ],
  topProducts: [
    { name: 'India Gate Basmati Rice 5kg', unit: 'BAG', soldQty: 24, revenue: 11880, remainingStock: 18 },
    { name: 'Aashirvaad Atta 10kg', unit: 'BAG', soldQty: 19, revenue: 8360, remainingStock: 14 },
    { name: 'Fortune Sunlite Oil 1L', unit: 'LITRE', soldQty: 38, revenue: 5890, remainingStock: 4 },
  ],
  recentSales: [
    { invoiceNo: 'INV-8842', customerName: 'Walk-in Customer', paymentMode: 'UPI', amount: 650.00, time: '08:45 PM' },
    { invoiceNo: 'INV-8841', customerName: 'Ramesh Kumar', paymentMode: 'UDHAAR', amount: 1450.00, time: '07:30 PM' },
    { invoiceNo: 'INV-8840', customerName: 'Pooja Sharma', paymentMode: 'CASH', amount: 935.00, time: '06:15 PM' },
    { invoiceNo: 'INV-8839', customerName: 'Walk-in Customer', paymentMode: 'UPI', amount: 440.00, time: '05:10 PM' },
  ],
};