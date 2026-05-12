export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-dark-50 pt-16">
      <div className="bg-gradient-to-br from-dark-900 to-primary-950 py-14">
        <div className="container-max text-center">
          <h1 className="text-3xl font-black text-white mb-2">개인정보처리방침</h1>
          <p className="text-white/60">커넥트인 개인정보 보호 정책</p>
        </div>
      </div>
      <div className="container-max py-12 max-w-4xl">
        <div className="card p-8 md:p-12">
          <p className="text-dark-500 text-sm mb-8">최종 업데이트: 2024년 1월 1일</p>
          <div className="bg-primary-50 border border-primary-200 rounded-xl p-5 mb-8">
            <p className="text-primary-800 text-sm font-semibold">커넥트인은 이용자의 개인정보를 중요하게 생각하며, 개인정보 보호법 등 관련 법령을 준수합니다.</p>
          </div>

          {[
            {
              title: '제1조 (개인정보의 수집 및 이용목적)',
              content: '회사는 다음의 목적을 위하여 개인정보를 처리합니다. 처리하고 있는 개인정보는 다음의 목적 이외의 용도로는 이용되지 않으며 이용 목적이 변경되는 경우에는 별도의 동의를 받는 등 필요한 조치를 이행할 예정입니다.\n\n① 회원가입 및 관리: 회원 가입의사 확인, 회원자격 유지·관리, 서비스 부정이용 방지, 각종 고지·통지 목적으로 개인정보를 처리합니다.\n② 서비스 제공: 영업매칭 서비스, 콘텐츠 제공, 맞춤 서비스 제공을 목적으로 개인정보를 처리합니다.\n③ 고충처리: 민원 처리, 분쟁 조정을 위한 기록 보존 목적으로 개인정보를 처리합니다.'
            },
            {
              title: '제2조 (수집하는 개인정보의 항목)',
              content: '① 모집자 회원: 회사명, 담당자명, 이메일, 연락처, 사업분야, 모집지역\n② 지원자 회원: 이름, 이메일, 연락처, 성별, 나이, 영업경력, 가능지역, 가능 영업분야\n③ 서비스 이용 과정에서 자동으로 수집되는 정보: IP 주소, 쿠키, 서비스 이용기록, 접속 로그'
            },
            {
              title: '제3조 (개인정보의 보유 및 이용기간)',
              content: '회사는 법령에 따른 개인정보 보유·이용기간 또는 정보주체로부터 개인정보를 수집 시에 동의 받은 개인정보 보유·이용기간 내에서 개인정보를 처리·보유합니다.\n\n① 회원정보: 회원탈퇴 시까지\n② 서비스 이용 기록: 3년\n③ 관련 법령에 따른 보존 기간이 있는 경우 해당 기간'
            },
            {
              title: '제4조 (개인정보의 제3자 제공)',
              content: '회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.\n\n① 이용자들이 사전에 동의한 경우\n② 법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우\n\n단, 모집자와 지원자 간의 연락처는 양측의 로그인 후 동의 하에 열람 가능합니다.'
            },
            {
              title: '제5조 (개인정보의 처리 위탁)',
              content: '회사는 원활한 개인정보 업무처리를 위하여 다음과 같이 개인정보 처리업무를 위탁하고 있습니다.\n\n① 클라우드 서버 운영: AWS, Google Cloud Platform\n② 이메일 발송: 이메일 서비스 제공업체'
            },
            {
              title: '제6조 (이용자의 권리·의무 및 그 행사방법)',
              content: '이용자는 회사에 대해 언제든지 다음 각 호의 개인정보 보호 관련 권리를 행사할 수 있습니다.\n\n① 개인정보 열람 요구\n② 오류 등이 있을 경우 정정 요구\n③ 삭제 요구\n④ 처리정지 요구\n\n권리 행사 문의: privacy@connect-in.kr'
            },
            {
              title: '제7조 (개인정보보호 책임자)',
              content: '회사는 개인정보 처리에 관한 업무를 총괄해서 책임지고, 개인정보 처리와 관련한 정보주체의 불만처리 및 피해구제 등을 위하여 아래와 같이 개인정보 보호책임자를 지정하고 있습니다.\n\n▶ 개인정보 보호책임자\n성명: 개인정보관리자\n직책: 개인정보보호팀장\n연락처: privacy@connect-in.kr'
            },
          ].map((section, i) => (
            <div key={i} className="mb-8">
              <h2 className="text-lg font-bold text-dark-900 mb-3 pb-2 border-b border-dark-100">{section.title}</h2>
              <p className="text-dark-600 leading-relaxed whitespace-pre-line text-sm">{section.content}</p>
            </div>
          ))}

          <div className="bg-dark-50 rounded-xl p-5 mt-8">
            <p className="text-dark-500 text-sm text-center">개인정보 관련 문의: privacy@connect-in.kr</p>
          </div>
        </div>
      </div>
    </div>
  )
}
