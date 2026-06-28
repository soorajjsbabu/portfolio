<script setup>
import { inject } from 'vue'
// App.vue owns this ref and provides it — we just attach it to the h1
const heroNameRef = inject('heroNameRef')

// A named function ref (not an inline arrow in the template) so the
// template compiler's auto-unwrap never touches heroNameRef.value
function setHeroNameEl(el) {
  heroNameRef.value = el
}
</script>

<template>
  <section id="hero" class="min-h-screen bg-bg flex items-center px-6 pt-24">
    <div class="max-w-3xl">

        <!-- <p class="text-muted text-xs font-semibold uppercase tracking-[0.2em]">
            Wellington, NZ · Open to Work
        </p> -->

        <h1 :ref="setHeroNameEl"
            class="invisible text-5xl md:text-7xl font-black mt-4 leading-tight tracking-tight">
            <span class="text-accent">
                Sooraj    
            </span>
            <br>
            <span class="text-text">
                Srinivasa Babu
            </span>
        </h1>

        <p class="text-muted text-base mt-5 max-w-xl mx-auto leading-relaxed">
            I build and ship AI systems end-to-end from RAG pipelines to Vue frontends to
            containerised production deployments. 89% eval score. 35% bundle reduction.
        </p>

        <div class="flex items-center gap-3 mt-6 flex-wrap">
            <span class="text-muted text-sm">Wellington, NZ</span>
            <span class="text-muted">·</span>
            <!-- The badge: green dot + pill -->
            <span class="flex items-center gap-1.5 bg-surface border border-border 
                        text-xs font-semibold px-3 py-1 rounded-full text-green-400">
                <span class="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                Open to Work
            </span>
        </div>
    </div>
  </section>
</template>