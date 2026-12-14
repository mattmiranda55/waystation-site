<script setup lang="ts">
import { Github, Moon, Sun } from 'lucide-vue-next'
import { docs, isDark, repo, toggleTheme } from '../site'

const links = [
    { href: '#why', label: 'Why Waystation' },
    { href: '#features', label: 'Features' },
    { href: '#screenshots', label: 'Screenshots' },
    { href: '#roadmap', label: 'Roadmap' },
    { href: docs('features.md'), label: 'Docs' },
]
</script>

<template>
    <header>
        <div class="wrap">
            <a class="brand" href="#">
                <img src="/favicon.svg" width="30" height="30" alt="" />
                <span>Waystation</span>
            </a>
            <nav>
                <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
            </nav>
            <div class="actions">
                <button class="icon-btn" :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'" @click="toggleTheme">
                    <Moon v-if="isDark" :size="16" />
                    <Sun v-else :size="16" />
                </button>
                <a class="btn btn-outline btn-sm" :href="repo">
                    <Github :size="16" />
                    GitHub
                </a>
            </div>
        </div>
    </header>
</template>

<style scoped>
header {
    position: sticky;
    top: 0;
    z-index: 10;
    background: color-mix(in srgb, var(--bg) 85%, transparent);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
}

header .wrap {
    display: flex;
    align-items: center;
    gap: 32px;
    height: 64px;
}

.brand {
    display: flex;
    align-items: center;
    gap: 10px;
    text-decoration: none;
}

.brand span {
    font-family: var(--serif);
    font-size: 26px;
    color: var(--ink);
    line-height: 1;
}

nav {
    display: flex;
    gap: 24px;
    font-size: 14px;
    color: var(--muted);
}

nav a {
    text-decoration: none;
}

nav a:hover {
    color: var(--text);
}

.actions {
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: 8px;
}

.icon-btn {
    width: 36px;
    height: 36px;
    display: grid;
    place-items: center;
    border-radius: 6px;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--muted);
    cursor: pointer;
}

.icon-btn:hover {
    color: var(--text);
}

@media (max-width: 860px) {
    nav {
        display: none;
    }
}
</style>
