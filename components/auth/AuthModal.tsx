'use client'

import { useState, useEffect } from 'react'
import { X, Eye, EyeOff, Building2, User, Loader2, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { useAuthStore, UserType } from '@/lib/store'
import { createUser, findUserByEmail } from '@/lib/localStore'
import { cn } from '@/lib/utils'

export default function AuthModal() {
  const { isLoginModalOpen, loginModalTab, closeLoginModal, setLoginModalTab, setUser } = useAuthStore()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [loginForm, setLoginForm] = useState({ email: '', password: '', userType: '' as UserType | '' })
  const [registerForm, setRegisterForm] = useState({
    email: '', password: '', passwordConfirm: '', userType: '' as UserType | '',
    company_name: '', contact_name: '', phone: '', business_field: '', region: '', sales_method: '', incentive_condition: '', introduction: '',
    name: '', gender: '', age: '', experience: '', available_region: '', available_field: '', desired_income: '', self_introduction: '',
  })

  useEffect(() => {
    if (!isLoginModalOpen) {
      setError(''); setSuccess(''); setShowPassword(false)
      setLoginForm({ email: '', password: '', userType: '' })
    }
  }, [isLoginModalOpen])

  if (!isLoginModalOpen) return null

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setIsLoading(true)
    await new Promise(r => setTimeout(r, 600))
    if (!loginForm.userType) { setError('회원 유형을 선택해주세요.'); setIsLoading(false); return }
    if (!loginForm.email || !loginForm.password) { setError('이메일과 비밀번호를 입력해주세요.'); setIsLoading(false); return }
    const user = findUserByEmail(loginForm.email)
    if (!user) { setError('등록되지 않은 이메일입니다.'); setIsLoading(false); return }
    if (user.password !== loginForm.password) { setError('비밀번호가 일치하지 않습니다.'); setIsLoading(false); return }
    if (user.user_type !== loginForm.userType) { setError(`해당 계정은 ${user.user_type === 'recruiter' ? '모집자' : '지원자'} 계정입니다.`); setIsLoading(false); return }
    setUser({ id: user.id, email: user.email, user_type: user.user_type, name: (user.profile as any)?.name, company_name: (user.profile as any)?.company_name })
    setSuccess('로그인 성공! 대시보드로 이동합니다.')
    setTimeout(() => {
      closeLoginModal()
      window.location.href = user.user_type === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/applicant'
    }, 900)
    setIsLoading(false)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setIsLoading(true)
    await new Promise(r => setTimeout(r, 600))
    if (!registerForm.userType) { setError('회원 유형을 선택해주세요.'); setIsLoading(false); return }
    if (!registerForm.email || !registerForm.password) { setError('이메일과 비밀번호를 입력해주세요.'); setIsLoading(false); return }
    if (registerForm.password !== registerForm.passwordConfirm) { setError('비밀번호가 일치하지 않습니다.'); setIsLoading(false); return }
    if (registerForm.password.length < 6) { setError('비밀번호는 6자 이상이어야 합니다.'); setIsLoading(false); return }
    if (findUserByEmail(registerForm.email)) { setError('이미 사용 중인 이메일입니다.'); setIsLoading(false); return }
    if (registerForm.userType === 'recruiter' && !registerForm.company_name) { setError('회사명을 입력해주세요.'); setIsLoading(false); return }
    if (registerForm.userType === 'applicant' && !registerForm.name) { setError('이름을 입력해주세요.'); setIsLoading(false); return }

    const profile = registerForm.userType === 'recruiter'
      ? { company_name: registerForm.company_name, contact_name: registerForm.contact_name, phone: registerForm.phone, email: registerForm.email, business_field: registerForm.business_field, region: registerForm.region, sales_method: registerForm.sales_method, incentive_condition: registerForm.incentive_condition, introduction: registerForm.introduction }
      : { name: registerForm.name, phone: registerForm.phone, email: registerForm.email, gender: registerForm.gender, age: registerForm.age, experience: registerForm.experience, available_region: registerForm.available_region, available_field: registerForm.available_field, desired_income: registerForm.desired_income, self_introduction: registerForm.self_introduction }

    const newUser = createUser({ email: registerForm.email, password: registerForm.password, user_type: registerForm.userType as UserType, profile })
    setUser({ id: newUser.id, email: newUser.email, user_type: newUser.user_type, name: registerForm.name, company_name: registerForm.company_name })
    setSuccess('회원가입 완료! 대시보드로 이동합니다.')
    setTimeout(() => {
      closeLoginModal()
      window.location.href = newUser.user_type === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/applicant'
    }, 900)
    setIsLoading(false)
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 modal-backdrop bg-black/60" onClick={(e) => { if (e.target === e.currentTarget) closeLoginModal() }}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[92vh] overflow-y-auto animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-dark-100">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-black text-xs">C</span>
            </div>
            <span className="font-black text-dark-900 text-lg">커넥트인</span>
          </div>
          <button onClick={closeLoginModal} className="p-1.5 rounded-lg hover:bg-dark-100 text-dark-400 hover:text-dark-700 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab */}
        <div className="flex border-b border-dark-100">
          {(['login', 'register'] as const).map((tab) => (
            <button key={tab} onClick={() => { setLoginModalTab(tab); setError(''); setSuccess('') }}
              className={cn('flex-1 py-3.5 text-sm font-bold transition-all', loginModalTab === tab ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50' : 'text-dark-500 hover:text-dark-700 hover:bg-dark-50')}>
              {tab === 'login' ? '로그인' : '회원가입'}
            </button>
          ))}
        </div>

        <div className="p-6">
          {/* User Type Selection */}
          <div className="mb-5">
            <p className="text-sm font-semibold text-dark-700 mb-3">회원 유형 선택 <span className="text-red-500">*</span></p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { type: 'recruiter' as UserType, icon: Building2, label: '모집자', desc: '영업인을 찾는\n회사/사업주' },
                { type: 'applicant' as UserType, icon: User, label: '지원자', desc: '영업할 회사를\n찾는 영업인' },
              ].map(({ type, icon: Icon, label, desc }) => {
                const selected = loginModalTab === 'login' ? loginForm.userType === type : registerForm.userType === type
                return (
                  <button key={type} type="button"
                    onClick={() => loginModalTab === 'login' ? setLoginForm(p => ({ ...p, userType: type })) : setRegisterForm(p => ({ ...p, userType: type }))}
                    className={cn('p-3.5 rounded-xl border-2 text-left transition-all', selected ? 'border-primary-500 bg-primary-50' : 'border-dark-200 hover:border-primary-300 hover:bg-primary-50/50')}>
                    <div className={cn('w-8 h-8 rounded-lg flex items-center justify-center mb-2', selected ? 'bg-primary-600' : 'bg-dark-100')}>
                      <Icon className={cn('w-4 h-4', selected ? 'text-white' : 'text-dark-500')} />
                    </div>
                    <p className={cn('font-bold text-sm', selected ? 'text-primary-700' : 'text-dark-800')}>{label}</p>
                    <p className="text-xs text-dark-400 mt-0.5 whitespace-pre-line leading-tight">{desc}</p>
                  </button>
                )
              })}
            </div>
          </div>

          {loginModalTab === 'login' ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="label">이메일</label>
                <input type="email" className="input-field" placeholder="이메일 주소 입력" value={loginForm.email} onChange={e => setLoginForm(p => ({ ...p, email: e.target.value }))} required />
              </div>
              <div>
                <label className="label">비밀번호</label>
                <div className="relative">
                  <input type={showPassword ? 'text' : 'password'} className="input-field pr-11" placeholder="비밀번호 입력" value={loginForm.password} onChange={e => setLoginForm(p => ({ ...p, password: e.target.value }))} required />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-600">
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              {error && <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</p>}
              {success && <div className="flex items-center gap-2 text-green-700 text-sm bg-green-50 p-3 rounded-lg"><CheckCircle className="w-4 h-4" />{success}</div>}
              <button type="submit" disabled={isLoading} className="btn-primary w-full py-3.5">
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />로그인 중...</> : '로그인'}
              </button>
              <p className="text-center text-sm text-dark-500">
                계정이 없으신가요?{' '}
                <button type="button" onClick={() => { setLoginModalTab('register'); setError('') }} className="text-primary-600 font-semibold hover:underline">무료가입</button>
              </p>
            </form>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="label">이메일 <span className="text-red-500">*</span></label>
                <input type="email" className="input-field" placeholder="이메일 주소" value={registerForm.email} onChange={e => setRegisterForm(p => ({ ...p, email: e.target.value }))} required />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">비밀번호 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input type={showPassword ? 'text' : 'password'} className="input-field pr-11" placeholder="6자 이상" value={registerForm.password} onChange={e => setRegisterForm(p => ({ ...p, password: e.target.value }))} required />
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="label">비밀번호 확인 <span className="text-red-500">*</span></label>
                  <input type="password" className="input-field" placeholder="재입력" value={registerForm.passwordConfirm} onChange={e => setRegisterForm(p => ({ ...p, passwordConfirm: e.target.value }))} required />
                </div>
              </div>

              {registerForm.userType === 'recruiter' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">회사명 <span className="text-red-500">*</span></label>
                      <input type="text" className="input-field" placeholder="회사명" value={registerForm.company_name} onChange={e => setRegisterForm(p => ({ ...p, company_name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">담당자명</label>
                      <input type="text" className="input-field" placeholder="담당자명" value={registerForm.contact_name} onChange={e => setRegisterForm(p => ({ ...p, contact_name: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">연락처</label>
                      <input type="tel" className="input-field" placeholder="010-0000-0000" value={registerForm.phone} onChange={e => setRegisterForm(p => ({ ...p, phone: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">사업분야</label>
                      <input type="text" className="input-field" placeholder="예: IT/소프트웨어" value={registerForm.business_field} onChange={e => setRegisterForm(p => ({ ...p, business_field: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <label className="label">모집지역</label>
                    <input type="text" className="input-field" placeholder="예: 서울, 경기" value={registerForm.region} onChange={e => setRegisterForm(p => ({ ...p, region: e.target.value }))} />
                  </div>
                  <div>
                    <label className="label">간단 소개</label>
                    <textarea className="input-field resize-none" rows={2} placeholder="회사 소개 (선택)" value={registerForm.introduction} onChange={e => setRegisterForm(p => ({ ...p, introduction: e.target.value }))} />
                  </div>
                </>
              )}

              {registerForm.userType === 'applicant' && (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">이름 <span className="text-red-500">*</span></label>
                      <input type="text" className="input-field" placeholder="이름" value={registerForm.name} onChange={e => setRegisterForm(p => ({ ...p, name: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">연락처</label>
                      <input type="tel" className="input-field" placeholder="010-0000-0000" value={registerForm.phone} onChange={e => setRegisterForm(p => ({ ...p, phone: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">성별</label>
                      <select className="input-field" value={registerForm.gender} onChange={e => setRegisterForm(p => ({ ...p, gender: e.target.value }))}>
                        <option value="">선택</option>
                        <option value="남">남</option>
                        <option value="여">여</option>
                      </select>
                    </div>
                    <div>
                      <label className="label">나이</label>
                      <input type="number" className="input-field" placeholder="나이" value={registerForm.age} onChange={e => setRegisterForm(p => ({ ...p, age: e.target.value }))} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">영업경력</label>
                      <input type="text" className="input-field" placeholder="예: 5년" value={registerForm.experience} onChange={e => setRegisterForm(p => ({ ...p, experience: e.target.value }))} />
                    </div>
                    <div>
                      <label className="label">가능지역</label>
                      <input type="text" className="input-field" placeholder="예: 서울, 경기" value={registerForm.available_region} onChange={e => setRegisterForm(p => ({ ...p, available_region: e.target.value }))} />
                    </div>
                  </div>
                  <div>
                    <label className="label">가능 영업분야</label>
                    <input type="text" className="input-field" placeholder="예: IT, 보험, 부동산" value={registerForm.available_field} onChange={e => setRegisterForm(p => ({ ...p, available_field: e.target.value }))} />
                  </div>
                </>
              )}

              {error && <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">{error}</p>}
              {success && <div className="flex items-center gap-2 text-green-700 text-sm bg-green-50 p-3 rounded-lg"><CheckCircle className="w-4 h-4" />{success}</div>}
              <button type="submit" disabled={isLoading} className="btn-primary w-full py-3.5">
                {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />가입 중...</> : '무료로 시작하기'}
              </button>
              <p className="text-center text-xs text-dark-400">
                가입 시 <Link href="/terms" className="underline hover:text-dark-600" onClick={closeLoginModal}>이용약관</Link>과{' '}
                <Link href="/privacy" className="underline hover:text-dark-600" onClick={closeLoginModal}>개인정보처리방침</Link>에 동의합니다.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
