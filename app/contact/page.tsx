'use client'

import { useState } from 'react'
import { Phone, Mail, MessageCircle, Clock, MapPin, Send, CheckCircle, Loader2 } from 'lucide-react'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', type: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    await new Promise(r => setTimeout(r, 1000))
    setIsSubmitting(false)
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-dark-50 pt-16 flex items-center justify-center">
        <div className="text-center bg-white rounded-2xl p-12 shadow-card max-w-md mx-4">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-black text-dark-900 mb-3">문의가 접수되었습니다!</h2>
          <p className="text-dark-500 mb-6">담당자가 확인 후 빠른 시일 내에 연락드리겠습니다.<br />보통 1 영업일 이내에 답변드립니다.</p>
          <button onClick={() => setSubmitted(false)} className="btn-primary">다시 문의하기</button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      {/* Header */}
      <div className="bg-gradient-to-br from-dark-900 to-primary-950 py-14 md:py-20">
        <div className="container-max text-center">
          <span className="inline-block px-3 py-1 bg-white/10 text-white/80 text-xs font-bold rounded-full mb-4">문의하기</span>
          <h1 className="text-3xl md:text-4xl font-black text-white mb-3">운영자에게 상담하세요</h1>
          <p className="text-white/60 text-lg">궁금한 점이나 문의사항이 있으면 언제든지 연락해주세요</p>
        </div>
      </div>

      <div className="container-max py-12 max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="space-y-5">
            <div className="card p-6">
              <h2 className="text-lg font-bold text-dark-900 mb-5">연락처 정보</h2>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: '전화 상담', value: '02-1234-5678', sub: '평일 09:00 ~ 18:00' },
                  { icon: Mail, label: '이메일 문의', value: 'hello@connect-in.kr', sub: '24시간 접수 가능' },
                  { icon: Clock, label: '운영 시간', value: '평일 09:00 ~ 18:00', sub: '주말/공휴일 휴무' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-dark-50 rounded-xl">
                    <div className="w-9 h-9 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-4.5 h-4.5 text-primary-600" />
                    </div>
                    <div>
                      <p className="text-xs text-dark-400 font-medium">{item.label}</p>
                      <p className="font-bold text-dark-800 text-sm">{item.value}</p>
                      <p className="text-xs text-dark-400 mt-0.5">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* KakaoTalk */}
            <div className="bg-[#FEE500] rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#3C1E1E]/10 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-[#3C1E1E]" />
                </div>
                <div>
                  <h3 className="font-black text-[#3C1E1E]">카카오톡 상담</h3>
                  <p className="text-[#3C1E1E]/70 text-xs">빠른 답변을 원하신다면</p>
                </div>
              </div>
              <a
                href="https://open.kakao.com/o/connectin"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-[#3C1E1E] text-white rounded-xl font-bold text-center text-sm hover:bg-[#2a1414] transition-colors"
              >
                카카오톡으로 상담하기
              </a>
            </div>

            {/* FAQ */}
            <div className="card p-6">
              <h3 className="font-bold text-dark-900 mb-4">자주 묻는 질문</h3>
              <div className="space-y-3">
                {[
                  { q: '가입은 무료인가요?', a: '네, 기본 회원가입은 완전 무료입니다.' },
                  { q: '승인까지 얼마나 걸리나요?', a: '보통 1-2 영업일 이내에 처리됩니다.' },
                  { q: '수수료는 어떻게 되나요?', a: '성과 기반으로 협의 후 진행됩니다.' },
                ].map((faq, i) => (
                  <div key={i} className="border-b border-dark-100 pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-semibold text-dark-800 mb-1">Q. {faq.q}</p>
                    <p className="text-xs text-dark-500">A. {faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="md:col-span-2">
            <div className="card p-6 md:p-8">
              <h2 className="text-xl font-bold text-dark-900 mb-6">문의 양식</h2>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">이름 <span className="text-red-500">*</span></label>
                    <input type="text" className="input-field" placeholder="이름을 입력하세요"
                      value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} required />
                  </div>
                  <div>
                    <label className="label">이메일 <span className="text-red-500">*</span></label>
                    <input type="email" className="input-field" placeholder="이메일 주소"
                      value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} required />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="label">연락처</label>
                    <input type="tel" className="input-field" placeholder="010-0000-0000"
                      value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} />
                  </div>
                  <div>
                    <label className="label">문의 유형</label>
                    <select className="input-field" value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}>
                      <option value="">선택해주세요</option>
                      <option value="회원가입">회원가입 문의</option>
                      <option value="모집자">모집자 관련</option>
                      <option value="지원자">지원자 관련</option>
                      <option value="승인">승인 관련</option>
                      <option value="기타">기타</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="label">제목 <span className="text-red-500">*</span></label>
                  <input type="text" className="input-field" placeholder="문의 제목"
                    value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} required />
                </div>
                <div>
                  <label className="label">문의 내용 <span className="text-red-500">*</span></label>
                  <textarea className="input-field resize-none" rows={7}
                    placeholder="문의하실 내용을 상세하게 작성해주세요..."
                    value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} required />
                </div>
                <button type="submit" disabled={isSubmitting} className="btn-primary w-full py-4 text-base">
                  {isSubmitting ? <><Loader2 className="w-5 h-5 animate-spin" />전송 중...</> : <><Send className="w-5 h-5" />문의 전송하기</>}
                </button>
                <p className="text-xs text-dark-400 text-center">
                  제출된 문의는 개인정보처리방침에 따라 안전하게 처리됩니다.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
