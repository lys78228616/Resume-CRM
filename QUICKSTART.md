# 🚀 履迹 Resume Trail - 快速启动指南

> 5 分钟启动你的求职管理系统！

---

## ⚡ 快速启动（Windows）

### 方式 1: 使用启动脚本（推荐）

```bash
# 1. 首次使用：运行初始化脚本
setup.bat

# 2. 日常启动：双击运行
start.bat
```

### 方式 2: 手动启动

```bash
# 终端 1 - 后端
cd backend
npm run dev

# 终端 2 - 前端
cd frontend
npm run dev
```

访问: http://localhost:3000

---

## 📋 前置准备检查清单

在运行 `setup.bat` 之前，请确保：

- [ ] ✅ 已安装 Node.js 20+ 
  ```bash
  node --version  # 应显示 v20.x 或更高
  ```

- [ ] ✅ 已安装 PostgreSQL 14+
  ```bash
  psql --version  # 应显示 14.x 或更高
  ```

- [ ] ✅ PostgreSQL 服务已启动
  - Windows: 检查服务管理器中的 "PostgreSQL" 服务
  - 或运行: `pg_ctl status`

- [ ] ✅ 已创建数据库
  ```bash
  # 登录 PostgreSQL
  psql -U postgres
  
  # 创建数据库
  CREATE DATABASE resume_trail;
  
  # 退出
  \q
  ```

---

## 🎯 启动后做什么？

### 1. 访问应用
打开浏览器: http://localhost:3000

你会看到左侧导航栏，包含：
- 📋 看板 - 可视化管理投递进度
- 📊 表格 - 统一查看所有记录
- 📁 简历 - 管理多个简历版本
- 📅 日历 - 面试时间规划
- 📈 数据 - 求职数据分析

### 2. 创建第一个投递记录
1. 点击"看板"或"表格"
2. 点击"+ 添加"按钮
3. 填写公司、岗位信息
4. 开始你的求职管理之旅！

### 3. 查看数据库（可选）
```bash
cd backend
npm run prisma:studio
```
在浏览器中打开 Prisma Studio，可视化管理数据库。

---

## 🔧 常见问题

### ❌ 问题 1: `setup.bat` 运行失败

**错误**: `npm install` 失败
**解决**: 
```bash
# 清理缓存后重试
npm cache clean --force
cd frontend && npm install
cd ../backend && npm install
```

---

### ❌ 问题 2: 数据库连接失败

**错误**: `Error: connect ECONNREFUSED`
**解决**:
1. 确认 PostgreSQL 服务已启动
2. 检查 `backend/.env` 中的连接信息
```env
DATABASE_URL="postgresql://postgres:你的密码@localhost:5432/resume_trail?schema=public"
```

---

### ❌ 问题 3: 端口被占用

**错误**: `Port 3000 is already in use`
**解决**:
```bash
# 方式 1: 终止占用端口的进程
netstat -ano | findstr :3000
taskkill /PID <PID号> /F

# 方式 2: 修改端口
# 前端: frontend/.env.local 添加
PORT=3001

# 后端: backend/.env 修改
PORT=4001
```

---

### ❌ 问题 4: Prisma 迁移失败

**错误**: `Prisma migrate` 报错
**解决**:
```bash
cd backend

# 重置数据库（注意：会清空所有数据）
npm run prisma:migrate reset

# 或重新生成
npx prisma generate
npx prisma db push
```

---

## 📚 下一步

- 📖 阅读 [docs/PRD.md](docs/PRD.md) 了解产品完整功能
- 🔌 查看 [docs/API.md](docs/API.md) API 文档
- 🏗️ 查看 [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) 项目结构
- 🚢 阅读 [docs/SETUP.md](docs/SETUP.md) 部署到生产环境

---

## 💡 开发建议

### VS Code 推荐扩展
- **Prisma**: prisma.prisma
- **Tailwind CSS IntelliSense**: bradlc.vscode-tailwindcss
- **ESLint**: dbaeumer.vscode-eslint
- **TypeScript**: ms-vscode.vscode-typescript-next

### 推荐工作流
```bash
# 终端 1: 后端开发
cd backend
npm run dev

# 终端 2: 前端开发  
cd frontend
npm run dev

# 终端 3: 数据库管理
cd backend
npm run prisma:studio
```

---

## 🎉 开始使用

现在一切就绪！开始管理你的求职流程吧：

1. ✅ 记录每一次投递
2. ✅ 追踪面试进度
3. ✅ 复盘面试表现
4. ✅ 数据驱动决策

**让每一次求职都有迹可循** 🚀

---

**需要帮助？**
- 查看文档: [README.md](README.md)
- 报告问题: [GitHub Issues](https://github.com/your-repo/issues)

**祝你求职顺利！找到心仪的工作！** 💼✨
