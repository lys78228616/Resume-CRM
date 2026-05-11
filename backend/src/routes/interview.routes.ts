import { Router } from 'express'

const router = Router()

// TODO: Implement interview CRUD operations
router.get('/', (req, res) => {
  res.json({ message: 'Get all interviews' })
})

router.post('/', (req, res) => {
  res.json({ message: 'Create interview' })
})

export default router
