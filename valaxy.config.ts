import type { UserThemeConfig } from 'valaxy-theme-yun'
import { defineValaxyConfig } from 'valaxy'

export default defineValaxyConfig<UserThemeConfig>({
  theme: 'yun',

  themeConfig: {
    colors: {
      primary: '#3b78b8',
    },

    banner: {
      enable: true,
      title: "YZ_Ljc_'s Dev Logs",
      cloud: {
        enable: true,
      },
    },

    pages: [
      {
        name: '主站',
        url: 'https://www.yzljc.top/',
        icon: 'i-ri-home-4-line',
        color: '#3b78b8',
      },
      {
        name: '项目文档',
        url: 'https://docs.yzljc.top/',
        icon: 'i-ri-book-2-line',
        color: '#5b8cb5',
      },
    ],

    footer: {
      since: 2020,
      powered: false,
      beian: {
        enable: false,
      },
    },
  },

  unocss: {
    safelist: [
      'i-ri-home-4-line',
      'i-ri-book-2-line',
      'i-ri-github-line',
      'i-ri-bilibili-line',
      'i-ri-mail-line',
    ],
  },
})
