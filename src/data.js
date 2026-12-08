// Edit this file to update the whole site. Images go in /public (e.g. public/projects/hr.png → "projects/hr.png").
export const profile = {
  name: 'Venn',
  fullName: 'Vinh Khánh',
  roles: ['Software Developer', 'Backend Engineer', 'Node.js Enthusiast', 'Always Learning'],
  tagline: 'Tôi xây dựng hệ thống backend gọn gàng, nhanh và dễ mở rộng — và thích làm cho chúng trông thật đẹp.',
  location: 'Việt Nam',
  avatar: '',
  cv: '',
  email: 'ongkhanhv2005@gmail.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/venncoder08' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/vinh-kh%C3%A1nh-16063b332/' },
  ],
}

export const about = {
  text: 'Mình là một developer đam mê backend, yêu thích việc biến những bài toán nghiệp vụ phức tạp thành hệ thống chạy mượt mà. Mình làm việc chủ yếu với Node.js, TypeScript và cơ sở dữ liệu quan hệ, đồng thời luôn tò mò với AI, automation và những công nghệ mới.',
  stats: [
    { value: 10, suffix: '+', label: 'Dự án đã làm' },
    { value: 2, suffix: '+', label: 'Năm học code' },
    { value: 15, suffix: '+', label: 'Công nghệ' },
  ],
}

export const projects = [
  {
    title: 'HR Management System',
    year: '2026',
    description: 'Hệ thống quản lý nhân sự: hồ sơ nhân viên, chấm công, KPI và phân quyền. Monorepo pnpm với API Express và giao diện React.',
    tech: ['TypeScript', 'Express', 'React', 'PostgreSQL', 'Prisma'],
    image: '',
    color: ['#6a11cb', '#2575fc'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'Rent Bot Platform',
    year: '2026',
    description: 'Website cho thuê bot Telegram, tích hợp đăng nhập Google và quản lý gói dịch vụ cho khách hàng.',
    tech: ['Node.js', 'Telegram API', 'OAuth', 'MongoDB'],
    image: '',
    color: ['#ff0080', '#7928ca'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'Meow Từ Vựng',
    year: '2025',
    description: 'Ứng dụng học từ vựng tiếng Anh vui nhộn với flashcard, lặp lại ngắt quãng và giao diện thân thiện.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Figma'],
    image: '',
    color: ['#f7971e', '#ffd200'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'RAG Knowledge Bot',
    year: '2025',
    description: 'Chatbot hỏi đáp trên tài liệu nội bộ bằng Retrieval-Augmented Generation và vector search.',
    tech: ['Python', 'LLM', 'Vector DB', 'FastAPI'],
    image: '',
    color: ['#00c6ff', '#0072ff'],
    repo: 'https://github.com/venncoder08',
    demo: '',
  },
  {
    title: 'Goldfish Price API',
    year: '2025',
    description: 'API theo dõi và tổng hợp giá, triển khai bằng Docker Compose với seed dữ liệu và trang quản trị.',
    tech: ['Python', 'Docker', 'REST API'],
    image: '',
    color: ['#11998e', '#38ef7d'],
    repo: 'https://github.com/venncoder08/goldfish-price',
    demo: '',
  },
]

export const skills = [
  { group: 'Ngôn ngữ', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'C++'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST API', 'Prisma', 'FastAPI'] },
  { group: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { group: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS', 'HTML/CSS'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker', 'Linux', 'Figma'] },
]

export const marquee = ['Node.js', 'TypeScript', 'React', 'PostgreSQL', 'MongoDB', 'Docker', 'Express', 'Python', 'Prisma', 'Git']
