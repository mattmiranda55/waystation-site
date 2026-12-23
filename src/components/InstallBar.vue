<script setup lang="ts">
import { Check, Copy } from 'lucide-vue-next'
import { computed, ref } from 'vue'

const release = 'https://github.com/mattmiranda55/waystation/releases/latest/download'

const tabs = [{
    id: 'install',
    label: 'Install',
    lines: ['curl -fsSL https://waystation.mattmiranda.dev/install.sh | sudo bash'],
}, {
    id: 'dry-run',
    label: 'Dry run',
    lines: ['curl -fsSL https://waystation.mattmiranda.dev/install.sh | bash -s -- --dry-run'],
}, {
    id: 'manual',
    label: 'Manual install',
    lines: [
        `curl -fsSLO ${release}/install.sh`,
        `curl -fsSLO ${release}/checksums.txt`,
        'sha256sum --check --ignore-missing checksums.txt',
        'sudo bash install.sh',
    ],
}]

const current = ref('install')
const tab = computed(() => tabs.find((t) => t.id === current.value)!)
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | undefined

async function copy() {
    await navigator.clipboard.writeText(tab.value.lines.join('\n'))
    copied.value = true
    clearTimeout(copiedTimer)
    copiedTimer = setTimeout(() => (copied.value = false), 2000)
}
</script>

<template>
    <div class="install">
        <div class="bar">
            <div class="tabs" role="tablist" aria-label="Install options">
                <button
                    v-for="t in tabs"
                    :id="`install-tab-${t.id}`"
                    :key="t.id"
                    role="tab"
                    :aria-selected="t.id === current"
                    aria-controls="install-panel"
                    @click="current = t.id"
                >
                    {{ t.label }}
                </button>
            </div>
            <button class="copy" :aria-label="copied ? 'Copied' : 'Copy commands'" @click="copy">
                <Check v-if="copied" :size="14" />
                <Copy v-else :size="14" />
                <span>{{ copied ? 'Copied' : 'Copy' }}</span>
            </button>
        </div>
        <pre id="install-panel" role="tabpanel" :aria-labelledby="`install-tab-${current}`"><code><span v-for="line in tab.lines" :key="line" class="line"><span class="prompt" aria-hidden="true">$ </span>{{ line }}
</span></code></pre>
    </div>
    <p class="notes">
        <span class="soon">Installs Beta 2. Use a new database.</span>
        Linux with systemd: Debian, Ubuntu or the RHEL family, on amd64 or arm64.
    </p>
</template>

<style scoped>
.install {
    max-width: 680px;
    margin: 32px auto 0;
    text-align: left;
    border-radius: 10px;
    border: 1px solid var(--code-border);
    background: var(--code-bg);
    overflow: hidden;
}

.bar {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 6px 8px;
    border-bottom: 1px solid var(--code-border);
    background: var(--code-bar);
}

.tabs {
    display: flex;
    gap: 2px;
    overflow-x: auto;
    scrollbar-width: none;
}

.tabs button,
.copy {
    font-family: var(--mono);
    font-size: 12px;
    padding: 5px 10px;
    border-radius: 6px;
    border: 1px solid transparent;
    background: none;
    color: var(--code-muted);
    cursor: pointer;
    white-space: nowrap;
}

.tabs button:hover,
.copy:hover {
    color: var(--code-text);
}

.tabs button[aria-selected='true'] {
    background: var(--code-active);
    border-color: var(--code-border);
    color: var(--code-text);
}

.copy {
    margin-left: auto;
    display: inline-flex;
    align-items: center;
    gap: 6px;
}

pre {
    margin: 0;
    padding: 14px 16px;
    overflow-x: auto;
    font-family: var(--mono);
    font-size: 13px;
    line-height: 1.7;
    color: var(--code-text);
}

.prompt {
    color: var(--code-accent);
    user-select: none;
}

.notes {
    max-width: 680px;
    margin: 12px auto 0;
    font-size: 13px;
    color: var(--muted);
}

.soon {
    color: var(--signal);
    font-weight: 500;
}
</style>
