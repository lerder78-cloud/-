'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, User, CheckCircle, Loader2, AlertCircle } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { createApplicantPost } from '@/lib/localStore'
import { REGIONS, INDUSTRIES, EXPERIENCE_LEVELS, PAYMENT_METHODS, cn } from '@/lib/utils'

export default function WriteApplicantPage() {
  const router = useRouter()
  const { isAuthenticated, user, openLoginModal } = useAuthStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    title: '', name: '', experience: '', specialty: '', available_region: '', desired_payment: '', introduction: '', contact_method: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!isAuthenticated) { openLoginModal('login'); return }
    if (user?.user_type !== 'applicant') { router.push('/dashboard/recruiter'); return }
    if (user?.name) setForm(p => ({ ...p, name: user.name || '' }))
  }, [isAuthenticated, user])

  const validate = () => {
    const errs: Record<string, string> = {}
    if (!form.title.trim()) errs.title = '제목을 입력해주세요.'
    if (!form.name.trim()) errs.name = '이름 또는 닉네임을 입력해주세요.'
    if (!form.experience) errs.experience = '영업경력을 선택해주세요.'
    if (!form.specialty.trim()) errs.specialty = '전문분야를 입력해주세요.'
    if (!form.available_region) errs.available_region = '가능지역을 선택해주세요.'
    if (!form.desired_payment) errs.desired_payment = '희망 보수방식을 선택해주세요.'
    if (!form.introduction.trim() || form.introduction.length < 20) errs.introduction = '자기소개를 20자 이상 입력해주세요.'
    if (!form.contact_method.trim()) errs.contact_method = '연락 가능 방법을 입력해주세요.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 800))
    createApplicantPost({ ...form, user_id: user!.id })
    setIsSubmitting(false)
    setSubmitted(true)
  }

  if (!isAuthenticated || user?.user_type !== 'applicant') {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center p-8">
          <AlertCircle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-dark-800 mb-2">지원자 회원만 이용 가능합니다</h2>
          <p className="text-dark-500 mb-5">지원자 계정으로 로그인해주세요.</p>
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
          <h2 className="text-2xl font-black text-dark-900 mb-3">프로필이 등록되었습니다!</h2>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-6">
            <p className="text-yellow-800 font-semibold text-sm mb-1">📋 관리자 승인 대기 중</p>
            <p className="text-yellow-700 text-sm mt-0.5">관리자가 검토 후 승인하면 사이트에 노출됩니다. 보통 1-2 영업일 이내에 처리됩니다.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/applicant" className="flex-1 btn-primary py-3">대시보드로 이동</Link>
            <Link href="/applicants" className="flex-1 btn-secondary py-3">영업인 보기</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      <div className="bg-white border-b border-dark-100">
        <div className="container-max py-3">
          <Link href="/dashboard/applicant" className="flex items-center gap-1.5 text-sm text-dark-500 hover:text-dark-800">
            <ArrowLeft className="w-4 h-4" />대시보드로
          </Link>
        </div>
      </div>

      <div className="container-max py-10 max-w-3xl">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-accent-600 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-dark-900">영업 프로필 작성</h1>
          </div>
          <p className="text-dark-500">프로필을 등록하면 관리자 검토 후 사이트에 노출됩니다.</p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-blue-800 font-semibold text-sm">승인 후 노출 안내</p>
            <p className="text-blue-700 text-sm mt-0.5">프로필 등록 후 관리자 승인 과정을 거칩니다. 실제 경력 정보를 정확하게 입력해주세요.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-dark-900 mb-5 pb-3 border-b border-dark-100">기본 정보</h2>
            <div className="space-y-4">
              <div>
                <label className="label">제목 <span className="text-red-500">*</span></label>
                <input type="text" className={cn('input-field', errors.title && 'border-red-400')}
                  placeholder="예: IT/ERP B2B 영업 17년 – 법인 신규 수주 전문가"
                  value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">이름 또는 닉네임 <span className="text-red-500">*</span></label>
                  <input type="text" className={cn('input-field', errors.name && 'border-red-400')}
                    placeholder="노출될 이름 (닉네임 가능)"
                    value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="label">영업경력 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.experience && 'border-red-400')}
                    value={form.experience} onChange={e => setForm(p => ({ ...p, experience: e.target.value }))}>
                    <option value="">경력 선택</option>
                    {EXPERIENCE_LEVELS.map(e => <option key={e} value={e}>{e}</option>)}
                  </select>
                  {errors.experience && <p className="text-red-500 text-xs mt-1">{errors.experience}</p>}
                </div>
              </div>
              <div>
                <label className="label">전문분야 <span className="text-red-500">*</span></label>
                <input type="text" className={cn('input-field', errors.specialty && 'border-red-400')}
                  placeholder="예: IT솔루션/ERP, 보험/금융, 부동산/분양"
                  value={form.specialty} onChange={e => setForm(p => ({ ...p, specialty: e.target.value }))} />
                {errors.specialty && <p className="text-red-500 text-xs mt-1">{errors.specialty}</p>}
                <p className="text-xs text-dark-400 mt-1">여러 분야 입력 시 쉼표로 구분해주세요.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">가능지역 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.available_region && 'border-red-400')}
                    value={form.available_region} onChange={e => setForm(p => ({ ...p, available_region: e.target.value }))}>
                    <option value="">지역 선택</option>
                    {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                  {errors.available_region && <p className="text-red-500 text-xs mt-1">{errors.available_region}</p>}
                </div>
                <div>
                  <label className="label">희망 보수방식 <span className="text-red-500">*</span></label>
                  <select className={cn('input-field', errors.desired_payment && 'border-red-400')}
                    value={form.desired_payment} onChange={e => setForm(p => ({ ...p, desired_payment: e.target.value }))}>
                    <option value="">보수방식 선택</option>
                    {PAYMENT_METHODS.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                  {errors.desired_payment && <p className="text-red-500 text-xs mt-1">{errors.desired_payment}</p>}
                </div>
              </div>
            </div>
          </div>

          {/* Self Introduction */}
          <div className="card p-6">
            <h2 className="text-lg font-bold text-dark-900 mb-5 pb-3 border-b border-dark-100">자기소개 및 연락처</h2>
            <div className="space-y-4">
              <div>
                <label className="label">자기소개 <span className="text-red-500">*</span></label>
                <textarea
                  className={cn('input-field resize-none', errors.introduction && 'border-red-400')}
                  rows={8}
                  placeholder={`영업 경력과 실적을 구체적으로 작성해주세요.\n\n예시:\n- 주요 경력 및 실적\n- 담당했던 제품/서비스\n- 영업 방식 및 강점\n- 목표 달성 사례\n- 가능한 업무 범위`}
                  value={form.introduction}
                  onChange={e => setForm(p => ({ ...p, introduction: e.target.value }))}
                />
                <div className="flex justify-between items-center mt-1">
                  {errors.introduction ? <p className="text-red-500 text-xs">{errors.introduction}</p> : <span />}
                  <span className={cn('text-xs', form.introduction.length < 20 ? 'text-red-400' : 'text-dark-400')}>{form.introduction.length}자</span>
                </div>
              </div>
              <div>
                <label className="label">연락 가능 방법 <span className="text-red-500">*</span></label>
                <input type="text" className={cn('input-field', errors.contact_method && 'border-red-400')}
                  placeholder="예: 카카오톡 ID: example / 010-0000-0000"
                  value={form.contact_method} onChange={e => setForm(p => ({ ...p, contact_method: e.target.value }))} />
                {errors.contact_method && <p className="text-red-500 text-xs mt-1">{errors.contact_method}</p>}
                <p className="text-xs text-dark-400 mt-1">로그인한 모집자에게만 공개됩니다.</p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Link href="/dashboard/applicant" className="flex-1 btn-secondary py-4 text-center">취소</Link>
            <button type="submit" disabled={isSubmitting} className="flex-1 btn-primary py-4">
              {isSubmitting ? <><Loader2 className="w-4 h-4 animate-spin" />등록 중...</> : '프로필 등록하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
