'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'
import { Menu, X, ChevronDown, User, LogOut, LayoutDashboard } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const { isAuthenticated, user, openLoginModal, logout } = useAuthStore()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setIsUserMenuOpen(false)
    router.push('/')
  }

  const navLinks = [
    { href: '/#about', label: '커넥트인이란?' },
    { href: '/jobs', label: '모집공고' },
    { href: '/applicants', label: '지원자 찾기' },
  ]

  const isActive = (href: string) => {
    if (href.startsWith('/#')) return false
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <header className={cn(
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      isScrolled
        ? 'bg-white/95 backdrop-blur-md border-b border-dark-100 shadow-sm'
        : 'bg-transparent'
    )}>
      <div className="container-max">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-accent-600 rounded-lg flex items-center justify-center shadow-glow group-hover:shadow-lg transition-shadow">
              <span className="text-white font-black text-sm">C</span>
            </div>
            <span className={cn(
              'text-xl font-black tracking-tight transition-colors',
              isScrolled ? 'text-dark-900' : 'text-white'
            )}>
              커넥트인
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                  isScrolled
                    ? isActive(link.href)
                      ? 'text-primary-600 bg-primary-50'
                      : 'text-dark-600 hover:text-dark-900 hover:bg-dark-100'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all',
                    isScrolled
                      ? 'text-dark-700 hover:bg-dark-100 border border-dark-200'
                      : 'text-white/90 hover:bg-white/10 border border-white/20'
                  )}
                >
                  <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span>{user.user_type === 'recruiter' ? (user.company_name || user.email) : user.name || user.email}</span>
                  <ChevronDown className="w-4 h-4" />
                </button>
                {isUserMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-card-hover border border-dark-100 py-1 animate-slide-down">
                    <Link
                      href={user.user_type === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/applicant'}
                      className="flex items-center gap-2 px-4 py-2.5 text-sm text-dark-700 hover:bg-dark-50"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      내 대시보드
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                    >
                      <LogOut className="w-4 h-4" />
                      로그아웃
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <button
                  onClick={() => openLoginModal('login')}
                  className={cn(
                    'px-4 py-2 rounded-xl text-sm font-semibold transition-all',
                    isScrolled
                      ? 'text-dark-700 hover:bg-dark-100'
                      : 'text-white/90 hover:text-white hover:bg-white/10'
                  )}
                >
                  로그인
                </button>
                <button
                  onClick={() => openLoginModal('register')}
                  className="px-4 py-2 bg-primary-600 text-white rounded-xl text-sm font-semibold hover:bg-primary-700 transition-all shadow-sm hover:shadow-md"
                >
                  무료가입
                </button>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={cn(
              'md:hidden p-2 rounded-lg transition-colors',
              isScrolled ? 'text-dark-700 hover:bg-dark-100' : 'text-white hover:bg-white/10'
            )}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-dark-100 shadow-lg animate-slide-down">
          <div className="container-max py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 rounded-lg text-dark-700 hover:bg-dark-50 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-dark-100 pt-3 mt-3 space-y-2">
              {isAuthenticated && user ? (
                <>
                  <Link
                    href={user.user_type === 'recruiter' ? '/dashboard/recruiter' : '/dashboard/applicant'}
                    className="flex items-center gap-2 px-4 py-3 rounded-lg text-dark-700 hover:bg-dark-50 font-medium"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    내 대시보드
                  </Link>
                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false) }}
                    className="w-full flex items-center gap-2 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    로그아웃
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => { openLoginModal('login'); setIsMenuOpen(false) }}
                    className="w-full px-4 py-3 rounded-xl text-dark-700 border border-dark-200 font-semibold text-sm hover:bg-dark-50"
                  >
                    로그인
                  </button>
                  <button
                    onClick={() => { openLoginModal('register'); setIsMenuOpen(false) }}
                    className="w-full px-4 py-3 rounded-xl bg-primary-600 text-white font-semibold text-sm hover:bg-primary-700"
                  >
                    무료가입
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
