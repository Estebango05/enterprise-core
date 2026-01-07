import api from './api.js';

export const permissionService = {
  getAll: async () => {
    const response = await api.get('/permissions');
    return response.data;
  },

  create: async (permission) => {
    const response = await api.post('/permissions', permission);
    return response.data;
  },

  update: async (id, permission) => {
    const response = await api.put(`/permissions/${id}`, permission);
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/permissions/${id}`);
  },
};

