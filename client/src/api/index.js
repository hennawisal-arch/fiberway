import api from './client';

export const productsApi = {
  list: (category) => api.get('/products', { params: category ? { category } : {} }),
  get: (id) => api.get(`/products/${id}`),
  create: (data) => api.post('/products', data),
  update: (id, data) => api.put(`/products/${id}`, data),
  remove: (id) => api.delete(`/products/${id}`),
};

export const quotesApi = {
  submit: (data) => api.post('/quotes', data),
  list: (params) => api.get('/quotes', { params }),
  byBuyer: (buyerId) => api.get(`/quotes/buyer/${buyerId}`),
  update: (id, data) => api.put(`/quotes/${id}`, data),
};

export const ordersApi = {
  list: (params) => api.get('/orders', { params }),
  byBuyer: (buyerId) => api.get(`/orders/buyer/${buyerId}`),
  get: (id) => api.get(`/orders/${id}`),
  create: (data) => api.post('/orders', data),
  advanceStage: (id, data) => api.put(`/orders/${id}/stage`, data),
  addDocument: (id, data) => api.post(`/orders/${id}/documents`, data),
};

export const messagesApi = {
  thread: (refType, refId) => api.get(`/messages/${refType}/${refId}`),
  send: (data) => api.post('/messages', data),
};

export const usersApi = {
  list: (params) => api.get('/users', { params }),
  me: () => api.get('/users/me'),
  get: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
};

export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
};
