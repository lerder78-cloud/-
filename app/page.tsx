'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Users, Briefcase, TrendingUp, Star, MapPin, Clock, ChevronRight, Building2, User, MessageCircle, Phone, Shield, Zap, Target, Award } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { getJobPosts, getApplicantPosts, JobPost, ApplicantPost } from '@/lib/localStore'
import { cn, formatDateShort, isDeadlineSoon, REGIONS, INDUSTRIES } from '@/lib/utils'

function JobCard({ post }: { post: JobPost }) {
  return (
    <Link href={`/jobs/${post.id}`} className="card p-5 block group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className="flex gap-2 flex-wrap">
          {post.is_premium && <span className="badge bg-amber-100 text-amber-800 border border-amber-200">PREMIUM</span>}
          {isDeadlineSoon(post.deadline) && <span className="badge bg-red-100 text-red-700 border border-red-200 animate-pulse">마감임박</span>}
          <span className="badge bg-primary-100 text-primary-700 border border-primary-200">{post.sales_method}</span>
        </div>
        <span className="text-xs text-dark-400">{formatDateShort(post.created_at)}</span>
      </div>
      <h3 className="font-bold text-dark-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">{post.title}</h3>
      <p className="text-sm text-dark-500 mb-3 flex items-center gap-1">
        <Building2 className="w-3.5 h-3.5" />{post.company_name}
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2 py-1 rounded-lg">
          <MapPin className="w-3 h-3" />{post.region}
        </span>
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2 py-1 rounded-lg">
          <Briefcase className="w-3 h-3" />{post.industry}
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-dark-100">
        <span className="text-xs font-semibold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-lg">{post.payment_method}</span>
        <span className="text-xs text-dark-400 flex items-center gap-1">
          <Users className="w-3 h-3" />{post.view_count}명 조회
        </span>
      </div>
    </Link>
  )
}

function ApplicantCard({ post }: { post: ApplicantPost }) {
  return (
    <Link href={`/applicants/${post.id}`} className="card p-5 block group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {post.name[0]}
        </div>
        <div>
          <p className="font-bold text-dark-900 group-hover:text-primary-600 transition-colors">{post.name}</p>
          <p className="text-xs text-dark-500">경력 {post.experience}</p>
        </div>
        <span className="ml-auto text-xs text-dark-400">{formatDateShort(post.created_at)}</span>
      </div>
      <h3 className="font-semibold text-dark-800 text-sm mb-3 line-clamp-2">{post.title}</h3>
      <div className="flex flex-wrap gap-2 mb-3">
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2 py-1 rounded-lg">
          <MapPin className="w-3 h-3" />{post.available_region}
        </span>
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2 py-1 rounded-lg">
          <Star className="w-3 h-3" />{post.specialty}
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-dark-100">
        <span className="text-xs font-semibold text-accent-600 bg-accent-50 px-2.5 py-1 rounded-lg">{post.desired_payment}</span>
        <span className="text-xs text-dark-400 flex items-center gap-1">
          <Users className="w-3 h-3" />{post.view_count}명 조회
        </span>
      </div>
    </Link>
  )
}

export default function HomePage() {
  const { openLoginModal } = useAuthStore()
  const [jobPosts, setJobPosts] = useState<JobPost[]>([])
  const [applicantPosts, setApplicantPosts] = useState<ApplicantPost[]>([])

  useEffect(() => {
    setJobPosts(getJobPosts().filter(p => p.status === 'approved').slice(0, 6))
    setApplicantPosts(getApplicantPosts().filter(p => p.status === 'approved').slice(0, 4))
  }, [])

  const stats = [
    { label: '등록된 영업인', value: '2,400+', icon: Users },
    { label: '성사 프로젝트', value: '1,800+', icon: Target },
    { label: '파트너 기업', value: '680+', icon: Building2 },
    { label: '성사율', value: '94%', icon: TrendingUp },
  ]

  const features = [
    {
      icon: Shield,
      title: '검증된 영업 파트너',
      desc: '실적 기반 영업인 검증 시스템으로 신뢰할 수 있는 파트너를 만나세요. 허위 정보 없이 실제 성과로 증명합니다.',
      color: 'from-blue-500 to-primary-600',
    },
    {
      icon: Target,
      title: '성과 기반 매칭',
      desc: '고정비용 없이 성과에 따른 수수료만 지급하세요. 사업주의 리스크를 최소화하고 영업인의 동기를 극대화합니다.',
      color: 'from-primary-600 to-accent-600',
    },
    {
      icon: Zap,
      title: '빠른 매칭',
      desc: '공고 등록 후 평균 24시간 내 매칭 시작. 복잡한 채용 절차 없이 바로 영업을 시작할 수 있습니다.',
      color: 'from-accent-500 to-pink-500',
    },
  ]

  const reviews = [
    { name: '김대표', company: '테크솔루션(주)', type: '사업주', rating: 5, content: '공고 올린 지 4시간 만에 검증된 영업인 3명이 지원했어요. 지금까지 쓴 플랫폼 중 제일 빠르고 퀄리티가 달랐습니다.' },
    { name: '이대표', company: '오피스원코리아', type: '사업주', rating: 4, content: '신원인증과 신뢰점수 시스템이 있어서 사기 걱정 없이 계약할 수 있었어요. 이제 영업인력 채용은 무조건 여기서만 합니다.' },
    { name: '최대표', company: '브루밍F&B', type: '사업주', rating: 5, content: '기존에 채용공고 올려도 영업 경력자를 못 구했는데, 커넥트인에선 3일 만에 실무 가능한 분을 매칭받았습니다.' },
    { name: '박사장', company: '리얼에셋그룹', type: '사업주', rating: 4, content: '지역 기반 영업인을 찾기가 힘들었는데, 지역 필터 덕분에 부산 전문 영업인을 바로 찾았어요.' },
  ]

  const howToRecruiter = ['회원가입 (모집자)', '모집글 작성', '관리자 승인', '영업인 매칭']
  const howToApplicant = ['회원가입 (지원자)', '프로필 작성', '관리자 승인', '모집공고 지원']

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="hero-gradient relative overflow-hidden min-h-screen flex items-center">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent-600/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-800/10 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="container-max relative z-10 py-32 md:py-40">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              성과 기반 영업매칭 플랫폼
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
              영업사원 뽑지 마세요.<br />
              <span className="gradient-text bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">성과만 사세요.</span>
            </h1>

            <p className="text-xl md:text-2xl text-white/70 mb-4 font-medium">
              사업주와 영업인을 잇는 성과 기반 영업매칭 플랫폼
            </p>
            <p className="text-white/50 mb-12 text-lg">
              검증된 영업 파트너와 함께 매출을 만들어 가세요
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link href="/write/job" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary-700 font-bold rounded-2xl hover:bg-primary-50 transition-all shadow-2xl hover:shadow-primary-500/30 hover:-translate-y-0.5 text-lg">
                <Building2 className="w-5 h-5" />
                영업인 모집하기
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/applicants" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-2xl border border-white/30 hover:bg-white/20 transition-all backdrop-blur-sm hover:-translate-y-0.5 text-lg">
                <User className="w-5 h-5" />
                영업할 회사 찾기
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
                  <stat.icon className="w-5 h-5 text-primary-300 mx-auto mb-2" />
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-xs text-white/50 mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40">
          <span className="text-xs">스크롤</span>
          <div className="w-px h-8 bg-white/20 animate-pulse" />
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="page-section bg-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-primary-50 text-primary-700 text-sm font-bold rounded-full mb-4">왜 커넥트인인가요?</span>
            <h2 className="section-title mb-4">검증된 영업 파트너와<br />성과를 만드세요</h2>
            <p className="text-dark-500 text-lg max-w-2xl mx-auto">
              커넥트인은 사업주와 영업인 모두에게 공정하고 효율적인<br />
              성과 기반 영업 생태계를 제공합니다.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((f, i) => (
              <div key={i} className="text-center group">
                <div className={cn('w-16 h-16 bg-gradient-to-br rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:shadow-xl group-hover:-translate-y-1 transition-all', f.color)}>
                  <f.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-900 mb-3">{f.title}</h3>
                <p className="text-dark-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Value Props */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl p-8 border border-primary-200">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-900">사업주/모집자</h3>
              </div>
              <ul className="space-y-3">
                {[
                  '채용 리스크 없이 검증된 영업인과 협업',
                  '성과 기반 수수료로 고정비용 절감',
                  '지역별·업종별 전문 영업인 매칭',
                  '관리자 검증된 신뢰할 수 있는 영업인 풀',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-dark-700">
                    <CheckCircle className="w-5 h-5 text-primary-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/write/job" className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-colors">
                모집글 등록하기 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-gradient-to-br from-accent-50 to-accent-100 rounded-3xl p-8 border border-accent-200">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-900">영업인/지원자</h3>
              </div>
              <ul className="space-y-3">
                {[
                  '다양한 업종의 영업 프로젝트 탐색',
                  '성과에 따른 높은 수익 창출 가능',
                  '원하는 지역·분야 맞춤 매칭',
                  '경력 없이도 도전할 수 있는 다양한 기회',
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-dark-700">
                    <CheckCircle className="w-5 h-5 text-accent-600 flex-shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/applicants" className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-accent-600 text-white rounded-xl font-semibold text-sm hover:bg-accent-700 transition-colors">
                프로필 등록하기 <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Job Posts Preview */}
      <section className="page-section bg-dark-50">
        <div className="container-max">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded-full mb-2">최신 모집공고</span>
              <h2 className="section-title">검증된 영업 프로젝트</h2>
            </div>
            <Link href="/jobs" className="hidden sm:flex items-center gap-1 text-primary-600 font-semibold hover:text-primary-700 text-sm">
              전체보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {jobPosts.map(post => <JobCard key={post.id} post={post} />)}
          </div>

          <div className="text-center sm:hidden">
            <Link href="/jobs" className="btn-secondary">전체 모집공고 보기</Link>
          </div>
        </div>
      </section>

      {/* Applicant Posts Preview */}
      <section className="page-section bg-white">
        <div className="container-max">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 text-xs font-bold rounded-full mb-2">영업인 프로필</span>
              <h2 className="section-title">검증된 영업 파트너</h2>
            </div>
            <Link href="/applicants" className="hidden sm:flex items-center gap-1 text-accent-600 font-semibold hover:text-accent-700 text-sm">
              전체보기 <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {applicantPosts.map(post => <ApplicantCard key={post.id} post={post} />)}
          </div>

          <div className="text-center sm:hidden">
            <Link href="/applicants" className="btn-secondary">전체 영업인 프로필 보기</Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="page-section bg-dark-900 text-white">
        <div className="container-max">
          <div className="text-center mb-14">
            <span className="inline-block px-4 py-1.5 bg-white/10 text-white/80 text-sm font-bold rounded-full mb-4">이용 방법</span>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">간단한 4단계로 시작하세요</h2>
            <p className="text-white/50">복잡한 절차 없이 바로 시작할 수 있습니다</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Recruiter */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">모집자 (영업인을 찾는 분)</h3>
              </div>
              <div className="space-y-4">
                {howToRecruiter.map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-primary-600/20 border border-primary-500/30 rounded-full flex items-center justify-center text-primary-400 font-bold text-sm flex-shrink-0">
                      {i + 1}
                    </div>
                    <div className="flex-1 h-px bg-white/10" style={{ display: i < howToRecruiter.length - 1 ? undefined : 'none' }} />
                    <p className="text-white/80 font-medium">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <Link href="/write/job" className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 text-white rounded-xl font-semibold text-sm hover:bg-primary-700 transition-colors">
                  지금 모집글 등록하기 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Applicant */}
            <div>
              <div className="flex items-center gap-3 mb-7">
                <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-xl font-bold">지원자 (영업할 곳을 찾는 분)</h3>
              </div>
              <div className="space-y-4">
                {howToApplicant.map((step, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-accent-600/20 border border-accent-500/30 rounded-full flex items-center justify-center text-accent-400 font-bold text-sm flex-shrink-0">
                      {i + 1}
                    </div>
                    <p className="text-white/80 font-medium">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-7">
                <Link href="/write/applicant" className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent-600 text-white rounded-xl font-semibold text-sm hover:bg-accent-700 transition-colors">
                  지금 프로필 등록하기 <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="page-section bg-dark-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-bold rounded-full mb-3">실제 후기</span>
            <h2 className="section-title">커넥트인으로 성과를 낸 분들</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {reviews.map((review, i) => (
              <div key={i} className="card p-5">
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-dark-700 text-sm leading-relaxed mb-4">"{review.content}"</p>
                <div className="border-t border-dark-100 pt-3">
                  <p className="font-bold text-dark-900 text-sm">{review.name}</p>
                  <p className="text-xs text-dark-500">{review.company} · {review.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="page-section bg-white">
        <div className="container-max">
          <div className="bg-gradient-to-br from-dark-900 via-primary-950 to-dark-900 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden">
            <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-black text-white mb-4">지금 바로 시작하세요</h2>
              <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
                성과 기반 영업으로 사업주는 비용을 줄이고,<br className="hidden sm:block" />
                영업인은 더 많은 수익을 만드세요.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button onClick={() => openLoginModal('register')} className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-dark-900 font-bold rounded-2xl hover:bg-dark-100 transition-all text-lg">
                  무료로 시작하기 <ArrowRight className="w-5 h-5" />
                </button>
                <Link href="/contact" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all text-lg">
                  <MessageCircle className="w-5 h-5" />
                  운영자 상담하기
                </Link>
              </div>
              {/* Kakao */}
              <a href="https://open.kakao.com/o/connectin" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#FEE500] text-[#3C1E1E] rounded-xl font-bold text-sm hover:bg-yellow-300 transition-colors shadow-lg">
                <MessageCircle className="w-4 h-4" />
                카카오톡으로 상담하기
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
