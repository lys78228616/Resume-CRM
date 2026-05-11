import { Router } from 'express'
import { prisma } from '../lib/prisma'

const router = Router()

// Get overview statistics
router.get('/overview', async (req, res) => {
  try {
    const totalApplications = await prisma.jobApplication.count()
    const offerCount = await prisma.jobApplication.count({
      where: { status: 'OFFER' }
    })
    const rejectedCount = await prisma.jobApplication.count({
      where: { status: 'REJECTED' }
    })

    res.json({
      totalApplications,
      offerCount,
      rejectedCount,
      offerRate: totalApplications > 0 ? (offerCount / totalApplications) * 100 : 0
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

export default router
