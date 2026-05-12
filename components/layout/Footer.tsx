'use client'

import Link from 'next/link'
import { MessageCircle, Phone, Mail, ArrowRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white">
      {/* CTA Band */}
      <div className="bg-gradient-to-r from-primary-700 to-accent-700 py-12">
        <div className="container-max text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">지금 바로 시작하세요</h2>
          <p className="text-white/80 mb-6 text-lg">영업사원 뽑지 마세요. 성과만 사세요.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/write/job" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-primary-700 font-bold rounded-xl hover:bg-primary-50 transition-all shadow-lg">
              영업인 모집하기 <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/write/applicant" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/10 text-white font-bold rounded-xl border border-white/30 hover:bg-white/20 transition-all backdrop-blur-sm">
              영업할 회사 찾기 <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-max py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-black text-sm">C</span>
              </div>
              <span className="text-xl font-black">커넥트인</span>
            </div>
            <p className="text-dark-400 text-sm leading-relaxed mb-4">
              사업주와 영업인을 잇는<br />
              성과 기반 영업매칭 플랫폼
            </p>
            <div className="flex gap-3">
              <a
                href="https://open.kakao.com/o/connectin"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-2 bg-[#FEE500] text-[#3C1E1E] rounded-lg text-xs font-bold hover:bg-yellow-300 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                카카오 상담
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-sm text-dark-300 uppercase tracking-wider mb-4">서비스</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/#about', label: '커넥트인이란?' },
                { href: '/jobs', label: '모집공고' },
                { href: '/applicants', label: '지원자 찾기' },
                { href: '/write/job', label: '모집 등록하기' },
                { href: '/write/applicant', label: '지원자 등록하기' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-sm text-dark-300 uppercase tracking-wider mb-4">고객지원</h4>
            <ul className="space-y-2.5">
              {[
                { href: '/contact', label: '문의하기' },
                { href: '/terms', label: '이용약관' },
                { href: '/privacy', label: '개인정보처리방침' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-dark-400 hover:text-white text-sm transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm text-dark-300 uppercase tracking-wider mb-4">연락처</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <Phone className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span>02-1234-5678</span>
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <Mail className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span>hello@connect-in.kr</span>
              </li>
              <li className="flex items-center gap-2 text-dark-400 text-sm">
                <MessageCircle className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <span>평일 09:00 ~ 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-dark-700 mt-10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-dark-500 text-sm">
            © 2024 커넥트인. All rights reserved.
          </p>
          <p className="text-dark-600 text-xs">
            사업자등록번호: 000-00-00000 | 대표: 홍길동 | 통신판매업신고: 2024-서울-0000
          </p>
        </div>
      </div>
    </footer>
  )
}
