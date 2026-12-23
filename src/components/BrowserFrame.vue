<script setup lang="ts">
import { ref, watch } from 'vue'

const props = defineProps<{
    src: string
    alt: string
    url?: string
    eager?: boolean
}>()

const missing = ref(false)
watch(() => props.src, () => (missing.value = false))
</script>

<template>
    <div class="frame">
        <div class="bar">
            <b /><b /><b />
            <span v-if="url">{{ url }}</span>
        </div>
        <div v-if="missing" class="missing" role="img" :aria-label="alt">{{ alt }}</div>
        <img v-else :src :alt width="2880" height="1800" :loading="eager ? 'eager' : 'lazy'" @error="missing = true" />
    </div>
</template>

<style scoped>
.frame {
    border-radius: 10px;
    border: 1px solid var(--border);
    background: var(--surface);
    box-shadow: var(--shadow);
    overflow: hidden;
    text-align: left;
}

.bar {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px;
    border-bottom: 1px solid var(--border);
    background: var(--surface-2);
}

.bar b {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--border);
}

.bar span {
    margin: 0 auto;
    font-family: var(--mono);
    font-size: 12px;
    color: var(--muted);
    padding: 2px 12px;
    border-radius: 4px;
    background: var(--surface);
    border: 1px solid var(--border);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.missing {
    display: grid;
    place-items: center;
    aspect-ratio: 2880 / 1800;
    font-family: var(--mono);
    font-size: 13px;
    color: var(--muted);
    background: var(--surface-2);
}
</style>
