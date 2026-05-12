'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Users, Briefcase, User, CheckCircle, Clock, XCircle, BarChart3, Search, LogOut, Eye, Trash2, Building2, Phone, Mail, ChevronRight, AlertCircle, Shield } from 'lucide-react'
import { getUsers, getJobPosts, getApplicantPosts, updateJobPostStatus, updateApplicantPostStatus, deleteJobPost, deleteApplicantPost, JobPost, ApplicantPost } from '@/lib/localStore'
import type { User as UserType } from '@/lib/localStore'
import { cn, formatDate, formatDateShort } from '@/lib/utils'

type AdminTab = 'overview' | 'members' | 'job_posts' | 'applicant_posts'

const statusConfig = {
  pending: { label: '승인대기', className: 'status-pending' },
  approved: { label: '승인완료', className: 'status-approved' },
  rejected: { label: '반려', className: 'status-rejected' },
}

export default function AdminDashboard() {
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<AdminTab>('overview')
  const [users, setUsers] = useState<UserType[]>([])
  const [jobPosts, setJobPosts] = useState<JobPost[]>([])
  const [applicantPosts, setApplicantPosts] = useState<ApplicantPost[]>([])
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const adminAuth = sessionStorage.getItem('connectin_admin_auth')
    if (adminAuth !== 'true') { router.push('/admin'); return }
    loadData()
  }, [])

  const loadData = () => {
    setUsers(getUsers())
    setJobPosts(getJobPosts())
    setApplicantPosts(getApplicantPosts())
    setIsLoading(false)
  }

  const handleLogout = () => {
    sessionStorage.removeItem('connectin_admin_auth')
    router.push('/admin')
  }

  const handleJobStatus = (id: string, status: 'pending' | 'approved' | 'rejected') => {
    updateJobPostStatus(id, status)
    loadData()
  }

  const handleApplicantStatus = (id: string, status: 'pending' | 'approved' | 'rejected') => {
    updateApplicantPostStatus(id, status)
    loadData()
  }

  const handleDeleteJob = (id: string) => {
    if (!confirm('이 게시글을 삭제하시겠습니까?')) return
    deleteJobPost(id)
    loadData()
  }

  const handleDeleteApplicant = (id: string) => {
    if (!confirm('이 프로필을 삭제하시겠습니까?')) return
    deleteApplicantPost(id)
    loadData()
  }

  const stats = {
    totalUsers: users.length,
    recruiters: users.filter(u => u.user_type === 'recruiter').length,
    applicants: users.filter(u => u.user_type === 'applicant').length,
    pendingJobs: jobPosts.filter(p => p.status === 'pending').length,
    approvedJobs: jobPosts.filter(p => p.status === 'approved').length,
    pendingApplicants: applicantPosts.filter(p => p.status === 'pending').length,
    approvedApplicants: applicantPosts.filter(p => p.status === 'approved').length,
    totalPending: jobPosts.filter(p => p.status === 'pending').length + applicantPosts.filter(p => p.status === 'pending').length,
  }

  const filteredJobPosts = jobPosts
    .filter(p => filterStatus === 'all' || p.status === filterStatus)
    .filter(p => !search || p.title.includes(search) || p.company_name.includes(search))

  const filteredApplicantPosts = applicantPosts
    .filter(p => filterStatus === 'all' || p.status === filterStatus)
    .filter(p => !search || p.title.includes(search) || p.name.includes(search))

  const filteredUsers = users.filter(u =>
    !search || u.email.includes(search) || (u.profile as any)?.name?.includes(search) || (u.profile as any)?.company_name?.includes(search)
  )

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-dark-400 text-sm">로딩 중...</p>
        </div>
      </div>
    )
  }

  const navItems: { tab: AdminTab; label: string; icon: any; badge?: number }[] = [
    { tab: 'overview', label: '대시보드', icon: BarChart3 },
    { tab: 'members', label: '회원 관리', icon: Users, badge: stats.totalUsers },
    { tab: 'job_posts', label: '모집공고 관리', icon: Briefcase, badge: stats.pendingJobs },
    { tab: 'applicant_posts', label: '지원자 관리', icon: User, badge: stats.pendingApplicants },
  ]

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Sidebar */}
      <div className="w-64 bg-dark-900 border-r border-dark-700 flex-col hidden md:flex fixed h-full z-10">
        <div className="p-5 border-b border-dark-700">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xs">C</span>
            </div>
            <span className="text-white font-black">커넥트인</span>
          </div>
          <div className="flex items-center gap-1.5 mt-2">
            <Shield className="w-3.5 h-3.5 text-primary-400" />
            <span className="text-primary-400 text-xs font-semibold">관리자 페이지</span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => (
            <button key={item.tab} onClick={() => setActiveTab(item.tab)}
              className={cn('w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all',
                activeTab === item.tab ? 'bg-primary-600 text-white' : 'text-dark-400 hover:bg-dark-700 hover:text-white')}>
              <span className="flex items-center gap-3">
                <item.icon className="w-4.5 h-4.5" />{item.label}
              </span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className={cn('text-xs px-1.5 py-0.5 rounded-full font-bold', activeTab === item.tab ? 'bg-white/20 text-white' : 'bg-red-500 text-white')}>{item.badge}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-dark-700">
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-dark-400 hover:bg-dark-700 hover:text-red-400 text-sm font-semibold transition-all">
            <LogOut className="w-4 h-4" />로그아웃
          </button>
          <Link href="/" className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-dark-400 hover:bg-dark-700 hover:text-white text-sm font-semibold transition-all mt-1">
            <ChevronRight className="w-4 h-4" />사이트로 이동
          </Link>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-900 border-t border-dark-700 z-20 flex">
        {navItems.map(item => (
          <button key={item.tab} onClick={() => setActiveTab(item.tab)}
            className={cn('flex-1 flex flex-col items-center gap-0.5 py-3 text-xs font-semibold transition-colors relative',
              activeTab === item.tab ? 'text-primary-400' : 'text-dark-500')}>
            <item.icon className="w-5 h-5" />
            <span className="leading-tight">{item.label.split(' ')[0]}</span>
            {item.badge !== undefined && item.badge > 0 && (
              <span className="absolute top-1 right-2 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{item.badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="flex-1 md:ml-64 min-h-screen">
        {/* Top Bar */}
        <div className="bg-dark-800 border-b border-dark-700 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <h1 className="text-white font-bold text-lg">
            {navItems.find(n => n.tab === activeTab)?.label}
          </h1>
          <div className="flex items-center gap-3">
            {stats.totalPending > 0 && (
              <div className="flex items-center gap-1.5 bg-red-500/20 border border-red-500/30 text-red-400 text-xs px-3 py-1.5 rounded-lg font-semibold">
                <AlertCircle className="w-3.5 h-3.5" />
                승인대기 {stats.totalPending}건
              </div>
            )}
            <button onClick={handleLogout} className="flex items-center gap-1.5 text-dark-400 hover:text-red-400 text-sm transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 pb-24 md:pb-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              {/* Stats Grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: '전체 회원', value: stats.totalUsers, sub: `모집자 ${stats.recruiters} / 지원자 ${stats.applicants}`, color: 'from-primary-600 to-primary-700', icon: Users },
                  { label: '승인대기 전체', value: stats.totalPending, sub: '즉시 처리 필요', color: 'from-red-500 to-red-600', icon: Clock },
                  { label: '승인된 모집공고', value: stats.approvedJobs, sub: `전체 ${jobPosts.length}건`, color: 'from-green-500 to-green-600', icon: Briefcase },
                  { label: '승인된 영업인', value: stats.approvedApplicants, sub: `전체 ${applicantPosts.length}건`, color: 'from-accent-500 to-accent-600', icon: User },
                ].map((stat, i) => (
                  <div key={i} className={cn('bg-gradient-to-br rounded-2xl p-5 text-white', stat.color)}>
                    <div className="flex items-center justify-between mb-3">
                      <stat.icon className="w-6 h-6 text-white/80" />
                    </div>
                    <p className="text-3xl font-black mb-1">{stat.value}</p>
                    <p className="text-white/90 text-sm font-semibold">{stat.label}</p>
                    <p className="text-white/60 text-xs mt-0.5">{stat.sub}</p>
                  </div>
                ))}
              </div>

              {/* Pending Posts Quick Review */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Pending Job Posts */}
                <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                  <div className="p-4 border-b border-dark-700 flex items-center justify-between">
                    <h3 className="text-white font-bold flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary-400" />
                      모집공고 승인대기
                      {stats.pendingJobs > 0 && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">{stats.pendingJobs}</span>}
                    </h3>
                    <button onClick={() => setActiveTab('job_posts')} className="text-xs text-primary-400 hover:text-primary-300">전체보기</button>
                  </div>
                  <div className="divide-y divide-dark-700">
                    {jobPosts.filter(p => p.status === 'pending').length === 0 ? (
                      <div className="p-6 text-center text-dark-500 text-sm">대기 중인 공고가 없습니다</div>
                    ) : (
                      jobPosts.filter(p => p.status === 'pending').slice(0, 5).map(post => (
                        <div key={post.id} className="p-4">
                          <p className="text-white text-sm font-semibold mb-1 truncate">{post.title}</p>
                          <p className="text-dark-400 text-xs mb-3">{post.company_name} · {formatDateShort(post.created_at)}</p>
                          <div className="flex gap-2">
                            <button onClick={() => handleJobStatus(post.id, 'approved')}
                              className="flex-1 py-1.5 bg-green-600 text-white text-xs rounded-lg font-semibold hover:bg-green-700 transition-colors">승인</button>
                            <button onClick={() => handleJobStatus(post.id, 'rejected')}
                              className="flex-1 py-1.5 bg-red-600 text-white text-xs rounded-lg font-semibold hover:bg-red-700 transition-colors">반려</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Pending Applicant Posts */}
                <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                  <div className="p-4 border-b border-dark-700 flex items-center justify-between">
                    <h3 className="text-white font-bold flex items-center gap-2">
                      <User className="w-4 h-4 text-accent-400" />
                      영업인 프로필 승인대기
                      {stats.pendingApplicants > 0 && <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">{stats.pendingApplicants}</span>}
                    </h3>
                    <button onClick={() => setActiveTab('applicant_posts')} className="text-xs text-accent-400 hover:text-accent-300">전체보기</button>
                  </div>
                  <div className="divide-y divide-dark-700">
                    {applicantPosts.filter(p => p.status === 'pending').length === 0 ? (
                      <div className="p-6 text-center text-dark-500 text-sm">대기 중인 프로필이 없습니다</div>
                    ) : (
                      applicantPosts.filter(p => p.status === 'pending').slice(0, 5).map(post => (
                        <div key={post.id} className="p-4">
                          <p className="text-white text-sm font-semibold mb-1 truncate">{post.title}</p>
                          <p className="text-dark-400 text-xs mb-3">{post.name} · {formatDateShort(post.created_at)}</p>
                          <div className="flex gap-2">
                            <button onClick={() => handleApplicantStatus(post.id, 'approved')}
                              className="flex-1 py-1.5 bg-green-600 text-white text-xs rounded-lg font-semibold hover:bg-green-700 transition-colors">승인</button>
                            <button onClick={() => handleApplicantStatus(post.id, 'rejected')}
                              className="flex-1 py-1.5 bg-red-600 text-white text-xs rounded-lg font-semibold hover:bg-red-700 transition-colors">반려</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Recent Users */}
              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                <div className="p-4 border-b border-dark-700 flex items-center justify-between">
                  <h3 className="text-white font-bold flex items-center gap-2"><Users className="w-4 h-4 text-primary-400" />최근 가입 회원</h3>
                  <button onClick={() => setActiveTab('members')} className="text-xs text-primary-400 hover:text-primary-300">전체보기</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-dark-700">
                        <th className="text-left px-4 py-3 text-dark-400 text-xs font-semibold">이메일</th>
                        <th className="text-left px-4 py-3 text-dark-400 text-xs font-semibold">유형</th>
                        <th className="text-left px-4 py-3 text-dark-400 text-xs font-semibold">이름/회사</th>
                        <th className="text-left px-4 py-3 text-dark-400 text-xs font-semibold">가입일</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.slice(-5).reverse().map(u => (
                        <tr key={u.id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                          <td className="px-4 py-3 text-dark-300 text-sm">{u.email}</td>
                          <td className="px-4 py-3">
                            <span className={cn('badge text-xs', u.user_type === 'recruiter' ? 'bg-primary-900 text-primary-300 border border-primary-700' : 'bg-accent-900 text-accent-300 border border-accent-700')}>
                              {u.user_type === 'recruiter' ? '모집자' : '지원자'}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-dark-300 text-sm">{(u.profile as any)?.company_name || (u.profile as any)?.name || '-'}</td>
                          <td className="px-4 py-3 text-dark-500 text-xs">{formatDateShort(u.created_at)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Members Tab */}
          {activeTab === 'members' && (
            <div className="animate-fade-in">
              <div className="mb-5">
                <div className="relative max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                  <input type="text" placeholder="이메일, 이름, 회사명 검색..."
                    className="w-full pl-10 pr-4 py-2.5 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    value={search} onChange={e => setSearch(e.target.value)} />
                </div>
              </div>
              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                <div className="p-4 border-b border-dark-700">
                  <p className="text-dark-300 text-sm">전체 {filteredUsers.length}명</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px]">
                    <thead>
                      <tr className="border-b border-dark-700">
                        {['이메일', '유형', '이름/회사명', '연락처', '가입일'].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-dark-400 text-xs font-semibold">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map(u => {
                        const p = u.profile as any
                        return (
                          <tr key={u.id} className="border-b border-dark-700/50 hover:bg-dark-700/30 transition-colors">
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-2">
                                <Mail className="w-3.5 h-3.5 text-dark-500" />
                                <span className="text-dark-300 text-sm">{u.email}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <span className={cn('badge text-xs px-2.5 py-1', u.user_type === 'recruiter' ? 'bg-primary-900 text-primary-300 border border-primary-700' : 'bg-accent-900 text-accent-300 border border-accent-700')}>
                                {u.user_type === 'recruiter' ? '모집자' : '지원자'}
                              </span>
                            </td>
                            <td className="px-4 py-3 text-dark-300 text-sm">{p?.company_name || p?.name || '-'}</td>
                            <td className="px-4 py-3">
                              <div className="flex items-center gap-1.5">
                                <Phone className="w-3.5 h-3.5 text-dark-500" />
                                <span className="text-dark-300 text-sm">{p?.phone || '-'}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3 text-dark-500 text-xs">{formatDate(u.created_at)}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Job Posts Tab */}
          {activeTab === 'job_posts' && (
            <div className="animate-fade-in space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                  <input type="text" placeholder="제목, 회사명 검색..."
                    className="w-full pl-10 pr-4 py-2.5 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex gap-1 bg-dark-800 border border-dark-600 rounded-xl p-1">
                  {(['all', 'pending', 'approved', 'rejected'] as const).map(s => (
                    <button key={s} onClick={() => setFilterStatus(s)}
                      className={cn('px-3 py-1.5 rounded-lg text-xs font-bold transition-all', filterStatus === s ? 'bg-primary-600 text-white' : 'text-dark-400 hover:text-white')}>
                      {s === 'all' ? '전체' : statusConfig[s].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                <div className="p-4 border-b border-dark-700">
                  <p className="text-dark-300 text-sm">총 {filteredJobPosts.length}건</p>
                </div>
                <div className="divide-y divide-dark-700">
                  {filteredJobPosts.length === 0 ? (
                    <div className="p-8 text-center text-dark-500 text-sm">게시글이 없습니다</div>
                  ) : (
                    filteredJobPosts.map(post => (
                      <div key={post.id} className="p-4 hover:bg-dark-700/30 transition-colors">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <span className={cn('badge text-xs px-2 py-0.5', statusConfig[post.status].className)}>{statusConfig[post.status].label}</span>
                              <span className="text-dark-500 text-xs">{post.company_name}</span>
                              <span className="text-dark-500 text-xs">·</span>
                              <span className="text-dark-500 text-xs">{post.region}</span>
                              <span className="text-dark-500 text-xs">·</span>
                              <span className="text-dark-500 text-xs">{post.industry}</span>
                            </div>
                            <p className="text-white font-semibold text-sm mb-2 truncate">{post.title}</p>
                            <div className="flex items-center gap-3 text-xs text-dark-500">
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.view_count}</span>
                              <span>{formatDate(post.created_at)}</span>
                              <span className="text-primary-400 font-semibold">{post.payment_method}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {post.status !== 'approved' && (
                              <button onClick={() => handleJobStatus(post.id, 'approved')}
                                className="px-2.5 py-1.5 bg-green-600 text-white text-xs rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />승인
                              </button>
                            )}
                            {post.status !== 'rejected' && (
                              <button onClick={() => handleJobStatus(post.id, 'rejected')}
                                className="px-2.5 py-1.5 bg-red-600 text-white text-xs rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-1">
                                <XCircle className="w-3 h-3" />반려
                              </button>
                            )}
                            {post.status !== 'pending' && (
                              <button onClick={() => handleJobStatus(post.id, 'pending')}
                                className="px-2.5 py-1.5 bg-yellow-600 text-white text-xs rounded-lg font-semibold hover:bg-yellow-700 transition-colors">
                                대기
                              </button>
                            )}
                            <button onClick={() => handleDeleteJob(post.id)}
                              className="p-1.5 text-dark-400 hover:text-red-400 hover:bg-red-900/30 rounded-lg transition-all">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Applicant Posts Tab */}
          {activeTab === 'applicant_posts' && (
            <div className="animate-fade-in space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-500" />
                  <input type="text" placeholder="이름, 제목 검색..."
                    className="w-full pl-10 pr-4 py-2.5 bg-dark-800 border border-dark-600 rounded-xl text-white placeholder-dark-500 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm"
                    value={search} onChange={e => setSearch(e.target.value)} />
                </div>
                <div className="flex gap-1 bg-dark-800 border border-dark-600 rounded-xl p-1">
                  {(['all', 'pending', 'approved', 'rejected'] as const).map(s => (
                    <button key={s} onClick={() => setFilterStatus(s)}
                      className={cn('px-3 py-1.5 rounded-lg text-xs font-bold transition-all', filterStatus === s ? 'bg-accent-600 text-white' : 'text-dark-400 hover:text-white')}>
                      {s === 'all' ? '전체' : statusConfig[s].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-dark-800 rounded-2xl border border-dark-700 overflow-hidden">
                <div className="p-4 border-b border-dark-700">
                  <p className="text-dark-300 text-sm">총 {filteredApplicantPosts.length}건</p>
                </div>
                <div className="divide-y divide-dark-700">
                  {filteredApplicantPosts.length === 0 ? (
                    <div className="p-8 text-center text-dark-500 text-sm">프로필이 없습니다</div>
                  ) : (
                    filteredApplicantPosts.map(post => (
                      <div key={post.id} className="p-4 hover:bg-dark-700/30 transition-colors">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2 flex-wrap">
                              <span className={cn('badge text-xs px-2 py-0.5', statusConfig[post.status].className)}>{statusConfig[post.status].label}</span>
                              <span className="text-dark-500 text-xs">{post.name}</span>
                              <span className="text-dark-500 text-xs">·</span>
                              <span className="text-dark-500 text-xs">경력 {post.experience}</span>
                              <span className="text-dark-500 text-xs">·</span>
                              <span className="text-dark-500 text-xs">{post.specialty}</span>
                            </div>
                            <p className="text-white font-semibold text-sm mb-2 truncate">{post.title}</p>
                            <div className="flex items-center gap-3 text-xs text-dark-500">
                              <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.view_count}</span>
                              <span>{formatDate(post.created_at)}</span>
                              <span className="text-accent-400 font-semibold">{post.desired_payment}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            {post.status !== 'approved' && (
                              <button onClick={() => handleApplicantStatus(post.id, 'approved')}
                                className="px-2.5 py-1.5 bg-green-600 text-white text-xs rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" />승인
                              </button>
                            )}
                            {post.status !== 'rejected' && (
                              <button onClick={() => handleApplicantStatus(post.id, 'rejected')}
                                className="px-2.5 py-1.5 bg-red-600 text-white text-xs rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-1">
                                <XCircle className="w-3 h-3" />반려
                              </button>
                            )}
                            {post.status !== 'pending' && (
                              <button onClick={() => handleApplicantStatus(post.id, 'pending')}
                                className="px-2.5 py-1.5 bg-yellow-600 text-white text-xs rounded-lg font-semibold hover:bg-yellow-700 transition-colors">
                                대기
                              </button>
                            )}
                            <button onClick={() => handleDeleteApplicant(post.id)}
                              className="p-1.5 text-dark-400 hover:text-red-400 hover:bg-red-900/30 rounded-lg transition-all">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
