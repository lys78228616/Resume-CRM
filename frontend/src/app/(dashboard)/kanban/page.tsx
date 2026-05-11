'use client'

import { useEffect, useState } from 'react'
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  useDraggable,
  useDroppable,
} from '@dnd-kit/core'
import { JobApplication, JobStatus } from '@/types'
import { format } from 'date-fns'
import { zhCN } from 'date-fns/locale'
import { Building2, MapPin, Wallet, X, Tag, FileText, Link as LinkIcon, Calendar, Eye } from 'lucide-react'
import api from '@/lib/api'

const statusColumns = [
  { id: JobStatus.TO_APPLY, label: '待投递', color: '#6b7280', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: JobStatus.APPLIED, label: '已投递', color: '#3b82f6', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { id: JobStatus.RESUME_REVIEW, label: '简历筛选', color: '#8b5cf6', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
  { id: JobStatus.ONLINE_ASSESSMENT, label: '在线测评', color: '#06b6d4', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
  { id: JobStatus.FIRST_INTERVIEW, label: '一面', color: '#f59e0b', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
  { id: JobStatus.SECOND_INTERVIEW, label: '二面', color: '#f97316', gradient: 'linear-gradient(135deg, #ffa751 0%, #ffe259 100%)' },
  { id: JobStatus.FINAL_INTERVIEW, label: '终面', color: '#ef4444', gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a6f 100%)' },
  { id: JobStatus.OFFER, label: 'Offer', color: '#10b981', gradient: 'linear-gradient(135deg, #0ba360 0%, #3cba92 100%)' },
  { id: JobStatus.REJECTED, label: '已拒绝', color: '#dc2626', gradient: 'linear-gradient(135deg, #ee0979 0%, #ff6a00 100%)' },
  { id: JobStatus.WITHDRAWN, label: '已撤回', color: '#64748b', gradient: 'linear-gradient(135deg, #bdc3c7 0%, #2c3e50 100%)' },
]

function DraggableJobCard({ job, onClick }: { job: JobApplication; onClick: () => void }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: job.id,
  })

  const style = {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    borderRadius: '12px',
    padding: '14px',
    marginBottom: '12px',
    boxShadow: isDragging
      ? '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)'
      : '0 2px 8px rgba(0, 0, 0, 0.08)',
    opacity: isDragging ? 0.3 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: transform
      ? `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${isDragging ? 1.02 : 1})`
      : undefined,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      onDoubleClick={onClick}
    >
      <JobCardContent job={job} onClick={onClick} />
    </div>
  )
}

function JobCardContent({ job, onClick }: { job: JobApplication; onClick: () => void }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'start', gap: '10px', marginBottom: '12px' }}>
        {job.companyLogo ? (
          <img
            src={job.companyLogo}
            alt={job.companyName}
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              objectFit: 'cover',
              border: '2px solid rgba(255, 255, 255, 0.5)',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            }}
          />
        ) : (
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)',
            }}
          >
            <Building2 size={18} color="white" />
          </div>
        )}
        <div style={{ flex: 1, minWidth: 0 }}>
          <h4
            style={{
              fontSize: '14px',
              fontWeight: '600',
              marginBottom: '3px',
              color: '#111827',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {job.position}
          </h4>
          <p style={{ fontSize: '12px', color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {job.companyName}
          </p>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            onClick()
          }}
          style={{
            width: '28px',
            height: '28px',
            borderRadius: '6px',
            background: 'rgba(99, 102, 241, 0.1)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(99, 102, 241, 0.2)'
            e.currentTarget.style.transform = 'scale(1.05)'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'rgba(99, 102, 241, 0.1)'
            e.currentTarget.style.transform = 'scale(1)'
          }}
        >
          <Eye size={14} color="#6366f1" />
        </button>
      </div>

      {job.tags && job.tags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', marginBottom: '10px' }}>
          {job.tags.slice(0, 3).map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '11px',
                padding: '3px 8px',
                borderRadius: '6px',
                background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                color: '#6366f1',
                fontWeight: '500',
                border: '1px solid rgba(99, 102, 241, 0.2)',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {(job.salaryRange || job.location) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px', marginBottom: '10px' }}>
          {job.salaryRange && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Wallet size={12} color="#9ca3af" />
              <span style={{ fontSize: '12px', color: '#6b7280' }}>{job.salaryRange}</span>
            </div>
          )}
          {job.location && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={12} color="#9ca3af" />
              <span style={{ fontSize: '12px', color: '#6b7280' }}>{job.location}</span>
            </div>
          )}
        </div>
      )}

      <div
        style={{
          paddingTop: '10px',
          borderTop: '1px solid rgba(0, 0, 0, 0.05)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <span style={{ fontSize: '11px', color: '#9ca3af', fontWeight: '500' }}>
          {format(new Date(job.updatedAt), 'MM月dd日', { locale: zhCN })}
        </span>
        {job.waitingDays > 0 && (
          <span
            style={{
              fontSize: '10px',
              color: job.waitingDays > 7 ? '#ef4444' : '#f59e0b',
              fontWeight: '600',
              background: job.waitingDays > 7 ? 'rgba(239, 68, 68, 0.1)' : 'rgba(245, 158, 11, 0.1)',
              padding: '3px 8px',
              borderRadius: '6px',
              border: `1px solid ${job.waitingDays > 7 ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)'}`,
            }}
          >
            {job.waitingDays}天
          </span>
        )}
      </div>
    </div>
  )
}

function DroppableColumn({
  status,
  label,
  gradient,
  jobs,
  onCardClick,
}: {
  status: JobStatus
  label: string
  gradient: string
  jobs: JobApplication[]
  onCardClick: (job: JobApplication) => void
}) {
  const { setNodeRef } = useDroppable({
    id: status,
  })

  return (
    <div
      style={{
        minWidth: '310px',
        width: '310px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
      }}
    >
      <div
        style={{
          padding: '14px 16px',
          background: gradient,
          color: 'white',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderRadius: '12px 12px 0 0',
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        }}
      >
        <h3 style={{ fontSize: '14px', fontWeight: '600', letterSpacing: '0.3px' }}>{label}</h3>
        <span
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.25)',
            padding: '4px 10px',
            borderRadius: '8px',
            fontSize: '12px',
            fontWeight: '600',
            minWidth: '28px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          }}
        >
          {jobs.length}
        </span>
      </div>
      <div
        ref={setNodeRef}
        style={{
          background: 'linear-gradient(180deg, #f8f9fa 0%, #f1f3f5 100%)',
          padding: '12px',
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          borderRadius: '0 0 12px 12px',
          border: '1px solid rgba(0, 0, 0, 0.08)',
          borderTop: 'none',
        }}
      >
        {jobs.map((job) => (
          <DraggableJobCard key={job.id} job={job} onClick={() => onCardClick(job)} />
        ))}
        {jobs.length === 0 && (
          <div style={{ textAlign: 'center', paddingTop: '40px', paddingBottom: '40px' }}>
            <div
              style={{
                width: '50px',
                height: '50px',
                margin: '0 auto 12px',
                background: 'linear-gradient(135deg, #e0e7ff 0%, #fce7f3 100%)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#c7d2fe"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="7" height="7" rx="1"></rect>
                <rect x="14" y="3" width="7" height="7" rx="1"></rect>
                <rect x="14" y="14" width="7" height="7" rx="1"></rect>
                <rect x="3" y="14" width="7" height="7" rx="1"></rect>
              </svg>
            </div>
            <p style={{ color: '#9ca3af', fontSize: '12px', fontWeight: '500' }}>暂无投递</p>
          </div>
        )}
      </div>
    </div>
  )
}

function JobDetailDialog({ job, onClose, onUpdate }: { job: JobApplication; onClose: () => void; onUpdate: () => void }) {
  const [editedJob, setEditedJob] = useState(job)
  const [newTag, setNewTag] = useState('')
  const [saving, setSaving] = useState(false)

  const handleSave = async () => {
    try {
      setSaving(true)
      await api.patch(`/jobs/${job.id}`, editedJob)
      onUpdate()
      onClose()
    } catch (error: any) {
      console.error('Failed to update job:', error)
      alert(`保存失败: ${error.response?.data?.error || error.message}`)
    } finally {
      setSaving(false)
    }
  }

  const addTag = () => {
    if (newTag.trim() && (!editedJob.tags || !editedJob.tags.includes(newTag.trim()))) {
      setEditedJob({
        ...editedJob,
        tags: [...(editedJob.tags || []), newTag.trim()],
      })
      setNewTag('')
    }
  }

  const removeTag = (tagToRemove: string) => {
    setEditedJob({
      ...editedJob,
      tags: (editedJob.tags || []).filter(tag => tag !== tagToRemove),
    })
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        animation: 'fadeIn 0.2s ease-out',
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: 'white',
          borderRadius: '16px',
          width: '90%',
          maxWidth: '600px',
          maxHeight: '85vh',
          overflow: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
          animation: 'slideUp 0.3s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            padding: '24px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            borderRadius: '16px 16px 0 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'start',
          }}
        >
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', marginBottom: '8px' }}>{job.position}</h2>
            <p style={{ fontSize: '14px', opacity: 0.9 }}>{job.companyName}</p>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)'
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
              <Tag size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              标签
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
              {(editedJob.tags || []).map((tag, idx) => (
                <span
                  key={idx}
                  style={{
                    fontSize: '12px',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #667eea15 0%, #764ba215 100%)',
                    color: '#6366f1',
                    fontWeight: '500',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  {tag}
                  <button
                    onClick={() => removeTag(tag)}
                    style={{
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      display: 'flex',
                      alignItems: 'center',
                    }}
                  >
                    <X size={12} color="#6366f1" />
                  </button>
                </span>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addTag()}
                placeholder="添加新标签..."
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
              <button
                onClick={addTag}
                style={{
                  padding: '8px 16px',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)'
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                添加
              </button>
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
              <FileText size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              备注
            </label>
            <textarea
              value={editedJob.notes || ''}
              onChange={(e) => setEditedJob({ ...editedJob, notes: e.target.value })}
              placeholder="添加备注信息..."
              style={{
                width: '100%',
                minHeight: '120px',
                padding: '12px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '13px',
                outline: 'none',
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
                <Wallet size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                薪资范围
              </label>
              <input
                type="text"
                value={editedJob.salaryRange || ''}
                onChange={(e) => setEditedJob({ ...editedJob, salaryRange: e.target.value })}
                placeholder="如: 20-30K"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
            <div>
              <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
                <MapPin size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
                工作地点
              </label>
              <input
                type="text"
                value={editedJob.location || ''}
                onChange={(e) => setEditedJob({ ...editedJob, location: e.target.value })}
                placeholder="如: 北京"
                style={{
                  width: '100%',
                  padding: '8px 12px',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  fontSize: '13px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#374151', display: 'block', marginBottom: '8px' }}>
              <LinkIcon size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
              职位链接
            </label>
            <input
              type="text"
              value={editedJob.jdLink || ''}
              onChange={(e) => setEditedJob({ ...editedJob, jdLink: e.target.value })}
              placeholder="职位详情链接"
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '13px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{
                flex: 1,
                padding: '12px',
                background: saving ? '#9ca3af' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: saving ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                if (!saving) {
                  e.currentTarget.style.transform = 'translateY(-1px)'
                  e.currentTarget.style.boxShadow = '0 8px 16px rgba(102, 126, 234, 0.4)'
                }
              }}
              onMouseLeave={(e) => {
                if (!saving) {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }
              }}
            >
              {saving ? '保存中...' : '保存修改'}
            </button>
            <button
              onClick={onClose}
              style={{
                flex: 1,
                padding: '12px',
                background: '#f3f4f6',
                color: '#374151',
                border: 'none',
                borderRadius: '8px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#e5e7eb'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#f3f4f6'
              }}
            >
              取消
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}

function JobCard({ job }: { job: JobApplication }) {
  return (
    <div
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderRadius: '12px',
        padding: '14px',
        marginBottom: '12px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
      }}
    >
      <JobCardContent job={job} onClick={() => {}} />
    </div>
  )
}

export default function KanbanPage() {
  const [jobs, setJobs] = useState<JobApplication[]>([])
  const [activeJob, setActiveJob] = useState<JobApplication | null>(null)
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null)
  const [loading, setLoading] = useState(true)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  useEffect(() => {
    fetchJobs()
  }, [])

  const fetchJobs = async () => {
    try {
      setLoading(true)
      const response = await api.get('/jobs')
      setJobs(response.data)
    } catch (error) {
      console.error('Failed to fetch jobs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDragStart = (event: DragStartEvent) => {
    const jobId = event.active.id as string
    const job = jobs.find((j) => j.id === jobId)
    setActiveJob(job || null)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    setActiveJob(null)

    if (!over) return

    const jobId = active.id as string
    const newStatus = over.id as JobStatus

    const job = jobs.find((j) => j.id === jobId)
    if (!job || job.status === newStatus) return

    setJobs((prev) =>
      prev.map((j) => (j.id === jobId ? { ...j, status: newStatus } : j))
    )

    try {
      await api.patch(`/jobs/${jobId}`, {
        status: newStatus,
      })
    } catch (error) {
      console.error('Failed to update job status:', error)
      setJobs((prev) =>
        prev.map((j) => (j.id === jobId ? { ...j, status: job.status } : j))
      )
    }
  }

  const handleDragCancel = () => {
    setActiveJob(null)
  }

  if (loading) {
    return (
      <div style={{ height: '100vh', background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            width: '50px',
            height: '50px',
            border: '3px solid #e5e7eb',
            borderTopColor: '#6366f1',
            borderRadius: '50%',
            margin: '0 auto 16px',
            animation: 'spin 0.8s linear infinite',
          }}></div>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>加载中...</p>
        </div>
        <style jsx>{`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    )
  }

  const jobsByStatus = statusColumns.reduce(
    (acc, col) => {
      acc[col.id] = jobs.filter((job) => job.status === col.id)
      return acc
    },
    {} as Record<JobStatus, JobApplication[]>
  )

  return (
    <div style={{ height: '100vh', background: 'linear-gradient(180deg, #f8f9fa 0%, #e9ecef 100%)', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        padding: '20px 32px',
        background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
      }}>
        <h1 style={{
          fontSize: '24px',
          fontWeight: '700',
          marginBottom: '6px',
          color: '#111827',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}>
          投递看板
        </h1>
        <p style={{ color: '#6b7280', fontSize: '13px' }}>拖拽卡片更新状态 · 双击查看详情 · {jobs.length} 条投递记录</p>
      </div>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <div
          style={{
            flex: 1,
            overflowX: 'auto',
            overflowY: 'hidden',
            padding: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              gap: '16px',
              height: '100%',
              minWidth: 'fit-content',
            }}
          >
            {statusColumns.map((col) => (
              <DroppableColumn
                key={col.id}
                status={col.id}
                label={col.label}
                gradient={col.gradient}
                jobs={jobsByStatus[col.id]}
                onCardClick={setSelectedJob}
              />
            ))}
          </div>
        </div>

        <DragOverlay>
          {activeJob ? <JobCard job={activeJob} /> : null}
        </DragOverlay>
      </DndContext>

      {selectedJob && (
        <JobDetailDialog
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          onUpdate={fetchJobs}
        />
      )}
    </div>
  )
}
