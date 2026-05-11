# 履迹 Resume Trail - 部署指南

## 环境要求

- **Node.js**: 20.x 或更高版本
- **PostgreSQL**: 14.x 或更高版本
- **pnpm**: 推荐使用 pnpm (或 npm/yarn)

## 安装步骤

### 1. 安装 PostgreSQL

#### Windows
1. 下载 PostgreSQL: https://www.postgresql.org/download/windows/
2. 运行安装程序，记住设置的密码
3. 默认端口: 5432

#### macOS
```bash
brew install postgresql@14
brew services start postgresql@14
```

#### Linux
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

### 2. 创建数据库

```bash
# 登录 PostgreSQL
psql -U postgres

# 创建数据库
CREATE DATABASE resume_trail;

# 退出
\q
```

### 3. 克隆项目

```bash
git clone <repository-url>
cd Resume_crm
```

### 4. 安装前端依赖

```bash
cd frontend
npm install
```

### 5. 安装后端依赖

```bash
cd ../backend
npm install
```

### 6. 配置环境变量

在 `backend` 目录下，编辑 `.env` 文件：

```env
PORT=4000
NODE_ENV=development

# 修改为你的数据库连接信息
DATABASE_URL="postgresql://postgres:你的密码@localhost:5432/resume_trail?schema=public"

JWT_SECRET=your_secret_key

UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
```

### 7. 初始化数据库

```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
```

这会创建数据库表结构。

### 8. 启动开发服务器

**终端 1 - 启动后端:**
```bash
cd backend
npm run dev
```
后端将运行在 http://localhost:4000

**终端 2 - 启动前端:**
```bash
cd frontend
npm run dev
```
前端将运行在 http://localhost:3000

### 9. 访问应用

打开浏览器访问: http://localhost:3000

---

## 常见问题

### Q: 数据库连接失败
**A**: 检查以下几点:
1. PostgreSQL 服务是否启动
2. `.env` 中的数据库连接信息是否正确
3. 数据库 `resume_trail` 是否已创建

### Q: Prisma 报错
**A**: 尝试以下命令:
```bash
cd backend
npx prisma generate
npx prisma migrate reset  # 注意：这会清空数据库
npx prisma migrate dev
```

### Q: 端口被占用
**A**: 修改 `.env` 文件中的 `PORT` 值，或终止占用端口的进程

### Q: 前端无法连接后端
**A**: 检查 `frontend/.env.local` 中的 API 地址:
```env
NEXT_PUBLIC_API_URL=http://localhost:4000/api
```

---

## 生产环境部署

### 前端部署 (Vercel)

1. 推送代码到 GitHub
2. 在 Vercel 中导入项目
3. 设置环境变量:
   - `NEXT_PUBLIC_API_URL`: 你的后端 API 地址
4. 部署

### 后端部署 (Railway / Render)

1. 在平台创建新项目
2. 连接 GitHub 仓库
3. 设置环境变量 (参考 `.env.example`)
4. 添加 PostgreSQL 数据库
5. 部署

---

## 开发命令

### 前端
```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 运行生产版本
npm run lint         # 代码检查
```

### 后端
```bash
npm run dev              # 启动开发服务器
npm run build            # 编译 TypeScript
npm run start            # 运行生产版本
npm run prisma:generate  # 生成 Prisma Client
npm run prisma:migrate   # 运行数据库迁移
npm run prisma:studio    # 打开 Prisma Studio (数据库管理界面)
```

---

**如有问题，请查看 [README.md](../README.md) 或提交 Issue**
