import axios from 'axios';

// Create an Axios instance pointing to the Express server API
const API = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to inject JWT token in Request Authorization headers automatically
API.interceptors.request.use(
  (config) => {
    const userInfo = localStorage.getItem('userInfo') 
      ? JSON.parse(localStorage.getItem('userInfo')) 
      : null;
      
    if (userInfo && userInfo.token) {
      config.headers.Authorization = `Bearer ${userInfo.token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- AUTHENTICATION API ENDPOINTS ---
export const loginAPI = async (credentials) => {
  const response = await API.post('/auth/login', credentials);
  return response.data;
};

export const registerAPI = async (userData) => {
  const response = await API.post('/auth/register', userData);
  return response.data;
};

// --- JOB CRUD API ENDPOINTS ---
export const getJobsAPI = async () => {
  const response = await API.get('/jobs');
  return response.data;
};

export const getJobStatsAPI = async () => {
  const response = await API.get('/jobs/stats');
  return response.data;
};

export const createJobAPI = async (jobData) => {
  const response = await API.post('/jobs', jobData);
  return response.data;
};

export const updateJobAPI = async (id, jobData) => {
  const response = await API.put(`/jobs/${id}`, jobData);
  return response.data;
};

export const deleteJobAPI = async (id) => {
  const response = await API.delete(`/jobs/${id}`);
  return response.data;
};

export default API;
