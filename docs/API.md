# Resume Trail API 文档

## Base URL
```
http://localhost:4000/api
```

---

## Job Applications (岗位投递)

### 获取所有投递记录
```http
GET /jobs
```

**响应**:
```json
[
  {
    "id": "uuid",
    "companyName": "字节跳动",
    "position": "前端工程师",
    "status": "APPLIED",
    "channel": "BOSS",
    "priority": "P0",
    "appliedAt": "2026-05-11T00:00:00.000Z",
    "updatedAt": "2026-05-11T00:00:00.000Z",
    "salaryRange": "20K-35K",
    "location": "北京",
    "resumeVersion": { ... },
    "interviews": [ ... ]
  }
]
```

### 获取单个投递记录
```http
GET /jobs/:id
```

### 创建投递记录
```http
POST /jobs
Content-Type: application/json

{
  "companyName": "字节跳动",
  "position": "前端工程师",
  "status": "APPLIED",
  "channel": "BOSS",
  "priority": "P0",
  "salaryRange": "20K-35K",
  "location": "北京",
  "jdLink": "https://...",
  "notes": "备注"
}
```

### 更新投递记录
```http
PATCH /jobs/:id
Content-Type: application/json

{
  "status": "FIRST_INTERVIEW",
  "notes": "已安排初面"
}
```

### 删除投递记录
```http
DELETE /jobs/:id
```

---

## Resumes (简历管理)

### 上传简历
```http
POST /resumes/upload
Content-Type: multipart/form-data

{
  "resume": <file>
}
```

---

## Interviews (面试记录)

### 获取所有面试记录
```http
GET /interviews
```

### 创建面试记录
```http
POST /interviews
Content-Type: application/json

{
  "jobApplicationId": "uuid",
  "round": "FIRST",
  "interviewDate": "2026-05-15T10:00:00.000Z",
  "interviewType": "VIDEO",
  "questions": ["问题1", "问题2"],
  "notes": "面试笔记"
}
```

---

## Calendar (日历事件)

### 获取所有日历事件
```http
GET /calendar
```

### 创建日历事件
```http
POST /calendar
Content-Type: application/json

{
  "title": "字节跳动 - 前端一面",
  "type": "INTERVIEW",
  "startDate": "2026-05-15T10:00:00.000Z",
  "endDate": "2026-05-15T11:00:00.000Z",
  "jobApplicationId": "uuid",
  "meetingLink": "https://zoom.us/...",
  "reminderMinutes": 60
}
```

---

## Statistics (数据统计)

### 获取总览数据
```http
GET /statistics/overview
```

**响应**:
```json
{
  "totalApplications": 50,
  "offerCount": 5,
  "rejectedCount": 10,
  "offerRate": 10.0
}
```

---

## Status Codes

- `200` - 成功
- `201` - 创建成功
- `204` - 删除成功
- `400` - 请求参数错误
- `404` - 资源不存在
- `500` - 服务器错误

---

## 数据枚举

### JobStatus (投递状态)
```
TO_APPLY - 待投递
APPLIED - 已投递
RESUME_REVIEW - 简历筛选
ONLINE_ASSESSMENT - 笔试/OA
FIRST_INTERVIEW - 初面
SECOND_INTERVIEW - 复面
FINAL_INTERVIEW - 终面
OFFER - Offer
REJECTED - 已拒绝
WITHDRAWN - 已放弃
```

### JobChannel (投递渠道)
```
OFFICIAL - 官网
BOSS - Boss直聘
ZHIPIN - 智联招聘
LAGOU - 拉勾
LIEPIN - 猎聘
REFERRAL - 内推
LINKEDIN - LinkedIn
OTHER - 其他
```

### Priority (优先级)
```
P0 - 最高
P1 - 高
P2 - 中
P3 - 低
```
