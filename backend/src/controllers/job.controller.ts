import { Request, Response } from 'express'
import { prisma } from '../lib/prisma'

export const getAllJobs = async (req: Request, res: Response) => {
  try {
    const jobs = await prisma.jobApplication.findMany({
      include: {
        resumeVersion: true,
        interviews: true,
      },
      orderBy: {
        updatedAt: 'desc',
      },
    })
    res.json(jobs)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const getJobById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const job = await prisma.jobApplication.findUnique({
      where: { id },
      include: {
        resumeVersion: true,
        interviews: true,
        calendarEvents: true,
      },
    })

    if (!job) {
      return res.status(404).json({ error: 'Job application not found' })
    }

    res.json(job)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const createJob = async (req: Request, res: Response) => {
  try {
    const job = await prisma.jobApplication.create({
      data: req.body,
      include: {
        resumeVersion: true,
      },
    })
    res.status(201).json(job)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const updateJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    // 过滤掉不能更新的字段（关系字段和自动生成的字段）
    const {
      id: _id,
      resumeVersion,
      interviews,
      calendarEvents,
      appliedAt,
      createdAt,
      ...updateData
    } = req.body

    const job = await prisma.jobApplication.update({
      where: { id },
      data: updateData,
      include: {
        resumeVersion: true,
      },
    })
    res.json(job)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}

export const deleteJob = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    await prisma.jobApplication.delete({
      where: { id },
    })
    res.status(204).send()
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
}
