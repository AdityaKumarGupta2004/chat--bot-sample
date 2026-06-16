// src/api/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'http://localhost:5000/v1', 
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;