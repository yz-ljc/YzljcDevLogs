<script lang="ts" setup>
import { onMounted, ref } from 'vue'

const year = ref(new Date().getFullYear())

onMounted(() => {
  const currentYear = new Date().getFullYear()
  if (year.value !== currentYear)
    year.value = currentYear
})
</script>

<template>
  <footer
    flex="~ col"
    class="relative yun-footer va-footer px-4 py-4 pt-0 text-$va-c-text-light w-full mt-14"
    bg="white dark:$va-c-bg-soft"
    text="center sm"
  >
    <YunCloud class="absolute top--10 left-0 right-0" />

    <div class="copyright flex justify-center items-center" p="2">
      <span>&copy; 2020&ndash;{{ year }} YZ_Ljc_. All rights reserved.</span>
    </div>

    <slot />

    <div class="yun-footer-gradient" />
  </footer>
</template>

<style lang="scss">
.yun-footer {
  letter-spacing: 0.04rem;
  line-height: 1.8;
}

.yun-footer-gradient {
  --gradient-from: 161 196 253;
  --gradient-to: 194 233 251;
  --yun-footer-gradient-opacity: 0.2;

  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100%;
  height: 300px;
  z-index: 999;
  pointer-events: none;
  background: linear-gradient(
    to right,
    rgb(var(--gradient-from) / var(--yun-footer-gradient-opacity)) 0,
    rgb(var(--gradient-to) / var(--yun-footer-gradient-opacity)) 100%
  );
  mask-image: linear-gradient(#fff0, #000 70%);
  animation: fade-in 2s;

  html.dark & {
    --gradient-from: 96 156 245;
    --gradient-to: 120 140 230;
    --yun-footer-gradient-opacity: 0.07;
  }
}
</style>
