import api from './api.js';

export const groupService = {
  getAll: async () => {
    const response = await api.get('/groups');
    return response.data;
  },

  create: async (group) => {
    const response = await api.post('/groups', group);
    return response.data;
  },

  update: async (id, group) => {
    const response = await api.put(`/groups/${id}`, group);
    return response.data;
  },

  delete: async (id) => {
    await api.delete(`/groups/${id}`);
  },
};

