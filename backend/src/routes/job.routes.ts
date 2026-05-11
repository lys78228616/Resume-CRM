import { Router } from 'express'
import {
  getAllJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
} from '../controllers/job.controller'

const router = Router()

router.get('/', getAllJobs)
router.get('/:id', getJobById)
router.post('/', createJob)
router.patch('/:id', updateJob)
router.delete('/:id', deleteJob)

export default router
