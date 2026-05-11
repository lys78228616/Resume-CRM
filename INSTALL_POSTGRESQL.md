# PostgreSQL 安装指南 (Windows)

## 📥 下载和安装

### 步骤 1: 下载 PostgreSQL

访问官网下载页面：
**https://www.postgresql.org/download/windows/**

或直接下载 EnterpriseDB 安装包：
**https://www.enterprisedb.com/downloads/postgres-postgresql-downloads**

推荐版本：**PostgreSQL 14** 或更高版本

---

### 步骤 2: 运行安装程序

1. **双击下载的 `.exe` 文件**

2. **安装向导**
   - 点击 "Next" 开始安装
   - 选择安装目录（默认即可）：`C:\Program Files\PostgreSQL\14`
   - 选择组件（全部勾选）：
     - ✅ PostgreSQL Server
     - ✅ pgAdmin 4 (图形化管理工具)
     - ✅ Stack Builder
     - ✅ Command Line Tools

3. **设置数据目录**
   - 默认：`C:\Program Files\PostgreSQL\14\data`
   - 点击 "Next"

4. **设置超级用户密码** ⚠️ **重要！**
   - 用户名默认是：`postgres`
   - 输入密码（例如：`postgres` 或你自己的密码）
   - **请记住这个密码！后面会用到！**

5. **设置端口**
   - 默认端口：`5432`
   - 保持默认即可

6. **选择地区**
   - 选择 `Chinese, China` 或 `Default locale`

7. **完成安装**
   - 点击 "Next" → "Next" → "Finish"
   - 取消勾选 "Launch Stack Builder at exit"（不需要）

---

### 步骤 3: 验证安装

打开 **命令提示符** 或 **PowerShell**：

```bash
# 检查版本
psql --version
```

**如果显示版本号，说明安装成功！**

**如果提示 "命令不存在"，需要添加环境变量：**

1. 右键 "此电脑" → "属性" → "高级系统设置" → "环境变量"
2. 在 "系统变量" 的 `Path` 中添加：
   ```
   C:\Program Files\PostgreSQL\14\bin
   ```
3. 点击 "确定"，重启命令提示符

---

### 步骤 4: 创建数据库

打开 **命令提示符** 或 **PowerShell**：

```bash
# 登录 PostgreSQL（输入你设置的密码）
psql -U postgres

# 在 PostgreSQL 命令行中执行：
CREATE DATABASE resume_trail;

# 查看数据库列表
\l

# 退出
\q
```

---

## ✅ 安装完成检查清单

- [ ] PostgreSQL 已安装
- [ ] `psql --version` 显示版本号
- [ ] 已创建数据库 `resume_trail`
- [ ] 记住了超级用户密码（默认用户名：`postgres`）

---

## 🔧 常见问题

### Q1: 命令提示符找不到 `psql` 命令？
**A**: 需要将 PostgreSQL 的 `bin` 目录添加到系统环境变量 `Path` 中。

路径通常是：
```
C:\Program Files\PostgreSQL\14\bin
C:\Program Files\PostgreSQL\15\bin
C:\Program Files\PostgreSQL\16\bin
```

### Q2: 忘记了 PostgreSQL 密码？
**A**: 可以重置密码：
1. 找到 `pg_hba.conf` 文件（通常在 `C:\Program Files\PostgreSQL\14\data\`）
2. 将 `md5` 改为 `trust`
3. 重启 PostgreSQL 服务
4. 用 `ALTER USER postgres PASSWORD 'new_password';` 修改密码
5. 将 `trust` 改回 `md5`
6. 再次重启服务

### Q3: PostgreSQL 服务没有启动？
**A**: 
```bash
# Windows 服务管理
services.msc

# 找到 "postgresql-x64-14" 服务，点击启动
```

或使用命令行：
```bash
# 启动服务
net start postgresql-x64-14

# 停止服务
net stop postgresql-x64-14
```

---

## 📚 图形化管理工具 (可选)

安装 PostgreSQL 时会自动安装 **pgAdmin 4**，这是一个图形化数据库管理工具。

启动方式：
- 开始菜单 → PostgreSQL 14 → pgAdmin 4

或者使用 Prisma Studio（项目自带）：
```bash
cd backend
npm run prisma:studio
```

---

## ➡️ 下一步

安装完成后，告诉我：
1. ✅ PostgreSQL 已安装
2. ✅ 数据库 `resume_trail` 已创建
3. ✅ 记住了密码

然后我会继续帮你部署项目！
