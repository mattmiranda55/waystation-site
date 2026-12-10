<script setup lang="ts">
const props = defineProps<{
    title: string
    code: string
}>()

const lines = props.code.trim().split('\n')
</script>

<template>
    <div class="frame">
        <div class="bar">
            <b /><b /><b />
            <span>{{ title }}</span>
        </div>
        <pre><code><span v-for="(line, i) in lines" :key="i" :class="{ comment: line.startsWith('#') }">{{ line }}
</span></code></pre>
    </div>
</template>

<style scoped>
.frame {
    border-radius: 10px;
    border: 1px solid var(--code-border);
    background: var(--code-bg);
    box-shadow: var(--shadow);
    overflow: hidden;
}

.bar {
    display: flex;
    align-items: center;
    gap: 6px;
    height: 36px;
    padding: 0 14px;
    border-bottom: 1px solid var(--code-border);
    background: var(--code-bar);
}

.bar b {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--code-border);
}

.bar span {
    margin: 0 auto;
    font-family: var(--mono);
    font-size: 12px;
    color: var(--code-muted);
}

pre {
    margin: 0;
    padding: 20px 24px;
    overflow-x: auto;
    font-family: var(--mono);
    font-size: 13px;
    line-height: 1.7;
    color: var(--code-text);
}

.comment {
    color: var(--code-accent);
}
</style>
