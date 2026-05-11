'use client'

import { useEffect, useState } from 'react'
import { jobApi } from '@/services/api'
import { JobApplication, JobStatus, JobChannel } from '@/types'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Plus, Edit2, Trash2, Search, X } from 'lucide-react'

const statusLabels: Record<JobStatus, string> = {
  [JobStatus.TO_APPLY]: '待投递',
  [JobStatus.APPLIED]: '已投递',
  [JobStatus.RESUME_REVIEW]: '简历筛选',
  [JobStatus.ONLINE_ASSESSMENT]: '笔试/OA',
  [JobStatus.FIRST_INTERVIEW]: '初面',
  [JobStatus.SECOND_INTERVIEW]: '复面',
  [JobStatus.FINAL_INTERVIEW]: '终面',
  [JobStatus.OFFER]: 'Offer',
  [JobStatus.REJECTED]: '已拒绝',
  [JobStatus.WITHDRAWN]: '已放弃',
}

const statusColors: Record<JobStatus, { bg: string; text: string }> = {
  [JobStatus.TO_APPLY]: { bg: '#dbeafe', text: '#1e40af' },
  [JobStatus.APPLIED]: { bg: '#e0e7ff', text: '#4338ca' },
  [JobStatus.RESUME_REVIEW]: { bg: '#fef3c7', text: '#92400e' },
  [JobStatus.ONLINE_ASSESSMENT]: { bg: '#fed7aa', text: '#9a3412' },
  [JobStatus.FIRST_INTERVIEW]: { bg: '#e9d5ff', text: '#7e22ce' },
  [JobStatus.SECOND_INTERVIEW]: { bg: '#ddd6fe', text: '#6b21a8' },
  [JobStatus.FINAL_INTERVIEW]: { bg: '#fbcfe8', text: '#9f1239' },
  [JobStatus.OFFER]: { bg: '#d1fae5', text: '#065f46' },
  [JobStatus.REJECTED]: { bg: '#fee2e2', text: '#991b1b' },
  [JobStatus.WITHDRAWN]: { bg: '#f3f4f6', text: '#4b5563' },
}

const channelLabels: Record<JobChannel, string> = {
  [JobChannel.OFFICIAL]: '官网',
  [JobChannel.BOSS]: 'Boss直聘',
  [JobChannel.ZHIPIN]: '智联',
  [JobChannel.LAGOU]: '拉勾',
  [JobChannel.LIEPIN]: '猎聘',
  [JobChannel.REFERRAL]: '内推',
  [JobChannel.LINKEDIN]: 'LinkedIn',
  [JobChannel.OTHER]: '其他',
}

export default function TablePage() {
  const [jobs, setJobs] = useState<JobApplication[]>([])
  const [loading, setLoading] = useState(true)
  const [showAddModal, setShowAddModal] = useState(false)
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    loadJobs()
  }, [])

  const loadJobs = async () => {
    try {
      setLoading(true)
      const response = await jobApi.getAll()
      setJobs(response.data)
    } catch (error) {
      console.error('加载失败:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这条记录吗？')) return

    try {
      await jobApi.delete(id)
      setJobs(jobs.filter(j => j.id !== id))
    } catch (error) {
      console.error('删除失败:', error)
      alert('删除失败')
    }
  }

  const calculateWaitingDays = (updatedAt: Date | string) => {
    const now = new Date()
    const updateDate = new Date(updatedAt)
    const diff = now.getTime() - updateDate.getTime()
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    return days < 0 ? 0 : days  // 防止负数
  }

  const filteredJobs = jobs.filter(job =>
    job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.position.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (loading) {
    return (
      <div style={{ padding: '2.5rem', backgroundColor: '#fafafa', minHeight: '100vh' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '400px'
        }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: '48px',
              height: '48px',
              border: '3px solid #e5e7eb',
              borderTopColor: '#3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite',
              margin: '0 auto 1rem'
            }}></div>
            <p style={{ color: '#6b7280' }}>加载中...</p>
          </div>
        </div>
        <style>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  return (
    <div style={{ padding: '2.5rem', backgroundColor: '#fafafa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{
          fontSize: '2rem',
          fontWeight: '700',
          marginBottom: '0.5rem',
          color: '#111827'
        }}>
          📊 投递记录
        </h1>
        <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
          统一管理所有投递记录，追踪求职进度
        </p>
      </div>

      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        overflow: 'hidden'
      }}>
        {/* 工具栏 */}
        <div style={{
          padding: '1.5rem',
          borderBottom: '1px solid #f3f4f6',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap'
        }}>
          <div style={{ flex: '1', minWidth: '200px', maxWidth: '400px', position: 'relative' }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: '#9ca3af'
            }} />
            <input
              type="text"
              placeholder="搜索公司或岗位..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.625rem 0.75rem 0.625rem 2.5rem',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '0.875rem',
                outline: 'none',
                transition: 'all 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#3b82f6'}
              onBlur={(e) => e.target.style.borderColor = '#e5e7eb'}
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              padding: '0.625rem 1.25rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              fontSize: '0.875rem',
              fontWeight: '600',
              boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
              transition: 'all 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
          >
            <Plus size={18} />
            添加投递
          </button>
        </div>

        {/* 统计卡片 */}
        <div style={{
          padding: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '1rem',
          borderBottom: '1px solid #f3f4f6'
        }}>
          <div style={{ textAlign: 'center', padding: '0.75rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#3b82f6' }}>
              {jobs.length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
              总投递
            </div>
          </div>
          <div style={{ textAlign: 'center', padding: '0.75rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#10b981' }}>
              {jobs.filter(j => j.status === JobStatus.OFFER).length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
              Offer
            </div>
          </div>
          <div style={{ textAlign: 'center', padding: '0.75rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#8b5cf6' }}>
              {jobs.filter(j => [JobStatus.FIRST_INTERVIEW, JobStatus.SECOND_INTERVIEW, JobStatus.FINAL_INTERVIEW].includes(j.status)).length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
              面试中
            </div>
          </div>
          <div style={{ textAlign: 'center', padding: '0.75rem' }}>
            <div style={{ fontSize: '1.75rem', fontWeight: '700', color: '#f59e0b' }}>
              {jobs.filter(j => j.status === JobStatus.APPLIED).length}
            </div>
            <div style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>
              已投递
            </div>
          </div>
        </div>

        {/* 表格 */}
        {filteredJobs.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '4rem 2rem',
            color: '#9ca3af'
          }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
            <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem', color: '#6b7280' }}>
              {searchTerm ? '没有找到匹配的记录' : '还没有投递记录'}
            </p>
            <p style={{ fontSize: '0.875rem', marginBottom: '1.5rem' }}>
              {searchTerm ? '试试其他搜索词' : '点击上方按钮添加第一条投递记录'}
            </p>
            {!searchTerm && (
              <button
                onClick={() => setShowAddModal(true)}
                style={{
                  backgroundColor: '#3b82f6',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '0.875rem',
                  fontWeight: '600'
                }}
              >
                添加第一条记录
              </button>
            )}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: 0 }}>
              <thead>
                <tr style={{ backgroundColor: '#f9fafb' }}>
                  <th style={headerStyle}>公司</th>
                  <th style={headerStyle}>岗位</th>
                  <th style={headerStyle}>状态</th>
                  <th style={headerStyle}>渠道</th>
                  <th style={headerStyle}>薪资</th>
                  <th style={headerStyle}>投递时间</th>
                  <th style={headerStyle}>等待</th>
                  <th style={{ ...headerStyle, textAlign: 'center' }}>操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredJobs.map((job, index) => (
                  <tr
                    key={job.id}
                    style={{
                      backgroundColor: index % 2 === 0 ? 'white' : '#f9fafb',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = index % 2 === 0 ? 'white' : '#f9fafb'}
                  >
                    <td style={cellStyle}>
                      <div style={{ fontWeight: '600', color: '#111827' }}>
                        {job.companyName}
                      </div>
                      {job.location && (
                        <div style={{ fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.25rem' }}>
                          {job.location}
                        </div>
                      )}
                    </td>
                    <td style={cellStyle}>{job.position}</td>
                    <td style={cellStyle}>
                      <span style={{
                        padding: '0.375rem 0.75rem',
                        borderRadius: '6px',
                        backgroundColor: statusColors[job.status]?.bg || '#f3f4f6',
                        color: statusColors[job.status]?.text || '#6b7280',
                        fontSize: '0.8125rem',
                        fontWeight: '600',
                        display: 'inline-block'
                      }}>
                        {statusLabels[job.status] || job.status}
                      </span>
                    </td>
                    <td style={cellStyle}>
                      <span style={{
                        fontSize: '0.875rem',
                        color: '#6b7280'
                      }}>
                        {channelLabels[job.channel]}
                      </span>
                    </td>
                    <td style={cellStyle}>
                      <span style={{ fontSize: '0.875rem', color: '#111827', fontWeight: '500' }}>
                        {job.salaryRange || '-'}
                      </span>
                    </td>
                    <td style={cellStyle}>
                      <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
                        {format(new Date(job.appliedAt), 'MM月dd日', { locale: zhCN })}
                      </span>
                    </td>
                    <td style={cellStyle}>
                      <span style={{
                        fontSize: '0.875rem',
                        color: calculateWaitingDays(job.updatedAt) > 7 ? '#ef4444' : '#6b7280',
                        fontWeight: '600'
                      }}>
                        {calculateWaitingDays(job.updatedAt)}天
                      </span>
                    </td>
                    <td style={{ ...cellStyle, textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
                        <button
                          onClick={() => setEditingJob(job)}
                          style={actionButtonStyle('#3b82f6')}
                          title="编辑"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(job.id)}
                          style={actionButtonStyle('#ef4444')}
                          title="删除"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 对话框 */}
      {(showAddModal || editingJob) && (
        <JobFormModal
          job={editingJob}
          onClose={() => {
            setShowAddModal(false)
            setEditingJob(null)
          }}
          onSuccess={() => {
            loadJobs()
            setShowAddModal(false)
            setEditingJob(null)
          }}
        />
      )}
    </div>
  )
}

const headerStyle: React.CSSProperties = {
  padding: '1rem 1.25rem',
  textAlign: 'left',
  fontSize: '0.8125rem',
  fontWeight: '600',
  color: '#6b7280',
  textTransform: 'uppercase',
  letterSpacing: '0.05em'
}

const cellStyle: React.CSSProperties = {
  padding: '1.25rem 1.25rem',
  fontSize: '0.875rem',
  borderBottom: '1px solid #f3f4f6'
}

const actionButtonStyle = (color: string): React.CSSProperties => ({
  padding: '0.5rem',
  border: 'none',
  borderRadius: '6px',
  backgroundColor: color + '15',
  color: color,
  cursor: 'pointer',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  transition: 'all 0.2s'
})

// 表单对话框组件
function JobFormModal({
  job,
  onClose,
  onSuccess
}: {
  job: JobApplication | null
  onClose: () => void
  onSuccess: () => void
}) {
  const [formData, setFormData] = useState({
    companyName: job?.companyName || '',
    position: job?.position || '',
    status: job?.status || JobStatus.TO_APPLY,
    channel: job?.channel || JobChannel.BOSS,
    salaryRange: job?.salaryRange || '',
    location: job?.location || '',
    jdLink: job?.jdLink || '',
    notes: job?.notes || '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      if (job) {
        await jobApi.update(job.id, formData)
      } else {
        await jobApi.create(formData)
      }
      onSuccess()
    } catch (error) {
      console.error('保存失败:', error)
      alert('保存失败')
    }
  }

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '1rem',
      backdropFilter: 'blur(4px)'
    }} onClick={onClose}>
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          padding: '2rem',
          width: '100%',
          maxWidth: '560px',
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827' }}>
            {job ? '✏️ 编辑投递' : '➕ 添加投递'}
          </h2>
          <button
            onClick={onClose}
            style={{
              padding: '0.5rem',
              border: 'none',
              borderRadius: '6px',
              backgroundColor: '#f3f4f6',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={labelStyle}>公司名称 *</label>
            <input
              type="text"
              required
              value={formData.companyName}
              onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
              style={inputStyle}
              placeholder="例如：字节跳动"
            />
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={labelStyle}>岗位名称 *</label>
            <input
              type="text"
              required
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              style={inputStyle}
              placeholder="例如：前端工程师"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={labelStyle}>状态 *</label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as JobStatus })}
                style={inputStyle}
              >
                {Object.entries(statusLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={labelStyle}>渠道 *</label>
              <select
                value={formData.channel}
                onChange={(e) => setFormData({ ...formData, channel: e.target.value as JobChannel })}
                style={inputStyle}
              >
                {Object.entries(channelLabels).map(([value, label]) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={labelStyle}>薪资范围</label>
              <input
                type="text"
                placeholder="20K-30K"
                value={formData.salaryRange}
                onChange={(e) => setFormData({ ...formData, salaryRange: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>工作地点</label>
              <input
                type="text"
                placeholder="北京-朝阳区"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                style={inputStyle}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <label style={labelStyle}>JD 链接</label>
            <input
              type="url"
              placeholder="https://..."
              value={formData.jdLink}
              onChange={(e) => setFormData({ ...formData, jdLink: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginBottom: '1.75rem' }}>
            <label style={labelStyle}>备注</label>
            <textarea
              rows={3}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical', fontFamily: 'inherit' }}
              placeholder="记录一些重要信息..."
            />
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                flex: 1,
                padding: '0.75rem',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                backgroundColor: 'white',
                cursor: 'pointer',
                fontSize: '0.9375rem',
                fontWeight: '600',
                color: '#374151'
              }}
            >
              取消
            </button>
            <button
              type="submit"
              style={{
                flex: 1,
                padding: '0.75rem',
                border: 'none',
                borderRadius: '8px',
                backgroundColor: '#3b82f6',
                color: 'white',
                cursor: 'pointer',
                fontSize: '0.9375rem',
                fontWeight: '600',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)'
              }}
            >
              {job ? '保存修改' : '添加'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '0.5rem',
  fontSize: '0.875rem',
  fontWeight: '600',
  color: '#374151'
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  border: '1px solid #e5e7eb',
  borderRadius: '8px',
  fontSize: '0.9375rem',
  outline: 'none',
  transition: 'border-color 0.2s',
  boxSizing: 'border-box'
}
