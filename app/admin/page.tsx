'use client'

import { useState, useEffect } from 'react'
import { Lock, Loader2, AlertCircle, Eye, EyeOff } from 'lucide-react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  // Check if already logged in as admin
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const adminAuth = sessionStorage.getItem('connectin_admin_auth')
      if (adminAuth === 'true') router.push('/admin/dashboard')
    }
  }, [])

  const ADMIN_PASSWORD = 'connectin2024admin!'

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)
    await new Promise(r => setTimeout(r, 700))
    if (password === ADMIN_PASSWORD) {
      sessionStorage.setItem('connectin_admin_auth', 'true')
      router.push('/admin/dashboard')
    } else {
      setError('비밀번호가 올바르지 않습니다.')
    }
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-dark-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-primary-600 to-accent-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-glow">
            <Lock className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-2xl font-black text-white">관리자 페이지</h1>
          <p className="text-dark-400 text-sm mt-1">커넥트인 관리자 전용</p>
        </div>

        <div className="bg-dark-800 rounded-2xl p-7 border border-dark-700">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-dark-300 mb-2">관리자 비밀번호</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="비밀번호를 입력하세요"
                  className="w-full px-4 py-3 bg-dark-700 border border-dark-600 rounded-xl text-white placeholder-dark-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all pr-11"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-dark-400 hover:text-dark-200">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm bg-red-900/30 border border-red-800 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />{error}
              </div>
            )}

            <button type="submit" disabled={isLoading}
              className="w-full py-3.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
              {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />확인 중...</> : '관리자 로그인'}
            </button>
          </form>

          <div className="mt-5 p-3 bg-dark-700/50 rounded-lg">
            <p className="text-xs text-dark-400 text-center">
              이 페이지는 관리자 전용입니다.<br />
              무단 접근 시 법적 처벌을 받을 수 있습니다.
            </p>
          </div>
        </div>

        <p className="text-center text-dark-600 text-xs mt-6">
          © 2024 커넥트인. 관리자 전용 페이지
        </p>
      </div>
    </div>
  )
}
