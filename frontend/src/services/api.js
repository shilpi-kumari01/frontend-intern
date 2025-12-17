import axios from 'axios'

const API = axios.create({ baseURL: 'http://localhost:5000/api' })

API.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

API.interceptors.response.use(
  res => ({ ok: true, data: res.data, status: res.status }),
  err => ({ ok: false, error: err.response?.data || err.message, status: err.response?.status })
)

export default API
