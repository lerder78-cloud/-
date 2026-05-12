'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Search, MapPin, Briefcase, Filter, SortAsc, Building2, Users, Clock, Star, ChevronDown, X } from 'lucide-react'
import { getJobPosts, JobPost } from '@/lib/localStore'
import { cn, formatDateShort, isDeadlineSoon, REGIONS, INDUSTRIES, SALES_METHODS, PAYMENT_METHODS } from '@/lib/utils'

function JobCard({ post }: { post: JobPost }) {
  return (
    <Link href={`/jobs/${post.id}`} className="card p-5 block group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between mb-3">
        <div className="flex gap-2 flex-wrap">
          {post.is_premium && <span className="badge bg-amber-100 text-amber-800 border border-amber-200">PREMIUM</span>}
          {isDeadlineSoon(post.deadline) && <span className="badge bg-red-100 text-red-700 border border-red-200">마감임박</span>}
          <span className="badge bg-primary-100 text-primary-700 border border-primary-200">{post.sales_method}</span>
        </div>
        <span className="text-xs text-dark-400 flex-shrink-0 ml-2">{formatDateShort(post.created_at)}</span>
      </div>
      <h3 className="font-bold text-dark-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors leading-snug">{post.title}</h3>
      <p className="text-sm text-dark-500 mb-3 flex items-center gap-1.5">
        <Building2 className="w-3.5 h-3.5 flex-shrink-0" />{post.company_name}
      </p>
      <p className="text-sm text-dark-500 line-clamp-2 mb-4">{post.content}</p>
      <div className="flex flex-wrap gap-2 mb-4">
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2.5 py-1.5 rounded-lg font-medium">
          <MapPin className="w-3 h-3" />{post.region}
        </span>
        <span className="flex items-center gap-1 text-xs text-dark-500 bg-dark-50 px-2.5 py-1.5 rounded-lg font-medium">
          <Briefcase className="w-3 h-3" />{post.industry}
        </span>
      </div>
      <div className="flex items-center justify-between pt-3 border-t border-dark-100">
        <span className="text-xs font-bold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-lg">{post.payment_method}</span>
        <div className="flex items-center gap-3 text-xs text-dark-400">
          {post.deadline && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDateShort(post.deadline)} 마감</span>}
          <span className="flex items-center gap-1"><Users className="w-3 h-3" />{post.view_count}</span>
        </div>
      </div>
    </Link>
  )
}

export default function JobsPage() {
  const [posts, setPosts] = useState<JobPost[]>([])
  const [filtered, setFiltered] = useState<JobPost[]>([])
  const [search, setSearch] = useState('')
  const [region, setRegion] = useState('')
  const [industry, setIndustry] = useState('')
  const [salesMethod, setSalesMethod] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('')
  const [sortBy, setSortBy] = useState<'latest' | 'popular'>('latest')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const data = getJobPosts().filter(p => p.status === 'approved')
    setPosts(data)
    setFiltered(data)
  }, [])

  useEffect(() => {
    let result = [...posts]
    if (search) result = result.filter(p => p.title.includes(search) || p.company_name.includes(search) || p.content.includes(search) || p.industry.includes(search))
    if (region) result = result.filter(p => p.region.includes(region))
    if (industry) result = result.filter(p => p.industry.includes(industry))
    if (salesMethod) result = result.filter(p => p.sales_method === salesMethod)
    if (paymentMethod) result = result.filter(p => p.payment_method === paymentMethod)
    if (sortBy === 'popular') result.sort((a, b) => b.view_count - a.view_count)
    else result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    setFiltered(result)
  }, [posts, search, region, industry, salesMethod, paymentMethod, sortBy])

  const clearFilters = () => { setSearch(''); setRegion(''); setIndustry(''); setSalesMethod(''); setPaymentMethod('') }
  const hasFilters = search || region || industry || salesMethod || paymentMethod

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      {/* Page Header */}
      <div className="bg-gradient-to-br from-dark-900 to-primary-950 py-14 md:py-20">
        <div className="container-max text-center">
          <span className="inline-block px-3 py-1 bg-white/10 text-white/80 text-xs font-bold rounded-full mb-4">모집공고</span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">검증된 영업 프로젝트</h1>
          <p className="text-white/60 text-lg">관리자가 검증한 신뢰할 수 있는 모집공고만 노출됩니다</p>
          <p className="text-primary-300 font-bold mt-2 text-xl">{filtered.length}개 공고</p>
        </div>
      </div>

      <div className="container-max py-8">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-card p-4 mb-6">
          <div className="flex gap-3 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" />
              <input
                type="text"
                placeholder="키워드로 검색 (제목, 회사명, 업종...)"
                className="input-field pl-10 pr-4"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button onClick={() => setShowFilters(!showFilters)}
              className={cn('flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm transition-all',
                showFilters ? 'bg-primary-600 text-white border-primary-600' : 'bg-white text-dark-600 border-dark-200 hover:border-primary-300')}>
              <Filter className="w-4 h-4" />
              <span className="hidden sm:inline">필터</span>
              {hasFilters && <span className="w-2 h-2 bg-red-500 rounded-full" />}
            </button>
            <div className="relative">
              <select value={sortBy} onChange={e => setSortBy(e.target.value as 'latest' | 'popular')}
                className="input-field pl-3 pr-8 cursor-pointer appearance-none text-sm">
                <option value="latest">최신순</option>
                <option value="popular">인기순</option>
              </select>
            </div>
          </div>

          {showFilters && (
            <div className="border-t border-dark-100 pt-4 grid grid-cols-2 md:grid-cols-4 gap-3 animate-slide-down">
              <div>
                <label className="label text-xs">지역</label>
                <select className="input-field text-sm" value={region} onChange={e => setRegion(e.target.value)}>
                  <option value="">전체 지역</option>
                  {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-xs">업종</label>
                <select className="input-field text-sm" value={industry} onChange={e => setIndustry(e.target.value)}>
                  <option value="">전체 업종</option>
                  {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-xs">영업방식</label>
                <select className="input-field text-sm" value={salesMethod} onChange={e => setSalesMethod(e.target.value)}>
                  <option value="">전체 방식</option>
                  {SALES_METHODS.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="label text-xs">보수방식</label>
                <select className="input-field text-sm" value={paymentMethod} onChange={e => setPaymentMethod(e.target.value)}>
                  <option value="">전체 보수</option>
                  {PAYMENT_METHODS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
            </div>
          )}

          {hasFilters && (
            <div className="flex items-center gap-2 mt-3 pt-3 border-t border-dark-100">
              <span className="text-xs text-dark-500">적용된 필터:</span>
              {search && <span className="badge bg-primary-100 text-primary-700 gap-1">{search} <button onClick={() => setSearch('')}><X className="w-3 h-3" /></button></span>}
              {region && <span className="badge bg-primary-100 text-primary-700 gap-1">{region} <button onClick={() => setRegion('')}><X className="w-3 h-3" /></button></span>}
              {industry && <span className="badge bg-primary-100 text-primary-700 gap-1">{industry} <button onClick={() => setIndustry('')}><X className="w-3 h-3" /></button></span>}
              {salesMethod && <span className="badge bg-primary-100 text-primary-700 gap-1">{salesMethod} <button onClick={() => setSalesMethod('')}><X className="w-3 h-3" /></button></span>}
              {paymentMethod && <span className="badge bg-primary-100 text-primary-700 gap-1">{paymentMethod} <button onClick={() => setPaymentMethod('')}><X className="w-3 h-3" /></button></span>}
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(post => <JobCard key={post.id} post={post} />)}
          </div>
        )}
      </div>
    </div>
  )
}
