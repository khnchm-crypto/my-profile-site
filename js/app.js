/* Vue 3 앱: 데이터 바인딩, 다크모드, 모바일 메뉴, 스크롤 스파이, 섹션 페이드인 */
const { createApp } = Vue;

createApp({
  data() {
    return {
      profile: window.PROFILE,
      dark: false,
      menuOpen: false,
      copied: false,
      activeSection: 'about',
      sections: [
        { id: 'about', label: '소개' },
        { id: 'skills', label: '기술' },
        { id: 'projects', label: '프로젝트' },
        { id: 'contact', label: '연락처' },
      ],
    };
  },

  mounted() {
    // 다크모드: 저장된 값 > 시스템 설정 순
    const saved = localStorage.getItem('theme');
    this.dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    this.applyTheme();

    // 섹션 진입 시 페이드인
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible');
            revealObserver.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

    // 스크롤 스파이: 현재 보이는 섹션을 내비게이션에 표시
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) this.activeSection = e.target.id;
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    this.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) spyObserver.observe(el);
    });
  },

  methods: {
    applyTheme() {
      document.documentElement.classList.toggle('dark', this.dark);
    },
    toggleTheme() {
      this.dark = !this.dark;
      localStorage.setItem('theme', this.dark ? 'dark' : 'light');
      this.applyTheme();
    },
    goTo(id) {
      this.menuOpen = false;
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    },
    async copyEmail() {
      try {
        await navigator.clipboard.writeText(this.profile.contact.email);
        this.copied = true;
        setTimeout(() => (this.copied = false), 1500);
      } catch (err) {
        alert('복사에 실패했습니다. 이메일: ' + this.profile.contact.email);
      }
    },
  },
}).mount('#app');
