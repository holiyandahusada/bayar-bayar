// src/services/api.ts

import axios from 'axios'

// Buat instance Axios dengan konfigurasi kustom
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL, // Contoh baseURL dari API publik
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

// Anda bisa menambahkan interceptor di sini jika perlu
// Contoh: apiClient.interceptors.request.use(...)

export default apiClient
