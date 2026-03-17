import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080',
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('vault_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('vault_token')
      localStorage.removeItem('vault_user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth
export const register = (data) => api.post('/api/auth/register', data)
export const login = (data) => api.post('/api/auth/login', data)

// Dashboard
export const getDashboard = () => api.get('/api/dashboard')

// Documents
export const getDocuments = () => api.get('/api/documents')
export const uploadDocument = (formData) => api.post('/api/documents', formData)
export const updateDocument = (id, params) => api.put(`/api/documents/${id}`, null, { params })
export const deleteDocument = (id) => api.delete(`/api/documents/${id}`)

// Clothing Sizes
export const getClothingSize = () => api.get('/api/clothing-sizes')
export const saveClothingSize = (data) => api.post('/api/clothing-sizes', data)

// Notes
export const getNotes = () => api.get('/api/notes')
export const createNote = (data) => api.post('/api/notes', data)
export const updateNote = (id, data) => api.put(`/api/notes/${id}`, data)
export const deleteNote = (id) => api.delete(`/api/notes/${id}`)

// Personal Info
export const getPersonalInfo = () => api.get('/api/personal-info')
export const createPersonalInfo = (data) => api.post('/api/personal-info', data)
export const updatePersonalInfo = (id, data) => api.put(`/api/personal-info/${id}`, data)
export const deletePersonalInfo = (id) => api.delete(`/api/personal-info/${id}`)

// Reminders
export const getReminders = () => api.get('/api/reminders')
export const createReminder = (data) => api.post('/api/reminders', data)
export const updateReminder = (id, data) => api.put(`/api/reminders/${id}`, data)
export const deleteReminder = (id) => api.delete(`/api/reminders/${id}`)

// Profile
export const getProfile = () => api.get('/api/profile')
export const updateProfile = (data) => api.put('/api/profile', data)

export default api
