<script setup lang="ts">
import { computed, ref } from 'vue'
import { screens, screenshot } from '../site'
import BrowserFrame from './BrowserFrame.vue'
import RouteStop from './RouteStop.vue'

const current = ref('contact')
const screen = computed(() => screens.find((s) => s.name === current.value)!)
</script>

<template>
    <RouteStop id="screenshots" label="03 / Screenshots" title="Take a look around.">
        <template #intro>These screens come from the current source, which is ahead of Beta 1.</template>
        <div class="tabs" role="tablist" aria-label="Screens">
            <button
                v-for="s in screens"
                :key="s.name"
                role="tab"
                :aria-selected="s.name === current"
                @click="current = s.name"
            >
                {{ s.label }}
            </button>
        </div>
        <BrowserFrame :src="screenshot(screen.name)" :alt="screen.label" :url="`crm.yourcompany.com${screen.path}`" />
    </RouteStop>
</template>

<style scoped>
.tabs {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    margin-bottom: 24px;
}

button {
    font-family: var(--mono);
    font-size: 12px;
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid transparent;
    background: none;
    color: var(--muted);
    cursor: pointer;
    white-space: nowrap;
}

button:hover {
    color: var(--text);
}

button[aria-selected='true'] {
    background: var(--surface);
    border-color: var(--border);
    color: var(--ink);
}
</style>
