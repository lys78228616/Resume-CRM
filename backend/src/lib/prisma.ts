import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import { Pool } from 'pg'

// 创建 PostgreSQL 连接池，明确指定连接参数
const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'resume_trail',
  user: 'postgres',
  password: 'postgres',
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
  // 确保使用 UTF-8 编码
  client_encoding: 'UTF8',
})

// 创建适配器
const adapter = new PrismaPg(pool)

// 创建 Prisma Client 实例
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter,
    log: ['error', 'warn'],
  })

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
