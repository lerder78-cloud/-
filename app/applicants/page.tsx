'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, MapPin, Star, Filter, Users, X, Briefcase } from 'lucide-react'
import { getApplicantPosts, ApplicantPost } from '@/lib/localStore'
import { cn, formatDateShort, REGIONS, INDUSTRIES, EXPERIENCE_LEVELS, PAYMENT_METHODS } from '@/lib/utils'

function ApplicantCard({ post }: { post: ApplicantPost }) {
  return (
    <Link href={`/applicants/${post.id}`} className="card p-5 block group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-black text-lg flex-shrink-0 shadow-lg">
          {post.name[0]}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-black text-dark-900 group-hover:text-primary-600 transition-colors">{post.name}</p>
          <p className="text-xs text-dark-500 mt-0.5">경력 <span className="font-semibold text-primary-600">{post.experience}</span></p>
        </div>
        <span className="text-xs text-dark-400 flex-shrink-0">{formatDateShort(post.created_at)}</span>
      </div>
      <h3 className="font-semibold text-dark-800 text-sm mb-3 line-clamp-2 leading-snug">{post.title}</h3>
      <p className="text-xs text-dark-500 line-clamp-2 mb-4 leading-relaxed">{post.introduction}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2.5 py-1.5 rounded-lg font-medium">
          <MapPin className="w-3 h-3" />{post.available_region}
        </span>
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2.5 py-1.5 rounded-lg font-medium">
          <Star className="w-3 h-3" />{post.specialty}
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-dark-100">
        <span className="text-xs font-bold text-accent-600 bg-accent-50 px-3 py-1.5 rounded-lg">{post.desired_payment}</span>
        <span className="text-xs text-dark-400 flex items-center gap-1">
          <Users className="w-3 h-3" />{post.view_count}명 조회
        </span>
      </div>
    </Link>
  )
}

export default function ApplicantsPage() {
  const [posts, setPosts] = useState<ApplicantPost[]>([])
  const [filtered, setFiltered] = useState<ApplicantPost[]>([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const [specialty, setSpecialty] = useState('')
  const [experience, setExperience] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const data = getApplicantPosts().filter(p => p.status === 'approved')
    setPosts(data)
    setFiltered(data)
  }, [])

  useEffect(() => {
    let result = [...posts]
    if (search) result = result.filter(p => p.title.includes(search) || p.name.includes(search) || p.specialty.includes(search) || p.introduction.includes(search))
    if (region) result = result.filter(p => p.available_region.includes(region))
    if (specialty) result = result.filter(p => p.specialty.includes(specialty))
    if (experience) result = result.filter(p => p.experience.includes(experience))
    if (paymentMethod) result = result.filter(p => p.desired_payment === paymentMethod)
    if (sortBy === 'popular') result.sort((a, b) => b.view_count - a.view_count)
    else result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    setFiltered(result)
  }, [posts, search, region, specialty, experience, paymentMethod, sortBy])

  const clearFilters = () => { setSearch(''); setRegion(''); setSpecialty(''); setExperience(''); setPaymentMethod('') }
  const hasFilters = search || region || specialty || experience || paymentMethod

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-dark-900 to-accent-950 py-14 md:py-20">
        <div className="container-max text-center">
          <span className="inline-block px-3 py-1 bg-white/10 text-white/80 text-xs font-bold rounded-full mb-4">영업인 프로필</span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">검증된 영업 파트너</h1>
          <p className="text-white/60 text-lg">관리자가 검증한 신뢰할 수 있는 영업인 프로필만 노출됩니다</p>
          <p className="text-accent-300 font-bold mt-2 text-xl">{filtered.length}명의 영업인</p>
        </div>
      </div>

      <div className="container-max py-8">
        {/* Search & Filter */}
        <div className="bg-white rounded-2xl shadow-card p-4 mb-6">
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder="이름, 전문분야, 키워드로 검색..."
                className="input-field pl-10"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className={cn('flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all',
                showFilters ? 'bg-accent-600 text-white border-accent-600' : 'bg-white text-dark-600 border-dark-200 hover:border-accent-300')}>
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">필터</span>
              {hasFilters && <span className="w-2 h-2 bg-red-500 rounded-full" />}
            </button>
            <select value={sortBy} onChange={e => setSortBy(e.target.value as 'latest' | 'popular')}
              className="input-field text-sm cursor-pointer">
              <option value="latest">최신순</option>
              <option value="popular">인기순</option>
            </select>
          </div>

          {showFilters && (
            <div className="border-t border-dark-100 pt-4 grid grid-cols-2 md:grid-cols-4 gap-3 animate-slide-down">
              <div>
                <label className="label text-xs">가능지역</label>
                <select className="input-field text-sm" value={region} onChange={e => setRegion(e.target.value)}>
                  <option value="">전체 지역</option>
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-xs">전문분야</label>
                <select className="input-field text-sm" value={specialty} onChange={e => setSpecialty(e.target.value)}>
                  <option value="">전체 분야</option>
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-xs">경력</label>
                <select className="input-field text-sm" value={experience} onChange={e => setExperience(e.target.value)}>
                  <option value="">전체 경력</option>
                  {EXPERIENCE_LEVELS.map(e => <option key={e} value={e}>{e}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-xs">희망 보수</label>
                <select className="input-field text-sm" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                  <option value="">전체</option>
                  {PAYMENT_METHODS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
          )}

          {hasFilters && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-dark-100 flex-wrap">
              <span className="text-xs text-dark-500">적용된 필터:</span>
              {[search && { val: search, clear: () => setSearch('') }, region && { val: region, clear: () => setRegion('') }, specialty && { val: specialty, clear: () => setSpecialty('') }, experience && { val: experience, clear: () => setExperience('') }, paymentMethod && { val: paymentMethod, clear: () => setPaymentMethod('') }].filter(Boolean).map((f: any, i) => (
                <span key={i} className="badge bg-accent-100 text-accent-700 gap-1 cursor-pointer" onClick={f.clear}>
                  {f.val} <X className="w-3 h-3" />
                </span>
              ))}
              <button onClick={clearFilters} className="text-xs text-red-500 hover:text-red-700 ml-2 font-medium">전체 초기화</button>
            </div>
          )}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-dark-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-dark-400" />
            </div>
            <h3 className="text-lg font-bold text-dark-700 mb-2">검색 결과가 없습니다</h3>
            <p className="text-dark-400 mb-6">다른 키워드나 필터로 다시 검색해보세요.</p>
            <button onClick={clearFilters} className="btn-primary">필터 초기화</button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map(post => <ApplicantCard key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </div>
  )
}
