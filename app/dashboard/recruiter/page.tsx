'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { PlusCircle, Briefcase, Eye, Clock, CheckCircle, XCircle, BarChart3, Building2, Phone, Mail, MapPin, Edit3, Trash2, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { getJobPosts, deleteJobPost, getUserById, JobPost } from '@/lib/localStore'
import { cn, formatDate } from '@/lib/utils'

const statusConfig = {
  pending: { label: '승인대기', className: 'status-pending', icon: Clock },
  approved: { label: '승인완료', className: 'status-approved', icon: CheckCircle },
  rejected: { label: '반려', className: 'status-rejected', icon: XCircle },
}

export default function RecruiterDashboard() {
  const router = useRouter()
  const { isAuthenticated, user, openLoginModal } = useAuthStore()
  const [myPosts, setMyPosts] = useState<JobPost[]>([])
  const [profile, setProfile] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all')

  useEffect(() => {
    if (!isAuthenticated) { openLoginModal('login'); return }
    if (user?.user_type !== 'recruiter') { router.push('/dashboard/applicant'); return }
    loadData()
  }, [isAuthenticated, user])

  const loadData = () => {
    if (!user) return
    const posts = getJobPosts().filter(p => p.user_id === user.id)
    setMyPosts(posts)
    const userData = getUserById(user.id)
    if (userData?.profile) setProfile(userData.profile)
  }

  const handleDelete = (id: string) => {
    if (!confirm('이 게시글을 삭제하시겠습니까?')) return
    deleteJobPost(id)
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

  if (!isAuthenticated || user?.user_type !== 'recruiter') {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center p-8">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">모집자 회원만 이용 가능합니다</h2>
          <button onClick={() => openLoginModal('login')} className="btn-primary mt-4">로그인하기</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      {/* Header */}
      <div className="bg-gradient-to-r from-dark-900 to-primary-950 py-10">
        <div className="container-max">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-primary-300 text-sm font-semibold mb-1">모집자 대시보드</p>
              <h1 className="text-2xl md:text-3xl font-black text-white">
                {profile?.company_name || user?.company_name || user?.email}
              </h1>
              <p className="text-white/50 text-sm mt-1">{user?.email}</p>
            </div>
            <Link href="/write/job" className="inline-flex items-center gap-2 px-5 py-3 bg-primary-600 text-white rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg self-start md:self-auto">
              <PlusCircle className="w-5 h-5" />
              모집공고 등록
            </Link>
          </div>
        </div>
      </div>

      <div className="container-max py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {[
            { label: '전체 공고', value: stats.total, icon: Briefcase, color: 'text-primary-600 bg-primary-50' },
            { label: '승인대기', value: stats.pending, icon: Clock, color: 'text-yellow-600 bg-yellow-50' },
            { label: '승인완료', value: stats.approved, icon: CheckCircle, color: 'text-green-600 bg-green-50' },
            { label: '총 조회수', value: stats.totalViews, icon: Eye, color: 'text-blue-600 bg-blue-50' },
          ].map((stat, i) => (
            <div key={i} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-dark-500">{stat.label}</p>
                <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center', stat.color)}>
                  <stat.icon className="w-4.5 h-4.5" />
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
              <h2 className="font-bold text-dark-900 flex items-center gap-2"><Building2 className="w-5 h-5 text-primary-600" />내 프로필</h2>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                { icon: Building2, label: '회사명', value: profile.company_name },
                { icon: Phone, label: '연락처', value: profile.phone || '미등록' },
                { icon: Mail, label: '이메일', value: profile.email || user?.email },
                { icon: MapPin, label: '모집지역', value: profile.region || '미등록' },
                { icon: Briefcase, label: '사업분야', value: profile.business_field || '미등록' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 bg-dark-50 rounded-xl p-3">
                  <item.icon className="w-4 h-4 text-primary-500 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-dark-400">{item.label}</p>
                    <p className="text-sm font-semibold text-dark-800 truncate">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Posts */}
        <div className="card overflow-hidden">
          <div className="p-5 border-b border-dark-100">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <h2 className="font-bold text-dark-900 text-lg flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary-600" />내 모집공고
              </h2>
              <div className="flex gap-1 bg-dark-100 rounded-xl p-1">
                {([
                  { key: 'all', label: '전체' },
                  { key: 'pending', label: '대기' },
                  { key: 'approved', label: '승인' },
                  { key: 'rejected', label: '반려' },
                ] as const).map(tab => (
                  <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                    className={cn('px-3 py-1.5 rounded-lg text-xs font-bold transition-all', activeTab === tab.key ? 'bg-white text-dark-900 shadow-sm' : 'text-dark-500 hover:text-dark-700')}>
                    {tab.label}
                    {tab.key !== 'all' && (
                      <span className="ml-1 text-xs opacity-70">({stats[tab.key]})</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <Briefcase className="w-12 h-12 text-dark-300 mx-auto mb-3" />
              <h3 className="text-dark-600 font-semibold mb-1">등록된 공고가 없습니다</h3>
              <p className="text-dark-400 text-sm mb-5">첫 번째 모집공고를 등록해보세요.</p>
              <Link href="/write/job" className="btn-primary">공고 등록하기</Link>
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
                          <span className="text-xs bg-dark-100 text-dark-600 px-2 py-0.5 rounded-full">{post.sales_method}</span>
                          <span className="text-xs bg-dark-100 text-dark-600 px-2 py-0.5 rounded-full">{post.region}</span>
                        </div>
                        {post.status === 'pending' && (
                          <div className="flex items-center gap-1.5 text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-lg px-3 py-1.5 mb-2 text-xs w-fit">
                            <AlertCircle className="w-3.5 h-3.5" />
                            관리자 승인 후 사이트에 노출됩니다
                          </div>
                        )}
                        <h3 className="font-bold text-dark-900 mb-1 truncate">{post.title}</h3>
                        <div className="flex items-center gap-3 text-xs text-dark-400">
                          <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{post.view_count}회</span>
                          <span>등록: {formatDate(post.created_at)}</span>
                          <span className="font-semibold text-primary-600">{post.payment_method}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {post.status === 'approved' && (
                          <Link href={`/jobs/${post.id}`} className="p-2 text-dark-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-all" title="보기">
                            <Eye className="w-4 h-4" />
                          </Link>
                        )}
                        <button onClick={() => handleDelete(post.id)} className="p-2 text-dark-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all" title="삭제">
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
        <div className="mt-6 bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-6 border border-primary-100">
          <h3 className="font-bold text-dark-900 mb-3">💡 모집공고 작성 팁</h3>
          <ul className="space-y-2 text-sm text-dark-600">
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />수수료/인센티브 조건을 구체적으로 작성할수록 지원이 빠릅니다.</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />판매 제품/서비스에 대한 상세한 설명을 포함해주세요.</li>
            <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />마감일을 설정하면 더욱 빠른 지원을 받을 수 있습니다.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
