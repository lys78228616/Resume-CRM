import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'

// Create axios instance with no proxy
export const api = axios.create({
  baseURL: API_BASE_URL,
  proxy: false,
  headers: {
    'Content-Type': 'application/json; charset=utf-8',
  },
})

export default api
