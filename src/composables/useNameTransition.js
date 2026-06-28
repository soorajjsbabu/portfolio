import { computed } from 'vue'
import { useElementBounding } from '@vueuse/core'
import { useScrollProgress } from './useScrollProgress'

// heroNameRef is passed in from App.vue so Vue can guarantee it's set before observation starts
export function useNameTransition(heroNameRef) {
  const { top: heroTop, left: heroLeft } = useElementBounding(heroNameRef)
  const { progress } = useScrollProgress(300)

  function lerp(a, b, t) { return a + (b - a) * t }

  // Must match nav's px-6 (left) and vertically center the two-line
  // name (1.1rem * leading-tight(1.25) * 2 lines = 44px) inside nav's h-20 (80px)
  const NAV_LEFT = 24
  const NAV_TOP  = 18

  const floatStyle = computed(() => ({
    top:      `${lerp(heroTop.value, NAV_TOP, progress.value)}px`,
    left:     `${lerp(heroLeft.value, NAV_LEFT, progress.value)}px`,
    fontSize: `${lerp(4.5, 1.1, progress.value)}rem`,
    // Only clickable once it has fully docked into the nav
    pointerEvents: progress.value >= 1 ? 'auto' : 'none',
  }))

  return { floatStyle }
}