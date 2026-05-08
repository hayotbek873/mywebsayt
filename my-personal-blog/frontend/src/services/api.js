import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Post services
export const postService = {
  getAll: async (skip = 0, limit = 10) => {
    const response = await api.get(`/posts/?skip=${skip}&limit=${limit}`);
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/posts/${id}`);
    return response.data;
  },
  create: async (postData) => {
    const response = await api.post('/posts/', postData);
    return response.data;
  },
  update: async (id, postData) => {
    const response = await api.put(`/posts/${id}`, postData);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/posts/${id}`);
    return response.data;
  },
};

// Project services
export const projectService = {
  getAll: async (skip = 0, limit = 10) => {
    const response = await api.get(`/projects/?skip=${skip}&limit=${limit}`);
    return response.data;
  },
  getById: async (id) => {
    const response = await api.get(`/projects/${id}`);
    return response.data;
  },
  create: async (projectData) => {
    const response = await api.post('/projects/', projectData);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/projects/${id}`);
    return response.data;
  },
};

// Skill services
export const skillService = {
  getAll: async () => {
    const response = await api.get('/skills/');
    return response.data;
  },
  create: async (skillData) => {
    const response = await api.post('/skills/', skillData);
    return response.data;
  },
  delete: async (id) => {
    const response = await api.delete(`/skills/${id}`);
    return response.data;
  },
};

// Contact services
export const contactService = {
  sendMessage: async (messageData) => {
    const response = await api.post('/contact/', messageData);
    return response.data;
  },
  getAll: async (skip = 0, limit = 10) => {
    const response = await api.get(`/contact/?skip=${skip}&limit=${limit}`);
    return response.data;
  },
};

// About Me services
export const aboutService = {
  get: async () => {
    const response = await api.get('/about');
    return response.data;
  },
  update: async (aboutData) => {
    const response = await api.put('/about', aboutData);
    return response.data;
  },
};

export default api;
