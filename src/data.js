// Edit this file to update the whole site. Images go in /public (e.g. public/projects/hr.png → "projects/hr.png").
// Text fields can be a plain string, or { vi, en } when the two languages differ.
export const profile = {
  name: 'Venn',
  fullName: 'Vinh Khánh',
  roles: ['Backend Developer', 'AI Automation Builder', 'Future Solution Architect'],
  tagline: {
    vi: 'Sinh viên năm cuối HCMUS, đang làm việc tại BIMLab — mình xây hệ thống backend chạy thật, phục vụ người dùng thật.',
    en: 'Final-year HCMUS student working at BIMLab — I build backend systems that run in production for real users.',
  },
  avatar: '',
  cv: '',
  email: 'ongkhanhv2005@gmail.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/venncoder08' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vinh-kh%C3%A1nh-16063b332/' },
  ],
}

export const about = {
  text: {
    vi: 'Mình là sinh viên năm cuối ngành Hệ thống thông tin tại ĐH Khoa học Tự nhiên (HCMUS), và đã đưa phần mềm của mình vào vận hành thực tế. Mình xây dựng và vận hành hệ thống cho Gobot, một khách hàng thật, chạy ổn định suốt 5 tháng. Hiện mình đang đào sâu Java Spring Boot, Spring Cloud và Spring AI để xây dựng những hệ thống AI Automation.',
    en: "I'm a final-year Information Systems student at the University of Science (HCMUS), and my software already runs in production. I built and operate the system behind Gobot, a real client, running reliably for 5 months. Right now I'm going deep on Java Spring Boot, Spring Cloud and Spring AI to build AI automation systems.",
  },
  now: [
    {
      icon: '🎓',
      label: { vi: 'Học vấn', en: 'Education' },
      value: { vi: 'HCMUS — Hệ thống thông tin', en: 'HCMUS — Information Systems' },
      note: { vi: 'Sinh viên năm cuối', en: 'Final-year student' },
    },
    {
      icon: '💼',
      label: { vi: 'Công việc', en: 'Work' },
      value: 'BIMLab',
      url: 'https://bimlab.com.vn/',
      note: { vi: 'Đang làm việc', en: 'Currently working here' },
    },
    {
      icon: '📚',
      label: { vi: 'Đang học', en: 'Learning' },
      value: 'Spring Boot · Spring Cloud · Spring AI',
      note: { vi: 'Hướng tới hệ thống AI Automation', en: 'Toward AI automation systems' },
    },
    {
      icon: '🎯',
      label: { vi: 'Đang tìm', en: 'Looking for' },
      value: { vi: 'Vị trí Fresher Backend', en: 'Fresher Backend roles' },
      note: { vi: 'Sẵn sàng bắt đầu', en: 'Open to opportunities' },
      highlight: true,
    },
  ],
  impact: {
    title: { vi: 'Gobot — khách hàng thật', en: 'Gobot — a real client' },
    stats: [
      { value: 10637, suffix: '+', label: { vi: 'Đơn hàng đã xử lý', en: 'Orders processed' } },
      { value: 98.2, decimals: 1, suffix: '%', label: { vi: 'Tỉ lệ thành công', en: 'Success rate' } },
      { value: 5, label: { vi: 'Tháng vận hành thực tế', en: 'Months in production' } },
    ],
  },
  roadmap: [
    {
      stage: { vi: 'Hiện tại', en: 'Now' },
      title: 'Backend Developer',
      text: {
        vi: 'Xây dựng và vận hành hệ thống thực tế tại BIMLab và cho Gobot.',
        en: 'Building and running production systems at BIMLab and for Gobot.',
      },
    },
    {
      stage: { vi: 'Tiếp theo', en: 'Next' },
      title: 'AI Automation Engineer',
      text: {
        vi: 'Dùng Spring Boot, Spring Cloud và Spring AI để tạo hệ thống tự động hóa thông minh.',
        en: 'Using Spring Boot, Spring Cloud and Spring AI to build intelligent automation.',
      },
    },
    {
      stage: { vi: 'Mục tiêu', en: 'Ultimate goal' },
      title: 'Solution Architect',
      text: {
        vi: 'Thiết kế những hệ thống trọn vẹn: mở rộng tốt, tin cậy và giải quyết đúng bài toán kinh doanh.',
        en: 'Designing end-to-end systems that scale, stay reliable and solve real business problems.',
      },
    },
  ],
}

export const projects = [
  {
    title: 'Gobot',
    year: '2026',
    badge: { vi: 'Khách hàng thật', en: 'Real client' },
    description: {
      vi: 'Hệ thống cho khách hàng Gobot, vận hành 5 tháng với hơn 10.637 đơn và tỉ lệ thành công 98,2%.',
      en: 'Production system for Gobot, a real client: 5 months live, 10,637+ orders and a 98.2% success rate.',
    },
    tech: ['Node.js', 'Telegram API', 'OAuth', 'MongoDB'],
    image: '',
    color: ['#f0b90b', '#f0960b'],
    repo: '',
    demo: '',
  },
  {
    title: 'HR Management System',
    year: '2026',
    description: {
      vi: 'Hệ thống quản lý nhân sự: hồ sơ nhân viên, chấm công, KPI và phân quyền. Monorepo pnpm với API Express và giao diện React.',
      en: 'HR management system: employee records, timekeeping, KPIs and role-based access. pnpm monorepo with an Express API and a React frontend.',
    },
    tech: ['TypeScript', 'Express', 'React', 'PostgreSQL', 'Prisma'],
    image: '',
    color: ['#6a11cb', '#2575fc'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'Meow Từ Vựng',
    year: '2025',
    description: {
      vi: 'Ứng dụng học từ vựng tiếng Anh vui nhộn với flashcard, lặp lại ngắt quãng và giao diện thân thiện.',
      en: 'A playful English vocabulary app with flashcards, spaced repetition and a friendly interface.',
    },
    tech: ['JavaScript', 'HTML', 'CSS', 'Figma'],
    image: '',
    color: ['#ff0080', '#7928ca'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'RAG Knowledge Bot',
    year: '2025',
    description: {
      vi: 'Chatbot hỏi đáp trên tài liệu nội bộ bằng Retrieval-Augmented Generation và vector search.',
      en: 'A Q&A chatbot over internal documents using Retrieval-Augmented Generation and vector search.',
    },
    tech: ['Python', 'LLM', 'Vector DB', 'FastAPI'],
    image: '',
    color: ['#00c6ff', '#0072ff'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'Goldfish Price API',
    year: '2025',
    description: {
      vi: 'API theo dõi và tổng hợp giá, triển khai bằng Docker Compose với seed dữ liệu và trang quản trị.',
      en: 'A price tracking and aggregation API, deployed with Docker Compose, seed data and an admin panel.',
    },
    tech: ['Python', 'Docker', 'REST API'],
    image: '',
    color: ['#11998e', '#38ef7d'],
    repo: 'https://github.com/venncoder08/goldfish-price',
    demo: '',
  },
]

export const skills = [
  { group: { vi: 'Ngôn ngữ', en: 'Languages' }, items: ['Java', 'JavaScript', 'TypeScript', 'Python', 'C++'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'Spring Boot', 'REST API', 'Prisma'] },
  { group: { vi: 'Đang học', en: 'Learning' }, items: ['Spring Cloud', 'Spring AI', 'AI Automation', 'System Design'] },
  { group: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { group: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS', 'HTML/CSS'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Figma'] },
]

export const marquee = ['Java', 'Spring Boot', 'Spring AI', 'Node.js', 'TypeScript', 'PostgreSQL', 'MongoDB', 'Docker', 'React', 'Python']

// Interface text.
export const ui = {
  nav: { about: { vi: 'Giới thiệu', en: 'About' }, work: { vi: 'Dự án', en: 'Work' }, skills: { vi: 'Kỹ năng', en: 'Skills' }, contact: { vi: 'Liên hệ', en: 'Contact' } },
  greeting: { vi: 'Xin chào, mình là', en: "Hi, I'm" },
  ctaWork: { vi: 'Xem dự án →', en: 'See my work →' },
  ctaCv: { vi: 'Tải CV', en: 'Download CV' },
  badge: { vi: 'ĐANG TÌM VỊ TRÍ FRESHER • HCMUS • ', en: 'OPEN TO FRESHER ROLES • HCMUS • ' },
  aboutLabel: { vi: '// 01 — Giới thiệu', en: '// 01 — About me' },
  zoomTitle: { vi: 'Câu chuyện của mình', en: 'My story' },
  nowTitle: { vi: 'Hiện tại', en: 'Right now' },
  roadmapTitle: { vi: 'Lộ trình', en: 'Roadmap' },
  workLabel: { vi: '// 02 — Dự án tiêu biểu', en: '// 02 — Selected work' },
  workTitle: { vi: ['Dự án', 'nổi bật'], en: ['Featured', 'projects'] },
  moreOnGithub: { vi: ['Xem thêm', 'trên GitHub ↗'], en: ['More on', 'GitHub ↗'] },
  skillsLabel: { vi: '// 03 — Bộ công cụ', en: '// 03 — Toolbox' },
  skillsTitle: { vi: ['Kỹ năng &', 'công cụ'], en: ['Skills &', 'tools'] },
  contactLabel: { vi: '// 04 — Liên hệ', en: '// 04 — Contact' },
  contactTitle: { vi: ['Cùng tạo', 'điều gì đó', 'thật ngầu.'], en: ["Let's build", 'something', 'great.'] },
  sendEmail: { vi: 'Gửi email ✉', en: 'Email me ✉' },
  copy: { vi: 'copy', en: 'copy' },
  copied: { vi: '✓ đã copy', en: '✓ copied' },
  madeWith: { vi: 'Làm với ♥ & motion.', en: 'Made with ♥ & motion.' },
  localTime: { vi: 'Giờ địa phương', en: 'Local time' },
  backToTop: { vi: 'Lên đầu trang ↑', en: 'Back to top ↑' },
  themeToLight: { vi: 'Chuyển sang giao diện sáng', en: 'Switch to light theme' },
  themeToDark: { vi: 'Chuyển sang giao diện tối', en: 'Switch to dark theme' },
  langSwitch: { vi: 'Switch to English', en: 'Chuyển sang tiếng Việt' },
}
