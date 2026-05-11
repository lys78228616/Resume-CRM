import { create } from 'zustand'
import { JobApplication, JobStatus } from '@/types'

interface JobStore {
  jobs: JobApplication[]
  filteredJobs: JobApplication[]
  filters: {
    status?: JobStatus[]
    channel?: string[]
    priority?: string[]
    search?: string
  }
  setJobs: (jobs: JobApplication[]) => void
  addJob: (job: JobApplication) => void
  updateJob: (id: string, updates: Partial<JobApplication>) => void
  deleteJob: (id: string) => void
  setFilters: (filters: JobStore['filters']) => void
  applyFilters: () => void
}

export const useJobStore = create<JobStore>((set, get) => ({
  jobs: [],
  filteredJobs: [],
  filters: {},

  setJobs: (jobs) => {
    set({ jobs, filteredJobs: jobs })
  },

  addJob: (job) => {
    set((state) => {
      const newJobs = [...state.jobs, job]
      return { jobs: newJobs, filteredJobs: newJobs }
    })
  },

  updateJob: (id, updates) => {
    set((state) => {
      const newJobs = state.jobs.map((job) =>
        job.id === id ? { ...job, ...updates, updatedAt: new Date() } : job
      )
      return { jobs: newJobs, filteredJobs: newJobs }
    })
  },

  deleteJob: (id) => {
    set((state) => {
      const newJobs = state.jobs.filter((job) => job.id !== id)
      return { jobs: newJobs, filteredJobs: newJobs }
    })
  },

  setFilters: (filters) => {
    set({ filters })
    get().applyFilters()
  },

  applyFilters: () => {
    const { jobs, filters } = get()
    let filtered = [...jobs]

    // 按状态筛选
    if (filters.status && filters.status.length > 0) {
      filtered = filtered.filter((job) => filters.status?.includes(job.status))
    }

    // 按渠道筛选
    if (filters.channel && filters.channel.length > 0) {
      filtered = filtered.filter((job) => filters.channel?.includes(job.channel))
    }

    // 按优先级筛选
    if (filters.priority && filters.priority.length > 0) {
      filtered = filtered.filter((job) =>
        job.priority && filters.priority?.includes(job.priority)
      )
    }

    // 搜索
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(
        (job) =>
          job.companyName.toLowerCase().includes(searchLower) ||
          job.position.toLowerCase().includes(searchLower)
      )
    }

    set({ filteredJobs: filtered })
  },
}))
