<script setup>
import { ref, provide } from 'vue'
import { useNameTransition } from './composables/useNameTransition'
import AppNav from './components/layout/AppNav.vue'
import AppFooter from './components/layout/AppFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import AboutSection from './components/sections/AboutSection.vue'
import ProjectsSection from './components/sections/ProjectsSection.vue'
import SkillsSection from './components/sections/SkillsSection.vue'
import ContactSection from './components/sections/ContactSection.vue'

// Create the ref here so Vue controls its lifecycle
const heroNameRef = ref(null)
// Provide it down to HeroSection which will attach it to the h1
provide('heroNameRef', heroNameRef)
// Pass it into the composable so measurement starts after the element is guaranteed to exist
const { floatStyle } = useNameTransition(heroNameRef)
</script>

<template>
  <div>
    <AppNav />

    <a href="#hero"
       class="fixed z-50 font-black leading-tight tracking-tight"
       :style="floatStyle">
      <span class="text-accent">Sooraj</span>
      <br>
      <span class="text-text">Srinivasa Babu</span>
    </a>
    
    <main>
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </main>
    <AppFooter />
  </div>
</template>
