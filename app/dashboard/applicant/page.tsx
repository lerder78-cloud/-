'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PlusCircle, User, Eye, Clock, CheckCircle, XCircle, BarChart3, Phone, Mail, MapPin, Trash2, AlertCircle, Star, Briefcase } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { getApplicantPosts, deleteApplicantPost, getUserById, ApplicantPost } from '@/lib/localStore'
import { cn, formatDate } from '@/lib/utils'

const statusConfig = {
  pending: { label: '승인대기', className: 'status-pending', icon: Clock },
  approved: { label: '승인완료', className: 'status-approved', icon: CheckCircle },
  rejected: { label: '반려', className: 'status-rejected', icon: XCircle },
}

export default function ApplicantDashboard() {
  const router = useRouter()
  const { isAuthenticated, user, openLoginModal } = useAuthStore()
  const [myPosts, setMyPosts] = useState<ApplicantPost[]>([])
  const [profile, setProfile] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')

  useEffect(() => {
    if (!isAuthenticated) { openLoginModal('login'); return }
    if (user?.user_type !== 'applicant') { router.push('/dashboard/recruiter'); return }
    loadData()
  }, [isAuthenticated, user])

  const loadData = () => {
    if (!user) return
    const posts = getApplicantPosts().filter(p => p.user_id === user.id)
    setMyPosts(posts)
    const userData = getUserById(user.id)
    if (userData?.profile) setProfile(userData.profile)
  }

  const handleDelete = (id: string) => {
    if (!confirm('이 프로필을 삭제하시겠습니까?')) return
    deleteApplicantPost(id)
    loadData()
  }

  const filteredPosts = activeTab === 'all' ? myPosts : myPosts.filter(p => p.status === activeTab)
  const stats = {
    total: myPosts.length,
    pending: myPosts.filter(p => p.status === 'pending').length,
    approved: myPosts.filter(p => p.status === 'approved').length,
    rejected: myPosts.filter(p => p.status === 'rejected').length,
    totalViews: myPosts.reduce((sum, p) => sum + p.view_count, 0),
  }

  if (!isAuthenticated || user?.user_type !== 'applicant') {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center p-8">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">지원자 회원만 이용 가능합니다</h2>
          <button onClick={() => openLoginModal('login')} className="btn-primary mt-4">로그인하기</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-dark-900 to-accent-950 py-10">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-accent-300 text-sm font-semibold mb-1">지원자 대시보드</p>
              <h1 className="text-2xl md:text-3xl font-black text-white">
                {profile?.name || user?.name || user?.email}
              </h1>
              <p className="text-white/50 text-sm mt-1">{user?.email}</p>
            </div>
            <Link href="/write/applicant" className="inline-flex items-center gap-2 px-5 py-3 bg-accent-600 text-white rounded-xl font-bold hover:bg-accent-700 transition-all shadow-lg self-start md:self-auto">
              <PlusCircle className="w-5 h-5" />
              프로필 등록
            </Link>
          </div>
        </div>
      </div>

      <div className="container-max py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: '전체 프로필', value: stats.total, icon: User, color: 'text-accent-600 bg-accent-50' },
            { label: '승인대기', value: stats.pending, icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
            { label: '승인완료', value: stats.approved, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
            { label: '총 조회수', value: stats.totalViews, icon: Eye, color: 'text-blue-600 bg-blue-50' },
          ].map((stat, i) => (
            <div key={i} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-dark-500">{stat.label}</p>
                <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', stat.color)}>
                  <stat.icon className="w-4 h-4" />
                </div>
              </div>
              <p className="text-3xl font-black text-dark-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Profile Info */}
        {profile && (
          <div className="card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-dark-900 flex items-center gap-2">
                <User className="w-5 h-5 text-accent-600" />내 기본 정보
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { icon: User, label: '이름', value: profile.name },
                { icon: Phone, label: '연락처', value: profile.phone || '미등록' },
                { icon: Mail, label: '이메일', value: profile.email || user?.email },
                { icon: MapPin, label: '가능지역', value: profile.available_region || '미등록' },
                { icon: Briefcase, label: '영업경력', value: profile.experience || '미등록' },
                { icon: Star, label: '가능분야', value: profile.available_field || '미등록' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-dark-50 rounded-xl p-3">
                  <item.icon className="w-4 h-4 text-accent-500 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-dark-400">{item.label}</p>
                    <p className="text-sm font-semibold text-dark-800 truncate">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Browse Jobs CTA */}
        <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-6 text-white mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="font-black text-lg mb-1">모집공고를 둘러보세요</h3>
              <p className="text-white/70 text-sm">검증된 기업의 모집공고에서 나에게 맞는 기회를 찾아보세요.</p>
            </div>
            <Link href="/jobs" className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary-700 rounded-xl font-bold text-sm hover:bg-primary-50 flex-shrink-0">
              모집공고 보기 →
            </Link>
          </div>
        </div>

        {/* Posts */}
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-dark-100">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="font-bold text-dark-900 text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-accent-600" />내 프로필 관리
              </h2>
              <div className="flex gap-1 bg-dark-100 rounded-xl p-1">
                {(['all', 'pending', 'approved', 'rejected'] as const).map(tab => (
                  <button key={tab} onClick={() => setActiveTab(tab)}
                    className={cn('px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                      activeTab === tab ? 'bg-white text-dark-900 shadow-sm' : 'text-dark-500 hover:text-dark-700')}>
                    {tab === 'all' ? '전체' : statusConfig[tab].label}
                    {tab !== 'all' && <span className="ml-1 opacity-70">({stats[tab]})</span>}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <User className="w-12 h-12 text-dark-300 mx-auto mb-3" />
              <h3 className="text-dark-600 font-semibold mb-1">등록된 프로필이 없습니다</h3>
              <p className="text-dark-400 text-sm mb-5">첫 번째 영업 프로필을 등록해보세요.</p>
              <Link href="/write/applicant" className="btn-primary">프로필 등록하기</Link>
            </div>
          ) : (
            <div className="divide-y divide-dark-100">
              {filteredPosts.map(post => {
                const sc = statusConfig[post.status]
                return (
                  <div key={post.id} className="p-5 hover:bg-dark-50 transition-colors">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 flex-wrap">
                          <span className={cn('badge text-xs px-2.5 py-1 font-semibold', sc.className)}>{sc.label}</span>
                          <span className="text-xs bg-dark-100 text-dark-600 px-2 py-0.5 rounded-full">{post.specialty}</span>
                          <span className="text-xs bg-dark-100 text-dark-600 px-2 py-0.5 rounded-full">{post.available_region}</span>
                        </div>
                        {post.status === 'pending' && (
                          <div className="flex items-center gap-1.5 text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-1.5 mb-2 text-xs w-fit">
                            <AlertCircle className="w-3.5 h-3.5" />관리자 승인 후 사이트에 노출됩니다
                          </div>
                        )}
                        <h3 className="font-bold text-dark-900 mb-1 truncate">{post.title}</h3>
                        <div className="flex items-center gap-3 text-xs text-dark-400">
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.view_count}회</span>
                          <span>등록: {formatDate(post.created_at)}</span>
                          <span className="font-semibold text-accent-600">{post.desired_payment}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {post.status === 'approved' && (
                          <Link href={`/applicants/${post.id}`} className="p-2 text-dark-400 hover:text-accent-600 hover:bg-accent-50 rounded-lg transition-all">
                            <Eye className="w-4 h-4" />
                          </Link>
                        )}
                        <button onClick={() => handleDelete(post.id)} className="p-2 text-dark-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* Tips */}
        <div className="mt-6 bg-gradient-to-br from-accent-50 to-primary-50 rounded-2xl p-6 border border-accent-100">
          <h3 className="font-bold text-dark-900 mb-3">💡 프로필 작성 팁</h3>
          <ul className="space-y-2 text-sm text-dark-600">
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />구체적인 실적 수치를 포함하면 픽업 확률이 높아집니다.</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />전문 분야를 명확하게 작성해주세요.</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-accent-500 flex-shrink-0 mt-0.5" />연락 가능한 방법을 정확하게 입력해주세요.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
