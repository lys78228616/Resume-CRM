# 履迹 Resume Trail

> 让求职更有迹可循

一个专为求职者设计的 CRM 系统，帮助你系统化管理求职全流程。

## ✨ 核心功能

- 📋 **投递看板**: Kanban 式可视化管理投递进度
- 📊 **表格视图**: 多维度统一管理所有投递记录
- 📁 **简历文件舱**: 多版本简历管理与快速复用
- 📅 **日历规划**: 面试、笔试、DDL 统一管理
- 📝 **复盘记录**: 记录每次面试表现，系统化自我提升
- 📈 **数据大屏**: 全方位数据分析，回看求职全过程

## 🛠️ 技术栈

### 前端
- **框架**: Next.js 14 (App Router)
- **UI**: Tailwind CSS + shadcn/ui
- **状态管理**: Zustand
- **拖拽**: @dnd-kit
- **日历**: FullCalendar
- **图表**: Recharts
- **编辑器**: Tiptap

### 后端
- **运行时**: Node.js 20+
- **框架**: Express
- **数据库**: PostgreSQL
- **ORM**: Prisma
- **认证**: JWT

## 🚀 快速开始

### 前置要求
- Node.js 20+
- PostgreSQL 14+
- pnpm (推荐) 或 npm

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd Resume_crm
```

2. **安装前端依赖**
```bash
cd frontend
pnpm install
```

3. **安装后端依赖**
```bash
cd ../backend
pnpm install
```

4. **配置环境变量**
```bash
# 在 backend 目录下创建 .env 文件
cp .env.example .env
# 编辑 .env 配置数据库连接
```

5. **初始化数据库**
```bash
cd backend
pnpm prisma migrate dev
```

6. **启动开发服务器**

终端 1 - 后端:
```bash
cd backend
pnpm dev
```

终端 2 - 前端:
```bash
cd frontend
pnpm dev
```

7. **访问应用**
- 前端: http://localhost:3000
- 后端 API: http://localhost:4000

## 📁 项目结构

```
Resume_crm/
├── frontend/               # Next.js 前端
│   ├── src/
│   │   ├── app/           # App Router 页面
│   │   ├── components/    # React 组件
│   │   ├── lib/           # 工具函数
│   │   └── store/         # 状态管理
│   └── public/            # 静态资源
├── backend/               # Express 后端
│   ├── src/
│   │   ├── routes/        # API 路由
│   │   ├── controllers/   # 控制器
│   │   ├── services/      # 业务逻辑
│   │   └── prisma/        # 数据库配置
│   └── uploads/           # 文件上传目录
└── docs/                  # 项目文档
    ├── PRD.md            # 产品需求文档
    ├── api/              # API 文档
    └── database/         # 数据库设计文档
```

## 🎯 开发路线图

### Phase 1: MVP 核心功能 (已完成)
- [x] 项目初始化
- [ ] 投递看板基础版
- [ ] 表格视图 CRUD
- [ ] 简历文件上传

### Phase 2: 增强功能 (进行中)
- [ ] 日历规划
- [ ] 复盘记录
- [ ] 数据统计大屏

### Phase 3: 优化迭代
- [ ] 快捷键系统
- [ ] 数据导入导出
- [ ] 移动端适配
- [ ] 性能优化

## 📝 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

**让每一次求职都有迹可循** 🚀
