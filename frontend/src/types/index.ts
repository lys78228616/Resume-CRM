// 投递状态枚举
export enum JobStatus {
  TO_APPLY = 'TO_APPLY',
  APPLIED = 'APPLIED',
  RESUME_REVIEW = 'RESUME_REVIEW',
  ONLINE_ASSESSMENT = 'ONLINE_ASSESSMENT',
  FIRST_INTERVIEW = 'FIRST_INTERVIEW',
  SECOND_INTERVIEW = 'SECOND_INTERVIEW',
  FINAL_INTERVIEW = 'FINAL_INTERVIEW',
  OFFER = 'OFFER',
  REJECTED = 'REJECTED',
  WITHDRAWN = 'WITHDRAWN',
}

// 投递渠道
export enum JobChannel {
  OFFICIAL = 'OFFICIAL',
  BOSS = 'BOSS',
  ZHIPIN = 'ZHIPIN',
  LAGOU = 'LAGOU',
  LIEPIN = 'LIEPIN',
  REFERRAL = 'REFERRAL',
  LINKEDIN = 'LINKEDIN',
  OTHER = 'OTHER',
}

// 优先级
export enum Priority {
  P0 = 'p0', // 最高
  P1 = 'p1', // 高
  P2 = 'p2', // 中
  P3 = 'p3', // 低
}

// 岗位投递记录
export interface JobApplication {
  id: string
  companyName: string
  companyLogo?: string
  position: string
  status: JobStatus
  channel: JobChannel
  priority?: Priority
  appliedAt: Date
  updatedAt: Date
  waitingDays: number
  salaryRange?: string
  location?: string
  jdLink?: string
  tags?: string[]
  resumeVersionId?: string
  notes?: string
}

// 简历版本
export interface ResumeVersion {
  id: string
  name: string
  filename: string
  fileUrl: string
  filePath: string
  fileSize: number
  tags: string[]
  usageCount: number
  isDefault: boolean
  createdAt: Date
  updatedAt: Date
}

// 面试记录
export interface Interview {
  id: string
  jobApplicationId: string
  jobApplication?: JobApplication
  round: 'first' | 'second' | 'final' | 'hr'
  interviewDate: Date
  interviewType: 'onsite' | 'video' | 'phone'
  interviewers?: string[]
  location?: string
  meetingLink?: string
  questions?: string[]
  techRating?: number
  communicationRating?: number
  overallRating?: number
  weaknesses?: string[]
  improvementPlan?: string[]
  notes?: string
  createdAt: Date
  updatedAt: Date
}

// 日历事件
export interface CalendarEvent {
  id: string
  title: string
  type: 'interview' | 'assessment' | 'deadline' | 'other'
  startDate: Date
  endDate?: Date
  allDay?: boolean
  jobApplicationId?: string
  jobApplication?: JobApplication
  interviewId?: string
  location?: string
  meetingLink?: string
  reminderMinutes?: number
  notes?: string
  completed?: boolean
  createdAt: Date
  updatedAt: Date
}

// 统计数据
export interface Statistics {
  totalApplications: number
  resumePassRate: number
  interviewPassRate: number
  offerRate: number
  averageResponseDays: number
  channelStats: {
    channel: JobChannel
    count: number
    passRate: number
  }[]
  statusDistribution: {
    status: JobStatus
    count: number
  }[]
  companyStats: {
    companyName: string
    count: number
  }[]
}
