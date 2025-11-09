import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});


api.interceptors.request.use(config => {

    const adminToken = localStorage.getItem('adminToken');
    const sellerToken = localStorage.getItem('sellerToken');
    const customerToken = localStorage.getItem('token');


    const activeToken = adminToken || sellerToken || customerToken;

    if (activeToken) {
        config.headers.Authorization = `Bearer ${activeToken}`;
    }
    return config;
}, error => {
    return Promise.reject(error);
});




export const customerLogin = (email, password) => api.post('/customer/login', { email, password });
export const customerSignup = (data) => api.post('/customer/signup', data);
export const adminLogin = (email, password) => api.post('/admin/login', { email, password });


export const addSeller = (data) => api.post('/seller/register', data);
export const sellerLogin = (formData) => api.post('/seller/login', formData);


export const getPendingSellers = () => api.get('/seller/pending')
export const approveSeller = (id) => api.patch(`/seller/approve/${id}`);


export const getAllProducts = () => api.get('/product');


export const getSellerProductsAPI = () => api.get('/product/seller');

export const addProduct = (data) => api.post('/product', data);
export const updateProduct = (id, data) => api.put(`/product/${id}`, data);
export const deleteProduct = (id) => api.delete(`/product/${id}`);


export const placeOrder = (product_id) => api.post('/orders/place', { product_id });
export const getCustomerOrders = () => api.get('/orders/my-orders');
export const cancelOrder = (orderId) => api.patch(`/orders/cancel/${orderId}`);

export default api;