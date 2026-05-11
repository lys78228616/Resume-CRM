import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'

// Routes
import jobRoutes from './routes/job.routes'
import resumeRoutes from './routes/resume.routes'
import interviewRoutes from './routes/interview.routes'
import calendarRoutes from './routes/calendar.routes'
import statisticsRoutes from './routes/statistics.routes'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

// Middleware
app.use(cors())
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true, limit: '10mb' }))

// Set response charset
app.use((req, res, next) => {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  next()
})

// Static files (for uploaded resumes)
app.use('/uploads', express.static(path.join(__dirname, '../uploads')))

// Routes
app.use('/api/jobs', jobRoutes)
app.use('/api/resumes', resumeRoutes)
app.use('/api/interviews', interviewRoutes)
app.use('/api/calendar', calendarRoutes)
app.use('/api/statistics', statisticsRoutes)

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Resume Trail API is running' })
})

// Error handling
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(500).json({
    error: 'Something went wrong!',
    message: err.message,
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`)
  console.log(`📊 API endpoint: http://localhost:${PORT}/api`)
})
