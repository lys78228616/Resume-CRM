# 履迹 Resume Trail - 项目结构说明

## 📁 目录结构

```
Resume_crm/
├── frontend/                    # Next.js 前端
│   ├── src/
│   │   ├── app/                # App Router 页面
│   │   │   ├── (dashboard)/   # Dashboard 布局组
│   │   │   │   ├── kanban/    # 看板视图
│   │   │   │   ├── table/     # 表格视图
│   │   │   │   ├── resumes/   # 简历管理
│   │   │   │   ├── calendar/  # 日历规划
│   │   │   │   └── analytics/ # 数据大屏
│   │   │   ├── layout.tsx     # 根布局
│   │   │   ├── page.tsx       # 首页（重定向到看板）
│   │   │   └── globals.css    # 全局样式
│   │   ├── components/        # React 组件
│   │   │   ├── ui/           # shadcn/ui 组件
│   │   │   ├── layout/       # 布局组件（侧边栏等）
│   │   │   ├── kanban/       # 看板组件
│   │   │   ├── table/        # 表格组件
│   │   │   ├── calendar/     # 日历组件
│   │   │   └── dashboard/    # 数据大屏组件
│   │   ├── lib/              # 工具函数
│   │   ├── store/            # Zustand 状态管理
│   │   ├── services/         # API 服务
│   │   ├── types/            # TypeScript 类型定义
│   │   └── hooks/            # 自定义 Hooks
│   ├── public/               # 静态资源
│   ├── .env.local            # 前端环境变量
│   └── package.json
│
├── backend/                    # Express 后端
│   ├── src/
│   │   ├── routes/           # API 路由
│   │   │   ├── job.routes.ts
│   │   │   ├── resume.routes.ts
│   │   │   ├── interview.routes.ts
│   │   │   ├── calendar.routes.ts
│   │   │   └── statistics.routes.ts
│   │   ├── controllers/      # 控制器
│   │   ├── services/         # 业务逻辑
│   │   ├── middlewares/      # 中间件
│   │   ├── utils/            # 工具函数
│   │   └── index.ts          # 入口文件
│   ├── prisma/
│   │   └── schema.prisma     # 数据库模型定义
│   ├── uploads/              # 简历上传目录
│   ├── .env                  # 后端环境变量
│   └── package.json
│
├── docs/                       # 项目文档
│   ├── PRD.md                # 产品需求文档
│   ├── SETUP.md              # 部署指南
│   ├── API.md                # API 文档
│   └── database/             # 数据库设计文档
│
├── .gitignore
├── README.md                  # 项目说明
├── PROJECT_STRUCTURE.md       # 本文件
├── setup.bat                  # Windows 初始化脚本
└── start.bat                  # Windows 启动脚本
```

---

## 🎯 核心功能模块

### 1. 投递看板 (`/kanban`)
- **组件位置**: `frontend/src/app/(dashboard)/kanban/`
- **功能**: Kanban 看板，拖拽管理投递进度
- **依赖**: `@dnd-kit` (拖拽库)

### 2. 表格视图 (`/table`)
- **组件位置**: `frontend/src/app/(dashboard)/table/`
- **功能**: 表格形式管理所有投递，支持筛选、排序、搜索
- **依赖**: 自定义表格组件 或 使用 `@tanstack/react-table`

### 3. 简历文件舱 (`/resumes`)
- **组件位置**: `frontend/src/app/(dashboard)/resumes/`
- **功能**: 简历版本管理，上传、预览、关联
- **后端**: `backend/src/routes/resume.routes.ts` (文件上传)

### 4. 日历规划 (`/calendar`)
- **组件位置**: `frontend/src/app/(dashboard)/calendar/`
- **功能**: 面试、笔试、DDL 管理
- **依赖**: `@fullcalendar/react` 或类似日历库

### 5. 数据大屏 (`/analytics`)
- **组件位置**: `frontend/src/app/(dashboard)/analytics/`
- **功能**: 数据可视化、统计分析
- **依赖**: `recharts` (图表库)

---

## 🗄️ 数据库设计

### 表结构

1. **job_applications** (岗位投递)
   - 公司、岗位、状态、渠道、优先级
   - 关联简历版本、面试记录

2. **resume_versions** (简历版本)
   - 文件信息、标签、使用次数
   - 一对多关联到投递记录

3. **interviews** (面试记录)
   - 面试轮次、类型、评分
   - 关联投递记录

4. **calendar_events** (日历事件)
   - 事件类型、时间、提醒
   - 关联投递和面试

详细设计见: [prisma/schema.prisma](backend/prisma/schema.prisma)

---

## 🔧 技术栈

### 前端
- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **组件库**: shadcn/ui
- **状态管理**: Zustand
- **HTTP 客户端**: Axios
- **拖拽**: @dnd-kit
- **图表**: Recharts

### 后端
- **运行时**: Node.js 20+
- **框架**: Express
- **语言**: TypeScript
- **ORM**: Prisma
- **数据库**: PostgreSQL
- **文件上传**: Multer

---

## 🚀 开发流程

### 首次启动
```bash
# 1. 初始化（只需运行一次）
setup.bat  # Windows
# 或
./setup.sh  # macOS/Linux

# 2. 启动项目
start.bat  # Windows
# 或
./start.sh  # macOS/Linux
```

### 日常开发
```bash
# 终端 1 - 后端
cd backend
npm run dev

# 终端 2 - 前端
cd frontend
npm run dev
```

### 数据库管理
```bash
# 查看数据库（可视化界面）
cd backend
npm run prisma:studio

# 修改数据库结构后
npm run prisma:migrate
npm run prisma:generate
```

---

## 📦 API 端点

| 模块 | 端点 | 说明 |
|------|------|------|
| 投递 | `/api/jobs` | CRUD 操作 |
| 简历 | `/api/resumes` | 文件上传、管理 |
| 面试 | `/api/interviews` | 面试记录 |
| 日历 | `/api/calendar` | 日历事件 |
| 统计 | `/api/statistics` | 数据分析 |

详细文档: [docs/API.md](docs/API.md)

---

## 🎨 设计原则

1. **克制**: 不堆砌功能，专注核心场景
2. **安静**: 简洁UI，低干扰
3. **长期陪伴**: 数据持久化，完整生命周期支持

参考产品: Linear、Notion、Arc

---

## 📝 开发 TODO

- [ ] 完善看板拖拽功能
- [ ] 实现表格高级筛选
- [ ] 集成日历库
- [ ] 完善数据统计图表
- [ ] 添加简历预览功能
- [ ] 实现数据导入导出
- [ ] 移动端适配
- [ ] 添加快捷键支持
- [ ] 实现暗黑模式

---

**项目创建日期**: 2026-05-11  
**最后更新**: 2026-05-11
