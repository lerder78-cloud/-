import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatDateShort(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('ko-KR', {
    month: '2-digit',
    day: '2-digit',
  })
}

export function isDeadlineSoon(deadline?: string): boolean {
  if (!deadline) return false
  const deadlineDate = new Date(deadline)
  const now = new Date()
  const diffDays = Math.ceil((deadlineDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
  return diffDays <= 7 && diffDays >= 0
}

export function maskPhone(phone: string): string {
  if (!phone) return ''
  return phone.replace(/(\d{3})-?(\d{3,4})-?(\d{4})/, '$1-****-$3')
}

export function maskEmail(email: string): string {
  if (!email) return ''
  const [local, domain] = email.split('@')
  if (local.length <= 2) return `${local[0]}***@${domain}`
  return `${local.substring(0, 2)}***@${domain}`
}

export const REGIONS = [
  '전국', '서울', '경기', '인천', '부산', '대구', '광주', '대전', '울산',
  '세종', '강원', '충북', '충남', '전북', '전남', '경북', '경남', '제주',
  '서울/경기', '수도권', '경기/인천', '서울/경기/인천',
]

export const INDUSTRIES = [
  'IT/소프트웨어', '보험/금융', '부동산', '뷰티/화장품', '식품/외식',
  '의료/헬스케어', '교육', '건설/건축', '제조/생산', '유통/물류',
  '여행/레저', '자동차', '통신/렌탈', '패션/의류', '기타',
]

export const SALES_METHODS = [
  'TM', '방문영업', '온라인영업', '소개영업', '제휴영업', '기타',
]

export const PAYMENT_METHODS = [
  '건당 수수료', '계약 성공 수수료', '월 고정+성과', '협의',
]

export const EXPERIENCE_LEVELS = [
  '신입', '1년 미만', '1~3년', '3~5년', '5~10년', '10년 이상', '20년 이상',
]
