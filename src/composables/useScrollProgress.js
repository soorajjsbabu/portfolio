import { useScroll } from '@vueuse/core'
import { computed } from 'vue'

export function useScrollProgress(threshold = 200) {
  const { y } = useScroll(window)

  // A number from 0 to 1
  const progress = computed(() => Math.min(y.value / threshold, 1))

  return { progress, y }
}