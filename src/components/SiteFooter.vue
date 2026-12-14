<script setup lang="ts">
import { docs, repo } from '../site'

const links = [
    { href: docs('features.md'), label: 'Features' },
    { href: docs('roadmap.md'), label: 'Beta roadmap' },
    { href: docs('api.md'), label: 'API' },
    { href: docs('mcp.md'), label: 'MCP server' },
    { href: docs('changelog.md'), label: 'Changelog' },
    { href: repo, label: 'GitHub' },
]
</script>

<template>
    <div class="closing">
        <div class="wrap">
            <h2 class="display">Waystation is in early development. Follow along on GitHub.</h2>
            <div class="ctas">
                <a class="btn light" :href="repo">View on GitHub</a>
                <a class="btn ghost" :href="docs('changelog.md')">Read the changelog</a>
            </div>
        </div>
    </div>
    <footer>
        <div class="wrap">
            <span>Waystation is licensed under the GNU AGPL-3.0.</span>
            <nav>
                <a v-for="link in links" :key="link.label" :href="link.href">{{ link.label }}</a>
            </nav>
        </div>
    </footer>
</template>

<style scoped>
.closing {
    background: var(--band);
    color: var(--band-text);
    padding: 80px 0;
}

.closing .wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 32px;
    flex-wrap: wrap;
}

.closing h2 {
    color: inherit;
    margin: 0;
    max-width: 620px;
}

.ctas {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
}

.light {
    background: #fff;
    color: #1f5c45;
}

.ghost {
    border-color: rgb(255 255 255 / 0.35);
    color: inherit;
}

footer {
    padding: 40px 0;
    font-size: 14px;
    color: var(--muted);
}

footer .wrap {
    display: flex;
    gap: 24px;
    align-items: center;
    flex-wrap: wrap;
}

nav {
    margin-left: auto;
    display: flex;
    gap: 24px;
    flex-wrap: wrap;
}

nav a {
    text-decoration: none;
}

nav a:hover {
    color: var(--text);
}
</style>
