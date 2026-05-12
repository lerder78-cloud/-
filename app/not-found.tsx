import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
      <div className="text-center px-4">
        <div className="text-8xl font-black text-primary-200 mb-4">404</div>
        <h1 className="text-2xl font-bold text-dark-900 mb-3">페이지를 찾을 수 없습니다</h1>
        <p className="text-dark-500 mb-8">요청하신 페이지가 존재하지 않거나 이동되었습니다.</p>
        <div className="flex gap-3 justify-center">
          <Link href="/" className="btn-primary">
            <Home className="w-4 h-4" />
            홈으로 이동
          </Link>
          <Link href="/jobs" className="btn-secondary">
            모집공고 보기
          </Link>
        </div>
      </div>
    </div>
  )
}
