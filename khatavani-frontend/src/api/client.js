import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auto attach JWT Token from local storage
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('khatavani_token') || localStorage.getItem('khatavani_jwt');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Silent auth warning (page ko auto-reload karne se rokein)
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && (error.response.status === 401 || error.response.status === 403)) {
      console.warn('API Auth Warning:', error.config?.url, error.response?.status);
    }
    return Promise.reject(error);
  }
);

export const api = {
  // 1. Auth APIs (Including Real Backend Auto-Seeded Demo Login)
  login: (data) => client.post('/api/auth/login', data),
  register: (data) => client.post('/api/auth/register', data),
  demoLogin: () => client.post('/api/auth/demo-login'),
  forgotPassword: (email) => client.post('/api/auth/forgot-password', { email }),
  resetPassword: (data) => client.post('/api/auth/reset-password', data),

  // 2. Inventory & Product APIs
  getProducts: () => client.get('/products'),
  getLowStock: () => client.get('/products/low-stock'),
  addProduct: (product) => client.post('/products/add-products', product),
  updateProduct: (id, product) => client.put(`/products/${id}`, product),
  deleteProduct: (id) => client.delete(`/products/${id}`),

  // 3. Dashboard Metrics & Overview
  getDashboardStats: () => client.get('/api/dashboard/stats'),
  getDashboardOverview: (days = 7) => client.get(`/api/dashboard/overview?days=${days}`),

  // 4. Sales & Billing Counter + Invoice History
  createSale: (saleData) => client.post('/api/sales/create', saleData),
  getAllSales: () => client.get('/api/sales'),

  // 5. Udhaar Khata / Customers
  getCustomers: () => client.get('/api/customers'),
  addCustomer: (customer) => client.post('/api/customers/add', customer),
  receivePayment: (data) => client.post('/api/customers/receive-payment', data),
  getCustomerLedger: (id) => client.get(`/api/customers/${id}/ledger`),
  sendInstantReminder: (id) => client.post(`/api/customers/${id}/send-reminder`),
  triggerAutoCronJob: () => client.post('/api/customers/trigger-reminders'),

  // 6. Store Settings
  getStoreSettings: () => client.get('/api/settings'),
  updateStoreSettings: (data) => client.put('/api/settings', data),

  // 7. Spring AI Copilot (With Language Preference: HINGLISH | ENGLISH | HINDI)
  askAi: (query, lang = 'HINGLISH') =>
    client.get('/api/ai/chat', { params: { query, lang } }),
};

export default client;