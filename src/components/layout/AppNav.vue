<template>
    <nav class="fixed top-0 w-full z-50 h-20 px-6 md:px-12
                flex items-center justify-end
                border-b border-border bg-bg/80 backdrop-blur-md">
                
        <!-- Links: right side -->
        <ul class="flex items-center gap-8">
        <li v-for="link in links" :key="link.href">
            <a :href="link.href"
            class="text-muted text-sm font-medium hover:text-text 
                    transition-colors duration-200">
            {{ link.label }}
            </a>
        </li>
        </ul>

    </nav>
</template>

<script setup>
const links = [
    { href: '#about',    label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills',   label: 'Skills' },
    { href: '#contact',  label: 'Contact' },
]
</script>