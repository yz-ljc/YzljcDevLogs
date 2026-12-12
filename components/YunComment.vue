<script lang="ts" setup>
import { useAppStore } from 'valaxy'
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { giscusConfig } from '../giscus.config'

const route = useRoute()
const appStore = useAppStore()
const containerRef = ref<HTMLElement | null>(null)

const isConfigured = computed(() => Boolean(giscusConfig.repo && giscusConfig.repoId && giscusConfig.categoryId))
const giscusTheme = computed(() => (appStore.isDark ? 'dark_dimmed' : 'light'))

function mountGiscus() {
  if (typeof window === 'undefined' || !containerRef.value || !isConfigured.value)
    return

  containerRef.value.innerHTML = ''
  const script = document.createElement('script')
  script.src = 'https://giscus.app/client.js'
  script.async = true
  script.crossOrigin = 'anonymous'
  script.setAttribute('data-repo', giscusConfig.repo)
  script.setAttribute('data-repo-id', giscusConfig.repoId)
  script.setAttribute('data-category', giscusConfig.category)
  script.setAttribute('data-category-id', giscusConfig.categoryId)
  script.setAttribute('data-mapping', giscusConfig.mapping)
  script.setAttribute('data-strict', giscusConfig.strict)
  script.setAttribute('data-reactions-enabled', giscusConfig.reactionsEnabled)
  script.setAttribute('data-emit-metadata', giscusConfig.emitMetadata)
  script.setAttribute('data-input-position', giscusConfig.inputPosition)
  script.setAttribute('data-theme', giscusTheme.value)
  script.setAttribute('data-lang', giscusConfig.lang)
  script.setAttribute('data-loading', giscusConfig.loading)
  containerRef.value.appendChild(script)
}

function syncGiscusTheme() {
  if (typeof window === 'undefined' || !containerRef.value)
    return
  const iframe = containerRef.value.querySelector<HTMLIFrameElement>('iframe.giscus-frame')
  if (!iframe?.contentWindow)
    return
  iframe.contentWindow.postMessage(
    { giscus: { setConfig: { theme: giscusTheme.value } } },
    'https://giscus.app',
  )
}

watch([containerRef, () => route.path], ([el]) => {
  if (el)
    mountGiscus()
}, { immediate: true })

watch(giscusTheme, () => {
  syncGiscusTheme()
})
</script>

<template>
  <YunCard w="full" p="4" class="comment yun-comment sm:p-6 lg:px-12 xl:px-16">
    <ClientOnly>
      <div v-if="isConfigured" ref="containerRef" class="giscus-wrapper" />
      <div v-else class="giscus-setup-hint">
        <p class="giscus-setup-title">Giscus GitHub 评论尚未配置</p>
        <p class="giscus-setup-desc">
          请前往 <a href="https://giscus.app/zh-CN" target="_blank" rel="noopener noreferrer">giscus.app</a>
          获取 <code>repoId</code> 与 <code>categoryId</code>，填入项目根目录的 <code>giscus.config.ts</code> 后即可使用 GitHub 登录评论。
        </p>
      </div>
    </ClientOnly>
  </YunCard>
</template>

<style scoped>
.giscus-wrapper {
  width: 100%;
  min-height: 120px;
}

.giscus-setup-hint {
  width: 100%;
  padding: 1.25rem 1rem;
  border: 1px dashed rgba(128, 128, 128, 0.35);
  border-radius: 10px;
  text-align: center;
  font-size: 0.875rem;
  line-height: 1.7;
  color: var(--va-c-text-2);
}

.giscus-setup-title {
  margin: 0 0 0.35rem;
  font-weight: 600;
  color: var(--va-c-text);
}

.giscus-setup-desc {
  margin: 0;
}

.giscus-setup-desc a {
  color: var(--va-c-primary);
  text-decoration: underline;
}

.giscus-setup-desc code {
  padding: 0.1rem 0.35rem;
  border-radius: 4px;
  background: rgba(128, 128, 128, 0.14);
  font-size: 0.82em;
}
</style>
