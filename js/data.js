/*
 * 프로필 데이터
 * 이 파일만 수정하면 사이트 내용이 바뀝니다.
 * 프로젝트를 추가하려면 projects 배열에 항목을 넣으세요.
 */
window.PROFILE = {
  name: '채현민',
  role: '백엔드 개발자 (고급) · 설계자',
  tagline: '안정적인 구조를 설계하고, 그 위에서 견고한 백엔드를 구현합니다.',

  about: [
    '백엔드 개발을 중심으로 요구사항 분석부터 시스템 설계, 구현, 운영까지 전 과정을 다룹니다.',
    '유지보수성과 확장성을 고려한 구조 설계를 중요하게 생각하며, 데이터 모델링과 RDB 설계에 강점이 있습니다.',
  ],

  skills: [
    { category: 'Language', items: ['Java', 'JavaScript'] },
    { category: 'Frontend', items: ['Vue'] },
    { category: 'Database', items: ['RDB'] },
    { category: 'Design', items: ['분석 및 설계'] },
  ],

  projects: [
    {
      period: '2026.04 ~ 2026.12',
      name: '삼성 지원WP현대화과제',
      roles: ['분석 및 설계', '개발'],
      summary: '지원 업무 시스템의 현대화를 위한 요구사항 분석, 시스템 설계 및 개발을 수행했습니다.',
      tech: ['Java', 'JavaScript', 'Vue', 'RDB'],
      link: '',
      file: '',
    },
  ],

  contact: {
    email: 'test@gmail.com',
  },
};
