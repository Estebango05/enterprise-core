import api from './api.js';

export const userService = {
  getAll: async () => {
    const response = await api.get('/users');
    return response.data;
  },

  create: async (user, password) => {
    const response = await api.post('/users', { ...user, password });
    return response.data;
  },

  update: async (id, user, password) => {
    const response = await api.put(`/users/${id}`, { ...user, ...(password && { password }) });
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/users/${id}`);
  },

  inactivate: async (id) => {
    await api.patch(`/users/${id}/inactivate`);
  },
};

