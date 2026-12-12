import { defineSiteConfig } from 'valaxy'

export default defineSiteConfig({
  url: 'https://pages.yzljc.top/',
  lang: 'zh-CN',
  title: "YZ_Ljc_'s Dev Logs",
  subtitle: 'Ciallo～(∠・ω< )⌒★',
  author: {
    name: 'YZ_Ljc_',
    avatar: '/avatar.png',
    status: {
      emoji: '❄️',
      message: 'Coding...',
    },
  },
  favicon: '/favicon.png',
  description: 'YZ_Ljc_ 的个人博客，记录技术折腾、开发随笔与日常。',
  social: [
    {
      name: 'GitHub',
      link: 'https://github.com/yz-ljc',
      icon: 'i-ri-github-line',
      color: '#6e5494',
    },
    {
      name: '哔哩哔哩',
      link: 'https://space.bilibili.com/592616376',
      icon: 'i-ri-bilibili-line',
      color: '#00A1D6',
    },
    {
      name: 'E-Mail',
      link: 'mailto:contact@yzljc.top',
      icon: 'i-ri-mail-line',
      color: '#3b78b8',
    },
    {
      name: '主站',
      link: 'https://www.yzljc.top/',
      icon: 'i-ri-home-4-line',
      color: '#3b78b8',
    },
    {
      name: '项目文档',
      link: 'https://docs.yzljc.top/',
      icon: 'i-ri-book-2-line',
      color: '#3b78b8',
    },
  ],
  search: {
    enable: true,
    type: 'fuse',
  },
  comment: {
    enable: true,
  },
  sponsor: {
    enable: false,
  },
  statistics: {
    enable: true,
    readTime: {
      speed: {
        cn: 300,
        en: 200,
      },
    },
  },
})
