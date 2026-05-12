'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Briefcase, Building2, Phone, Clock, Users, Share2, Heart, MessageCircle, CheckCircle, Lock, Star } from 'lucide-react'
import { getJobPosts, incrementJobPostView, JobPost } from '@/lib/localStore'
import { useAuthStore } from '@/lib/store'
import { cn, formatDate, isDeadlineSoon } from '@/lib/utils'

export default function JobDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated, openLoginModal } = useAuthStore()
  const [post, setPost] = useState<JobPost | null>(null)
  const [showContact, setShowContact] = useState(false)
  const [liked, setLiked] = useState(false)
  const [relatedPosts, setRelatedPosts] = useState<JobPost[]>([])

  useEffect(() => {
    const id = params.id as string
    const posts = getJobPosts()
    const found = posts.find(p => p.id === id)
    if (found) {
      setPost(found)
      incrementJobPostView(id)
      // Related posts
      const related = posts.filter(p => p.status === 'approved' && p.id !== id && (p.industry === found.industry || p.region === found.region)).slice(0, 3)
      setRelatedPosts(related)
    }
  }, [params.id])

  if (!post) {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-dark-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Briefcase className="w-8 h-8 text-dark-400" />
          </div>
          <h3 className="text-lg font-bold text-dark-700 mb-2">게시글을 찾을 수 없습니다</h3>
          <Link href="/jobs" className="btn-primary mt-4">목록으로 돌아가기</Link>
        </div>
      </div>
    )
  }

  if (post.status !== 'approved') {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
          <h3 className="text-lg font-bold text-dark-700 mb-2">승인 대기 중인 게시글입니다</h3>
          <p className="text-dark-500 mb-4">관리자 승인 후 공개됩니다.</p>
          <Link href="/jobs" className="btn-primary">목록으로 돌아가기</Link>
        </div>
      </div>
    )
  }

  const handleShowContact = () => {
    if (!isAuthenticated) {
      openLoginModal('login')
      return
    }
    setShowContact(true)
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, url: window.location.href })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert('링크가 복사되었습니다!')
    }
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-dark-100">
        <div className="container-max py-3">
          <button onClick={() => router.back()} className="flex items-center gap-1.5 text-sm text-dark-500 hover:text-dark-800 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            모집공고 목록
          </button>
        </div>
      </div>

      <div className="container-max py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header Card */}
            <div className="card p-6 md:p-8">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex gap-2 flex-wrap">
                  {post.is_premium && <span className="badge bg-amber-100 text-amber-800 border border-amber-200 text-sm px-3 py-1">PREMIUM</span>}
                  {isDeadlineSoon(post.deadline) && <span className="badge bg-red-100 text-red-700 border border-red-200 text-sm px-3 py-1">마감임박</span>}
                  <span className="badge bg-primary-100 text-primary-700 border border-primary-200 text-sm px-3 py-1">{post.sales_method}</span>
                  <span className="badge status-approved text-sm px-3 py-1">모집중</span>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button onClick={() => setLiked(!liked)} className={cn('p-2 rounded-xl border transition-all', liked ? 'bg-red-50 border-red-200 text-red-500' : 'border-dark-200 text-dark-400 hover:text-red-400')}>
                    <Heart className={cn('w-5 h-5', liked && 'fill-current')} />
                  </button>
                  <button onClick={handleShare} className="p-2 rounded-xl border border-dark-200 text-dark-400 hover:text-dark-700 transition-all">
                    <Share2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <h1 className="text-2xl md:text-3xl font-black text-dark-900 mb-5 leading-tight">{post.title}</h1>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-5">
                {[
                  { icon: Building2, label: '회사명', value: post.company_name },
                  { icon: Briefcase, label: '업종', value: post.industry },
                  { icon: MapPin, label: '모집지역', value: post.region },
                  { icon: Star, label: '영업방식', value: post.sales_method },
                  { icon: Clock, label: '보수방식', value: post.payment_method },
                  { icon: Users, label: '조회수', value: `${post.view_count}명` },
                ].map((item, i) => (
                  <div key={i} className="bg-dark-50 rounded-xl p-3">
                    <p className="text-xs text-dark-400 mb-1 flex items-center gap-1"><item.icon className="w-3 h-3" />{item.label}</p>
                    <p className="font-semibold text-dark-800 text-sm">{item.value}</p>
                  </div>
                ))}
              </div>

              {post.deadline && (
                <div className={cn('flex items-center gap-2 p-3 rounded-xl text-sm font-medium', isDeadlineSoon(post.deadline) ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-dark-50 text-dark-600')}>
                  <Clock className="w-4 h-4" />
                  모집 마감: {formatDate(post.deadline)}
                  {isDeadlineSoon(post.deadline) && ' (마감 임박!)'}
                </div>
              )}
            </div>

            {/* Content */}
            <div className="card p-6 md:p-8">
              <h2 className="text-lg font-bold text-dark-900 mb-5 pb-3 border-b border-dark-100">상세 내용</h2>
              <div className="prose prose-sm max-w-none">
                <p className="text-dark-700 leading-relaxed whitespace-pre-wrap">{post.content}</p>
              </div>
            </div>

            {/* Related Posts */}
            {relatedPosts.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-bold text-dark-900 mb-5">비슷한 공고</h2>
                <div className="space-y-3">
                  {relatedPosts.map(related => (
                    <Link key={related.id} href={`/jobs/${related.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-50 transition-colors group">
                      <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-primary-600" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-dark-800 group-hover:text-primary-600 transition-colors text-sm line-clamp-1">{related.title}</p>
                        <p className="text-xs text-dark-400">{related.company_name} · {related.region}</p>
                      </div>
                      <span className="text-xs bg-primary-50 text-primary-700 px-2 py-1 rounded-lg font-medium flex-shrink-0">{related.payment_method}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Contact Card */}
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-bold text-dark-900 mb-5">담당자 연락하기</h3>

              {showContact ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-green-700 mb-2">
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-semibold text-sm">연락처 공개</span>
                    </div>
                    <p className="text-dark-800 font-bold flex items-center gap-2">
                      <Phone className="w-4 h-4 text-green-600" />
                      {post.contact}
                    </p>
                  </div>
                  <p className="text-xs text-dark-400 text-center">연락처는 본인 확인 후 직접 연락하시기 바랍니다.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-dark-50 rounded-xl p-4 text-center">
                    <Lock className="w-8 h-8 text-dark-400 mx-auto mb-2" />
                    <p className="text-sm text-dark-600 font-medium">로그인 후 연락처를 확인할 수 있습니다</p>
                    <p className="text-xs text-dark-400 mt-1">개인정보 보호를 위해 로그인이 필요합니다</p>
                  </div>
                  <button onClick={handleShowContact} className="btn-primary w-full py-3.5 text-base">
                    <Phone className="w-5 h-5" />
                    연락처 확인하기
                  </button>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-dark-100">
                <Link href="/contact" className="flex items-center justify-center gap-2 w-full py-3 bg-dark-50 text-dark-700 rounded-xl font-semibold text-sm hover:bg-dark-100 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  운영자에게 문의하기
                </Link>
              </div>

              {/* KakaoTalk */}
              <a href="https://open.kakao.com/o/connectin" target="_blank" rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 w-full py-3 bg-[#FEE500] text-[#3C1E1E] rounded-xl font-bold text-sm hover:bg-yellow-300 transition-colors">
                <MessageCircle className="w-4 h-4" />
                카카오톡으로 상담하기
              </a>
            </div>

            {/* Meta Info */}
            <div className="card p-5">
              <h3 className="font-bold text-dark-800 mb-3 text-sm">공고 정보</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">등록일</span>
                  <span className="text-dark-700 font-medium">{formatDate(post.created_at)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">조회수</span>
                  <span className="text-dark-700 font-medium">{post.view_count}회</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-dark-400">상태</span>
                  <span className="text-green-700 font-semibold">모집중</span>
                </div>
              </div>
            </div>

            {/* Write Post CTA */}
            <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl p-5 text-white">
              <h3 className="font-bold mb-2">영업인이신가요?</h3>
              <p className="text-white/80 text-sm mb-4">프로필을 등록하고 더 많은 기회를 잡으세요.</p>
              <Link href="/write/applicant" className="block w-full py-2.5 bg-white text-primary-700 rounded-xl font-bold text-sm text-center hover:bg-primary-50 transition-colors">
                프로필 등록하기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
