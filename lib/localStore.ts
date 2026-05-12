// Local storage based data management (Supabase 연동 전 로컬 데이터 관리)
export interface RecruiterProfile {
  company_name: string
  contact_name: string
  phone: string
  email: string
  business_field: string
  region: string
  sales_method: string
  incentive_condition: string
  introduction: string
}

export interface ApplicantProfile {
  name: string
  phone: string
  email: string
  gender: string
  age: string
  experience: string
  available_region: string
  available_field: string
  desired_income: string
  self_introduction: string
}

export interface User {
  id: string
  email: string
  password: string
  user_type: 'recruiter' | 'applicant'
  created_at: string
  profile?: RecruiterProfile | ApplicantProfile
}

export interface JobPost {
  id: string
  user_id: string
  title: string
  company_name: string
  industry: string
  region: string
  sales_method: string
  payment_method: string
  content: string
  contact: string
  status: 'pending' | 'approved' | 'rejected'
  view_count: number
  created_at: string
  updated_at: string
  is_premium?: boolean
  deadline?: string
}

export interface ApplicantPost {
  id: string
  user_id: string
  title: string
  name: string
  experience: string
  specialty: string
  available_region: string
  desired_payment: string
  introduction: string
  contact_method: string
  status: 'pending' | 'approved' | 'rejected'
  view_count: number
  created_at: string
  updated_at: string
}

const generateId = () => Math.random().toString(36).substr(2, 9) + Date.now().toString(36)

// Users
export const getUsers = (): User[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('connectin_users')
  return data ? JSON.parse(data) : []
}

export const saveUsers = (users: User[]) => {
  localStorage.setItem('connectin_users', JSON.stringify(users))
}

export const createUser = (userData: Omit<User, 'id' | 'created_at'>): User => {
  const users = getUsers()
  const newUser: User = {
    ...userData,
    id: generateId(),
    created_at: new Date().toISOString(),
  }
  users.push(newUser)
  saveUsers(users)
  return newUser
}

export const findUserByEmail = (email: string): User | undefined => {
  return getUsers().find(u => u.email === email)
}

export const getUserById = (id: string): User | undefined => {
  return getUsers().find(u => u.id === id)
}

export const updateUserProfile = (userId: string, profile: RecruiterProfile | ApplicantProfile) => {
  const users = getUsers()
  const idx = users.findIndex(u => u.id === userId)
  if (idx !== -1) {
    users[idx].profile = profile
    saveUsers(users)
  }
}

// Job Posts (모집자 게시글)
export const getJobPosts = (): JobPost[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('connectin_job_posts')
  if (data) return JSON.parse(data)
  // 샘플 데이터
  const samples: JobPost[] = [
    {
      id: 'sample1',
      user_id: 'admin',
      title: '[서울] IT솔루션 B2B 영업인 모집 – 건당 수수료',
      company_name: '(주)테크솔루션',
      industry: 'IT/소프트웨어',
      region: '서울',
      sales_method: '방문영업',
      payment_method: '건당 수수료',
      content: 'B2B IT솔루션 영업 경험자 우대. 계약 성사 시 높은 수수료 제공. 유연한 근무환경.',
      contact: '02-1234-5678',
      status: 'approved',
      view_count: 142,
      created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      is_premium: true,
    },
    {
      id: 'sample2',
      user_id: 'admin',
      title: '[부산] 보험 영업 파트너 모집 – 월 고정+성과',
      company_name: '한국생명보험',
      industry: '보험/금융',
      region: '부산',
      sales_method: '소개영업',
      payment_method: '월 고정+성과',
      content: '보험 영업 유경험자 환영. 기존 고객 네트워크 활용 가능. 교육 지원 및 사무공간 제공.',
      contact: '051-9876-5432',
      status: 'approved',
      view_count: 87,
      created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 3).toISOString(),
      deadline: new Date(Date.now() + 86400000 * 2).toISOString(),
    },
    {
      id: 'sample3',
      user_id: 'admin',
      title: '[전국] 부동산 분양 영업인 모집 – 계약 성공 수수료',
      company_name: '리얼에셋그룹',
      industry: '부동산',
      region: '전국',
      sales_method: '방문영업',
      payment_method: '계약 성공 수수료',
      content: '아파트/오피스텔 분양 영업 전문가 모집. 계약 성사 시 고액 수수료. 법인 영업 경험자 우대.',
      contact: '010-1111-2222',
      status: 'approved',
      view_count: 215,
      created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 1).toISOString(),
      is_premium: true,
    },
    {
      id: 'sample4',
      user_id: 'admin',
      title: '[경기/인천] 뷰티 제품 온라인 영업 파트너',
      company_name: '뷰티하우스',
      industry: '뷰티/화장품',
      region: '경기/인천',
      sales_method: '온라인영업',
      payment_method: '건당 수수료',
      content: 'SNS 및 온라인 채널 활용 뷰티 제품 영업. 재택 근무 가능. 파트타임 환영.',
      contact: '010-3333-4444',
      status: 'approved',
      view_count: 63,
      created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 5).toISOString(),
    },
    {
      id: 'sample5',
      user_id: 'admin',
      title: '[대구/경북] F&B 프랜차이즈 가맹 영업',
      company_name: '브루밍F&B',
      industry: '식품/외식',
      region: '대구/경북',
      sales_method: '방문영업',
      payment_method: '계약 성공 수수료',
      content: '프랜차이즈 신규 가맹점 유치 영업. 외식업 네트워크 보유자 우대. 높은 계약 성공 수수료.',
      contact: '010-5555-6666',
      status: 'approved',
      view_count: 98,
      created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 4).toISOString(),
      deadline: new Date(Date.now() + 86400000 * 5).toISOString(),
    },
    {
      id: 'sample6',
      user_id: 'admin',
      title: '[서울/경기] 헬스케어 솔루션 제휴 영업 파트너',
      company_name: '케어라이프(주)',
      industry: '의료/헬스케어',
      region: '서울/경기',
      sales_method: '제휴영업',
      payment_method: '협의',
      content: '병원/클리닉 대상 헬스케어 솔루션 제휴 영업. 의료업계 네트워크 보유자 우대.',
      contact: '010-7777-8888',
      status: 'approved',
      view_count: 54,
      created_at: new Date(Date.now() - 86400000 * 6).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 6).toISOString(),
    },
  ]
  localStorage.setItem('connectin_job_posts', JSON.stringify(samples))
  return samples
}

export const saveJobPosts = (posts: JobPost[]) => {
  localStorage.setItem('connectin_job_posts', JSON.stringify(posts))
}

export const createJobPost = (postData: Omit<JobPost, 'id' | 'created_at' | 'updated_at' | 'view_count' | 'status'>): JobPost => {
  const posts = getJobPosts()
  const newPost: JobPost = {
    ...postData,
    id: generateId(),
    status: 'pending',
    view_count: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  posts.unshift(newPost)
  saveJobPosts(posts)
  return newPost
}

export const updateJobPostStatus = (id: string, status: 'pending' | 'approved' | 'rejected') => {
  const posts = getJobPosts()
  const idx = posts.findIndex(p => p.id === id)
  if (idx !== -1) {
    posts[idx].status = status
    posts[idx].updated_at = new Date().toISOString()
    saveJobPosts(posts)
  }
}

export const deleteJobPost = (id: string) => {
  const posts = getJobPosts().filter(p => p.id !== id)
  saveJobPosts(posts)
}

export const incrementJobPostView = (id: string) => {
  const posts = getJobPosts()
  const idx = posts.findIndex(p => p.id === id)
  if (idx !== -1) {
    posts[idx].view_count++
    saveJobPosts(posts)
  }
}

// Applicant Posts (지원자 게시글)
export const getApplicantPosts = (): ApplicantPost[] => {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('connectin_applicant_posts')
  if (data) return JSON.parse(data)
  // 샘플 데이터
  const samples: ApplicantPost[] = [
    {
      id: 'asample1',
      user_id: 'admin',
      title: 'IT/ERP 솔루션 B2B 영업 17년 경력 – 법인 신규 수주 전문',
      name: '김성진',
      experience: '17년',
      specialty: 'IT솔루션/ERP',
      available_region: '서울/경기',
      desired_payment: '건당 수수료',
      introduction: '법인 신규 수주 연 22건 달성. 최대 단건 8억 수주 경험. B2B 영업 전문가.',
      contact_method: '로그인 후 연락',
      status: 'approved',
      view_count: 189,
      created_at: new Date(Date.now() - 86400000 * 1).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 1).toISOString(),
    },
    {
      id: 'asample2',
      user_id: 'admin',
      title: '보험/금융 영업 20년 – 고객 유지율 94% 베테랑',
      name: '오태근',
      experience: '20년',
      specialty: '보험/금융',
      available_region: '전국',
      desired_payment: '월 고정+성과',
      introduction: '누적 계약 1,200건+, 고객 유지율 94%. 생명/손해보험 전문.',
      contact_method: '로그인 후 연락',
      status: 'approved',
      view_count: 234,
      created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'asample3',
      user_id: 'admin',
      title: '뷰티/화장품 영업 7년 – 월 신규 45명 유치 경력',
      name: '이지수',
      experience: '7년',
      specialty: '뷰티/화장품',
      available_region: '서울/경기/인천',
      desired_payment: '건당 수수료',
      introduction: '월 신규 유치 45명, 재구매율 81%. SNS/오프라인 병행 영업 전문.',
      contact_method: '로그인 후 연락',
      status: 'approved',
      view_count: 156,
      created_at: new Date(Date.now() - 86400000 * 3).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 3).toISOString(),
    },
    {
      id: 'asample4',
      user_id: 'admin',
      title: '부동산/분양 영업 13년 – 분양 완판 4개 단지 달성',
      name: '박재원',
      experience: '13년',
      specialty: '부동산/분양',
      available_region: '수도권/지방 광역시',
      desired_payment: '계약 성공 수수료',
      introduction: '분양 완판 4개 단지, 연 계약액 41억 달성. 법인/개인 고객 모두 가능.',
      contact_method: '로그인 후 연락',
      status: 'approved',
      view_count: 298,
      created_at: new Date(Date.now() - 86400000 * 4).toISOString(),
      updated_at: new Date(Date.now() - 86400000 * 4).toISOString(),
    },
  ]
  localStorage.setItem('connectin_applicant_posts', JSON.stringify(samples))
  return samples
}

export const saveApplicantPosts = (posts: ApplicantPost[]) => {
  localStorage.setItem('connectin_applicant_posts', JSON.stringify(posts))
}

export const createApplicantPost = (postData: Omit<ApplicantPost, 'id' | 'created_at' | 'updated_at' | 'view_count' | 'status'>): ApplicantPost => {
  const posts = getApplicantPosts()
  const newPost: ApplicantPost = {
    ...postData,
    id: generateId(),
    status: 'pending',
    view_count: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  posts.unshift(newPost)
  saveApplicantPosts(posts)
  return newPost
}

export const updateApplicantPostStatus = (id: string, status: 'pending' | 'approved' | 'rejected') => {
  const posts = getApplicantPosts()
  const idx = posts.findIndex(p => p.id === id)
  if (idx !== -1) {
    posts[idx].status = status
    posts[idx].updated_at = new Date().toISOString()
    saveApplicantPosts(posts)
  }
}

export const deleteApplicantPost = (id: string) => {
  const posts = getApplicantPosts().filter(p => p.id !== id)
  saveApplicantPosts(posts)
}

export const incrementApplicantPostView = (id: string) => {
  const posts = getApplicantPosts()
  const idx = posts.findIndex(p => p.id === id)
  if (idx !== -1) {
    posts[idx].view_count++
    saveApplicantPosts(posts)
  }
}
