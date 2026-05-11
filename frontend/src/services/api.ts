import axios from 'axios'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api'

export const api = axios.create({
  baseURL: API_BASE_URL,
  proxy: false,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 处理未授权
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Job Applications API
export const jobApi = {
  getAll: () => api.get('/jobs'),
  getById: (id: string) => api.get(`/jobs/${id}`),
  create: (data: any) => api.post('/jobs', data),
  update: (id: string, data: any) => api.patch(`/jobs/${id}`, data),
  delete: (id: string) => api.delete(`/jobs/${id}`),
}

// Resume API
export const resumeApi = {
  getAll: () => api.get('/resumes'),
  getById: (id: string) => api.get(`/resumes/${id}`),
  upload: (formData: FormData) =>
    api.post('/resumes/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  delete: (id: string) => api.delete(`/resumes/${id}`),
}

// Interview API
export const interviewApi = {
  getAll: () => api.get('/interviews'),
  getById: (id: string) => api.get(`/interviews/${id}`),
  getByJobId: (jobId: string) => api.get(`/interviews/job/${jobId}`),
  create: (data: any) => api.post('/interviews', data),
  update: (id: string, data: any) => api.patch(`/interviews/${id}`, data),
  delete: (id: string) => api.delete(`/interviews/${id}`),
}

// Calendar API
export const calendarApi = {
  getAll: () => api.get('/calendar'),
  getById: (id: string) => api.get(`/calendar/${id}`),
  create: (data: any) => api.post('/calendar', data),
  update: (id: string, data: any) => api.patch(`/calendar/${id}`, data),
  delete: (id: string) => api.delete(`/calendar/${id}`),
}

// Statistics API
export const statisticsApi = {
  getOverview: () => api.get('/statistics/overview'),
  getChannelStats: () => api.get('/statistics/channels'),
  getStatusDistribution: () => api.get('/statistics/status'),
}
