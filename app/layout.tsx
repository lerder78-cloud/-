import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import AuthModal from '@/components/auth/AuthModal'

export const metadata: Metadata = {
  title: '커넥트인 – 성과 기반 영업매칭 플랫폼',
  description: '영업사원 뽑지 마세요. 성과만 사세요. 사업주와 영업인을 잇는 커넥트인에서 검증된 영업 파트너를 찾으세요.',
  keywords: '영업매칭, 프리랜서 영업, 영업사원 모집, 성과 기반 영업, 커넥트인',
  openGraph: {
    title: '커넥트인 – 성과 기반 영업매칭 플랫폼',
    description: '영업사원 뽑지 마세요. 성과만 사세요.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Header />
        <AuthModal />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
