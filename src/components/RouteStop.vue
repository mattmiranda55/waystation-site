<script setup lang="ts">
defineProps<{
    id: string
    label: string
    title: string
}>()
</script>

<template>
    <section :id class="stop">
        <div class="head">
            <div class="label">{{ label }}</div>
            <h2 class="display">{{ title }}</h2>
            <p v-if="$slots.intro"><slot name="intro" /></p>
        </div>
        <slot />
    </section>
</template>

<style scoped>
.stop {
    position: relative;
    padding: 72px 0 72px 72px;
}

.head {
    position: relative;
    margin-bottom: 40px;
}

.head::before {
    content: '';
    position: absolute;
    left: -52px;
    top: 4px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: var(--surface);
    border: 4px solid var(--signal);
}

.head p {
    margin: 16px 0 0;
    color: var(--muted);
    font-size: 18px;
    max-width: 640px;
}

@media (max-width: 860px) {
    .stop {
        padding: 56px 0 56px 32px;
    }

    .head::before {
        left: -28px;
        width: 16px;
        height: 16px;
    }
}
</style>
