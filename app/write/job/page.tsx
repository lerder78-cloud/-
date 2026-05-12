'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Briefcase, CheckCircle, Loader2, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { createJobPost } from '@/lib/localStore'
import { REGIONS, INDUSTRIES, SALES_METHODS, PAYMENT_METHODS, cn } from '@/lib/utils'

export default function WriteJobPage() {
  const router = useRouter()
  const { isAuthenticated, user, openLoginModal } = useAuthStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    title: '', company_name: '', industry: '', region: '', sales_method: '', payment_method: '', content: '', contact: '', deadline: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!isAuthenticated) { openLoginModal('login'); return }
    if (user?.user_type !== 'recruiter') { router.push('/dashboard/applicant'); return }
    if (user?.company_name) setForm(p => ({ ...p, company_name: user.company_name || '' }))
  }, [isAuthenticated, user])

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.title.trim()) errs.title = '제목을 입력해주세요.'
    if (!form.company_name.trim()) errs.company_name = '회사명을 입력해주세요.'
    if (!form.industry) errs.industry = '업종을 선택해주세요.'
    if (!form.region) errs.region = '모집지역을 선택해주세요.'
    if (!form.sales_method) errs.sales_method = '영업방식을 선택해주세요.'
    if (!form.payment_method) errs.payment_method = '보수방식을 선택해주세요.'
    if (!form.content.trim() || form.content.length < 20) errs.content = '상세 내용을 20자 이상 입력해주세요.'
    if (!form.contact.trim()) errs.contact = '담당자 연락처를 입력해주세요.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 800))
    createJobPost({ ...form, user_id: user!.id })
    setIsSubmitting(false)
    setSubmitted(true)
  }

  if (!isAuthenticated || user?.user_type !== 'recruiter') {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center p-8">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-dark-800 mb-2">모집자 회원만 이용 가능합니다</h2>
          <p className="text-dark-500 mb-5">모집자 계정으로 로그인해주세요.</p>
          <button onClick={() => openLoginModal('login')} className="btn-primary">로그인하기</button>
        </div>
      </div>
    )
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl p-10 shadow-card max-w-md mx-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-dark-900 mb-3">모집글이 등록되었습니다!</h2>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <p className="text-yellow-800 font-semibold text-sm mb-1">📋 관리자 승인 대기 중</p>
            <p className="text-yellow-700 text-sm">관리자가 검토 후 승인하면 사이트에 노출됩니다. 보통 1-2 영업일 이내에 처리됩니다.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/recruiter" className="flex-1 btn-primary py-3">대시보드로 이동</Link>
            <Link href="/jobs" className="flex-1 btn-secondary py-3">모집공고 보기</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      <div className="bg-white border-b border-dark-100">
        <div className="container-max py-3">
          <Link href="/dashboard/recruiter" className="flex items-center gap-1.5 text-sm text-dark-500 hover:text-dark-800">
            <ArrowLeft className="w-4 h-4" />대시보드로
          </Link>
        </div>
      </div>

      <div className="container-max py-10 max-w-3xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-dark-900">모집공고 작성</h1>
          </div>
          <p className="text-dark-500 ml-13">작성된 글은 관리자 검토 후 승인 시 사이트에 노출됩니다.</p>
        </div>

        {/* Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-blue-800 font-semibold text-sm">승인 후 노출 안내</p>
            <p className="text-blue-700 text-sm mt-0.5">모집글 작성 완료 후 관리자 승인 과정을 거칩니다. 허위 정보 작성 시 계정이 제한될 수 있습니다.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-dark-900 mb-5 pb-3 border-b border-dark-100">기본 정보</h2>
            <div className="space-y-4">
              <div>
                <label className="label">제목 <span className="text-red-500">*</span></label>
                <input type="text" className={cn('input-field', errors.title && 'border-red-400 focus:ring-red-400')}
                  placeholder="예: [서울] IT솔루션 B2B 영업 파트너 모집"
                  value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">회사명 <span className="text-red-500">*</span></label>
                  <input type="text" className={cn('input-field', errors.company_name && 'border-red-400')}
                    placeholder="회사명 또는 상호명"
                    value={form.company_name} onChange={e => setForm(p => ({ ...p, company_name: e.target.value }))} />
                  {errors.company_name && <p className="text-red-500 text-xs mt-1">{errors.company_name}</p>}
                </div>
                <div>
                  <label className="label">업종 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.industry && 'border-red-400')}
                    value={form.industry} onChange={e => setForm(p => ({ ...p, industry: e.target.value }))}>
                    <option value="">업종 선택</option>
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                  {errors.industry && <p className="text-red-500 text-xs mt-1">{errors.industry}</p>}
                </div>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="label">모집지역 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.region && 'border-red-400')}
                    value={form.region} onChange={e => setForm(p => ({ ...p, region: e.target.value }))}>
                    <option value="">지역 선택</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.region && <p className="text-red-500 text-xs mt-1">{errors.region}</p>}
                </div>
                <div>
                  <label className="label">영업방식 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.sales_method && 'border-red-400')}
                    value={form.sales_method} onChange={e => setForm(p => ({ ...p, sales_method: e.target.value }))}>
                    <option value="">방식 선택</option>
                    {SALES_METHODS.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.sales_method && <p className="text-red-500 text-xs mt-1">{errors.sales_method}</p>}
                </div>
                <div>
                  <label className="label">보수방식 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.payment_method && 'border-red-400')}
                    value={form.payment_method} onChange={e => setForm(p => ({ ...p, payment_method: e.target.value }))}>
                    <option value="">보수 선택</option>
                    {PAYMENT_METHODS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {errors.payment_method && <p className="text-red-500 text-xs mt-1">{errors.payment_method}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-dark-900 mb-5 pb-3 border-b border-dark-100">상세 내용</h2>
            <div className="space-y-4">
              <div>
                <label className="label">모집 상세 내용 <span className="text-red-500">*</span></label>
                <textarea
                  className={cn('input-field resize-none', errors.content && 'border-red-400')}
                  rows={8}
                  placeholder={`영업 업무에 대한 상세 설명을 작성해주세요.\n\n예시:\n- 판매 제품/서비스 소개\n- 목표 고객층\n- 업무 방식 및 지원 내용\n- 수수료/인센티브 조건\n- 우대 사항`}
                  value={form.content}
                  onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.content ? <p className="text-red-500 text-xs">{errors.content}</p> : <span />}
                  <span className={cn('text-xs', form.content.length < 20 ? 'text-red-400' : 'text-dark-400')}>{form.content.length}자</span>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">담당자 연락처 <span className="text-red-500">*</span></label>
                  <input type="text" className={cn('input-field', errors.contact && 'border-red-400')}
                    placeholder="010-0000-0000 또는 이메일"
                    value={form.contact} onChange={e => setForm(p => ({ ...p, contact: e.target.value }))} />
                  {errors.contact && <p className="text-red-500 text-xs mt-1">{errors.contact}</p>}
                  <p className="text-xs text-dark-400 mt-1">로그인한 회원에게만 공개됩니다.</p>
                </div>
                <div>
                  <label className="label">모집 마감일 (선택)</label>
                  <input type="date" className="input-field"
                    value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]} />
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4">
            <Link href="/dashboard/recruiter" className="flex-1 btn-secondary py-4 text-center">취소</Link>
            <button type="submit" disabled={isSubmitting} className="flex-2 btn-primary py-4 flex-1">
              {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" />등록 중...</> : '모집공고 등록하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
