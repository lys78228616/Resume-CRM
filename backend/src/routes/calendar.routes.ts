import { Router } from 'express'

const router = Router()

// TODO: Implement calendar CRUD operations
router.get('/', (req, res) => {
  res.json({ message: 'Get all calendar events' })
})

router.post('/', (req, res) => {
  res.json({ message: 'Create calendar event' })
})

export default router
