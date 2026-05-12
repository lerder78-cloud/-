export default function TermsPage() {
  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      <div className="bg-gradient-to-br from-dark-900 to-primary-950 py-14">
        <div className="container-max text-center">
          <h1 className="text-3xl font-black text-white mb-2">이용약관</h1>
          <p className="text-white/60">커넥트인 서비스 이용약관</p>
        </div>
      </div>
      <div className="container-max py-12 max-w-4xl">
        <div className="card p-8 md:p-12 prose max-w-none">
          <p className="text-dark-500 text-sm mb-8">최종 업데이트: 2024년 1월 1일</p>

          {[
            {
              title: '제1조 (목적)',
              content: '이 약관은 커넥트인(이하 "회사")이 제공하는 영업매칭 플랫폼 서비스(이하 "서비스")의 이용조건 및 절차, 회사와 이용자의 권리, 의무, 책임사항 등을 규정함을 목적으로 합니다.'
            },
            {
              title: '제2조 (정의)',
              content: '① "서비스"란 회사가 제공하는 영업매칭 플랫폼 및 관련 제반 서비스를 의미합니다.\n② "이용자"란 이 약관에 따라 회사가 제공하는 서비스를 받는 회원 및 비회원을 말합니다.\n③ "회원"이란 회사의 서비스에 개인정보를 제공하여 회원등록을 한 자로서, 회사의 정보를 지속적으로 제공받으며 회사가 제공하는 서비스를 계속적으로 이용할 수 있는 자를 말합니다.\n④ "모집자 회원"이란 영업인을 모집하고자 하는 기업 또는 개인 사업자를 말합니다.\n⑤ "지원자 회원"이란 영업 활동을 하고자 하는 개인을 말합니다.'
            },
            {
              title: '제3조 (약관의 효력 및 변경)',
              content: '① 이 약관은 서비스를 이용하고자 하는 모든 이용자에 대하여 그 효력이 발생합니다.\n② 회사는 합리적인 사유가 발생할 경우에는 이 약관을 변경할 수 있으며, 약관을 변경할 경우에는 적용일자 및 변경사유를 명시하여 현행약관과 함께 서비스 초기화면에 그 적용일자 7일 이전부터 공지합니다.'
            },
            {
              title: '제4조 (회원가입)',
              content: '① 이용자는 회사가 정한 가입 양식에 따라 회원정보를 기입한 후 이 약관에 동의한다는 의사표시를 함으로써 회원가입을 신청합니다.\n② 회원은 반드시 모집자 또는 지원자 중 하나의 유형을 선택하여 가입하여야 합니다.\n③ 회사는 제1항과 같이 회원으로 가입할 것을 신청한 이용자 중 다음 각 호에 해당하지 않는 한 회원으로 등록합니다.'
            },
            {
              title: '제5조 (게시글 관리)',
              content: '① 모집자 회원은 영업인 모집 게시글을 작성할 수 있으며, 지원자 회원은 본인의 영업 프로필 게시글을 작성할 수 있습니다.\n② 작성된 게시글은 관리자의 승인 후 서비스에 노출됩니다.\n③ 관리자는 허위정보, 부적절한 내용이 포함된 게시글을 승인 없이 반려하거나 삭제할 수 있습니다.\n④ 이용자가 작성한 게시글에 포함된 개인정보는 해당 이용자의 책임 하에 관리됩니다.'
            },
            {
              title: '제6조 (개인정보 보호)',
              content: '회사는 이용자의 개인정보를 중요시하며, 정보통신망 이용촉진 및 정보보호 등에 관한 법률 및 개인정보 보호법을 준수합니다. 회사는 개인정보처리방침을 통하여 이용자가 제공하는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며 개인정보보호를 위해 어떠한 조치가 취해지고 있는지 알려드립니다.'
            },
            {
              title: '제7조 (서비스 이용제한)',
              content: '① 회사는 이용자가 이 약관의 의무를 위반하거나 서비스의 정상적인 운영을 방해한 경우, 경고, 일시정지, 영구이용정지 등으로 서비스 이용을 단계적으로 제한할 수 있습니다.\n② 허위 정보를 게시하거나 타인의 개인정보를 도용하는 행위는 엄격히 금지됩니다.'
            },
            {
              title: '제8조 (면책조항)',
              content: '① 회사는 천재지변 또는 이에 준하는 불가항력으로 인하여 서비스를 제공할 수 없는 경우에는 서비스 제공에 관한 책임이 면제됩니다.\n② 회사는 이용자 상호간 또는 이용자와 제3자 상호간에 서비스를 매개로 발생한 분쟁에 대해서는 개입할 의무가 없으며, 이로 인한 손해를 배상할 책임도 없습니다.'
            },
          ].map((section, i) => (
            <div key={i} className="mb-8">
              <h2 className="text-lg font-bold text-dark-900 mb-3 pb-2 border-b border-dark-100">{section.title}</h2>
              <p className="text-dark-600 leading-relaxed whitespace-pre-line text-sm">{section.content}</p>
            </div>
          ))}

          <div className="bg-dark-50 rounded-xl p-5 mt-8">
            <p className="text-dark-500 text-sm text-center">본 약관에 관한 문의사항은 help@connect-in.kr로 연락해주세요.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
