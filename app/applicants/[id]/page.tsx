'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, MapPin, Star, Phone, Users, Share2, Heart, MessageCircle, CheckCircle, Lock, Clock, Briefcase, User } from 'lucide-react'
import { getApplicantPosts, incrementApplicantPostView, ApplicantPost } from '@/lib/localStore'
import { useAuthStore } from '@/lib/store'
import { cn, formatDate } from '@/lib/utils'

export default function ApplicantDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { isAuthenticated, openLoginModal } = useAuthStore()
  const [post, setPost] = useState<ApplicantPost | null>(null)
  const [showContact, setShowContact] = useState(false)
  const [liked, setLiked] = useState(false)
  const [relatedPosts, setRelatedPosts] = useState<ApplicantPost[]>([])

  useEffect(() => {
    const id = params.id as string
    const posts = getApplicantPosts()
    const found = posts.find(p => p.id === id)
    if (found) {
      setPost(found)
      incrementApplicantPostView(id)
      const related = posts.filter(p => p.status === 'approved' && p.id !== id && (p.specialty === found.specialty || p.available_region === found.available_region)).slice(0, 3)
      setRelatedPosts(related)
    }
  }, [params.id])

  if (!post) {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <h3 className="text-lg font-bold text-dark-700 mb-2">게시글을 찾을 수 없습니다</h3>
          <Link href="/applicants" className="btn-primary mt-4">목록으로</Link>
        </div>
      </div>
    )
  }

  if (post.status !== 'approved') {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center">
          <Clock className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-dark-700 mb-2">승인 대기 중인 프로필입니다</h3>
          <Link href="/applicants" className="btn-primary mt-4">목록으로</Link>
        </div>
      </div>
    )
  }

  const handleShowContact = () => {
    if (!isAuthenticated) { openLoginModal('login'); return }
    setShowContact(true)
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      <div className="bg-white border-b border-dark-100">
        <div className="container-max py-3">
          <button onClick={() => router.back()} className="flex items-center gap-1.5 text-sm text-dark-500 hover:text-dark-800 transition-colors">
            <ArrowLeft className="w-4 h-4" />영업인 목록
          </button>
        </div>
      </div>

      <div className="container-max py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className="card p-6 md:p-8">
              <div className="flex items-start gap-5 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white font-black text-3xl flex-shrink-0 shadow-lg">
                  {post.name[0]}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h1 className="text-2xl font-black text-dark-900 mb-1">{post.name}</h1>
                      <p className="text-dark-500 text-sm">영업경력 <span className="font-bold text-primary-600">{post.experience}</span></p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setLiked(!liked)} className={cn('p-2 rounded-xl border transition-all', liked ? 'bg-red-50 border-red-200 text-red-500' : 'border-dark-200 text-dark-400')}>
                        <Heart className={cn('w-5 h-5', liked && 'fill-current')} />
                      </button>
                      <button onClick={() => { navigator.clipboard?.writeText(window.location.href); alert('링크 복사!') }} className="p-2 rounded-xl border border-dark-200 text-dark-400">
                        <Share2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <h2 className="text-lg font-bold text-dark-900 mb-4 pb-3 border-b border-dark-100">{post.title}</h2>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { icon: Star, label: '전문분야', value: post.specialty },
                  { icon: MapPin, label: '가능지역', value: post.available_region },
                  { icon: Briefcase, label: '영업경력', value: post.experience },
                  { icon: User, label: '희망보수', value: post.desired_payment },
                  { icon: Phone, label: '연락방법', value: post.contact_method },
                  { icon: Users, label: '조회수', value: `${post.view_count}명` },
                ].map((item, i) => (
                  <div key={i} className="bg-dark-50 rounded-xl p-3">
                    <p className="text-xs text-dark-400 mb-1 flex items-center gap-1"><item.icon className="w-3 h-3" />{item.label}</p>
                    <p className="font-semibold text-dark-800 text-sm">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Introduction */}
            <div className="card p-6 md:p-8">
              <h2 className="text-lg font-bold text-dark-900 mb-5 pb-3 border-b border-dark-100">자기소개</h2>
              <p className="text-dark-700 leading-relaxed whitespace-pre-wrap">{post.introduction}</p>
            </div>

            {/* Related */}
            {relatedPosts.length > 0 && (
              <div className="card p-6">
                <h2 className="text-lg font-bold text-dark-900 mb-4">비슷한 영업인</h2>
                <div className="space-y-3">
                  {relatedPosts.map(r => (
                    <Link key={r.id} href={`/applicants/${r.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-dark-50 transition-colors group">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                        {r.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-dark-800 group-hover:text-primary-600 text-sm">{r.name}</p>
                        <p className="text-xs text-dark-400">{r.specialty} · {r.experience}</p>
                      </div>
                      <span className="text-xs bg-accent-50 text-accent-700 px-2 py-1 rounded-lg font-medium">{r.desired_payment}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="card p-6 sticky top-24">
              <h3 className="text-lg font-bold text-dark-900 mb-5">이 영업인 픽업하기</h3>

              {showContact ? (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 text-green-700 mb-2">
                      <CheckCircle className="w-4 h-4" />
                      <span className="font-semibold text-sm">연락처 공개</span>
                    </div>
                    <p className="text-dark-700 text-sm font-medium">{post.contact_method}</p>
                    <p className="text-xs text-dark-400 mt-1">위 방법으로 연락해주세요</p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-dark-50 rounded-xl p-4 text-center">
                    <Lock className="w-8 h-8 text-dark-400 mx-auto mb-2" />
                    <p className="text-sm text-dark-600 font-medium">로그인 후 연락 가능</p>
                    <p className="text-xs text-dark-400 mt-1">개인정보 보호를 위해 로그인이 필요합니다</p>
                  </div>
                  <button onClick={handleShowContact} className="btn-primary w-full py-3.5 text-base">
                    <Phone className="w-5 h-5" />연락하기
                  </button>
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-dark-100">
                <Link href="/contact" className="flex items-center justify-center gap-2 w-full py-3 bg-dark-50 text-dark-700 rounded-xl font-semibold text-sm hover:bg-dark-100">
                  <MessageCircle className="w-4 h-4" />운영자에게 문의하기
                </Link>
              </div>
              <a href="https://open.kakao.com/o/connectin" target="_blank" rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 w-full py-3 bg-[#FEE500] text-[#3C1E1E] rounded-xl font-bold text-sm hover:bg-yellow-300">
                <MessageCircle className="w-4 h-4" />카카오톡 상담
              </a>
            </div>

            <div className="card p-5">
              <h3 className="font-bold text-dark-800 mb-3 text-sm">프로필 정보</h3>
              <div className="space-y-2">
                <div className="flex justify-between text-sm"><span className="text-dark-400">등록일</span><span className="font-medium">{formatDate(post.created_at)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-dark-400">조회수</span><span className="font-medium">{post.view_count}회</span></div>
                <div className="flex justify-between text-sm"><span className="text-dark-400">상태</span><span className="text-green-700 font-semibold">활동중</span></div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-accent-600 to-primary-600 rounded-2xl p-5 text-white">
              <h3 className="font-bold mb-2">영업인 찾으시나요?</h3>
              <p className="text-white/80 text-sm mb-4">모집글을 등록하고 검증된 영업인을 만나보세요.</p>
              <Link href="/write/job" className="block w-full py-2.5 bg-white text-accent-700 rounded-xl font-bold text-sm text-center hover:bg-accent-50">
                모집글 등록하기
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
