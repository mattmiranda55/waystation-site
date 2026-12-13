<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import RouteStop from './RouteStop.vue'

type Station = {
    when: string
    title: string
    now?: boolean
    done?: boolean
    items: { text: string, done?: boolean }[]
}

const stations: Station[] = [{
    when: 'v0.1 · Built',
    title: 'Contacts and campaigns',
    done: true,
    items: [
        { text: 'Sign-in, password reset and first-run setup', done: true },
        { text: 'Contacts, companies and importers', done: true },
        { text: 'Lists and segments', done: true },
        { text: 'Campaigns through Amazon SES', done: true },
        { text: 'Suppression list and webhooks', done: true },
    ],
}, {
    when: 'v0.2 · Built, in testing',
    title: 'Sequences',
    done: true,
    items: [
        { text: 'Microsoft 365 mailboxes', done: true },
        { text: 'Sequence builder with reply detection', done: true },
        { text: 'Tasks for each rep', done: true },
    ],
}, {
    when: 'v0.3 · In progress',
    title: 'Leads, integrations and reporting',
    now: true,
    items: [
        { text: 'REST API and MCP server', done: true },
        { text: 'Teams and managers', done: true },
        { text: 'Lead inbox and routing', done: true },
        { text: 'Embedded signup forms' },
        { text: 'Slack' },
        { text: 'Analytics and dashboards' },
    ],
}, {
    when: 'Later',
    title: 'After v0.3',
    items: [
        { text: 'Gmail mailboxes' },
        { text: 'Deals and pipeline' },
        { text: 'A/B subject lines' },
        { text: 'Audit log' },
    ],
}]
</script>

<template>
    <RouteStop id="roadmap" label="04 / Roadmap" title="Where it's headed.">
        <ol class="line">
            <li v-for="station in stations" :key="station.when" class="station" :class="{ now: station.now, done: station.done }">
                <div class="dot" />
                <span class="when">{{ station.when }}</span>
                <h4>{{ station.title }}</h4>
                <ul>
                    <li v-for="item in station.items" :key="item.text" :class="{ checked: item.done }">
                        <Check v-if="item.done" :size="14" :stroke-width="2.5" aria-label="Done" />
                        {{ item.text }}
                    </li>
                </ul>
            </li>
        </ol>
    </RouteStop>
</template>

<style scoped>
.line {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    position: relative;
    list-style: none;
    margin: 0;
    padding: 0;
}

.line::before,
.line::after {
    content: '';
    position: absolute;
    top: 9px;
    left: 9px;
    height: 3px;
}

.line::before {
    right: 0;
    background: var(--border);
}

.line::after {
    width: 50%;
    background: var(--rail);
}

.station {
    position: relative;
    padding-right: 24px;
}

.dot {
    position: relative;
    z-index: 1;
    width: 21px;
    height: 21px;
    border-radius: 50%;
    background: var(--surface);
    border: 3px solid var(--border);
    margin-bottom: 20px;
}

.now .dot {
    border: 5px solid var(--signal);
}

.station.done .dot {
    background: var(--rail);
    border-color: var(--rail);
}

.when {
    font-family: var(--mono);
    font-size: 12px;
    color: var(--muted);
    display: block;
    margin-bottom: 4px;
}

.now .when {
    color: var(--signal);
}

h4 {
    margin: 0;
    font-size: 17px;
    font-weight: 600;
    color: var(--ink);
}

ul {
    margin: 12px 0 0;
    padding: 0;
    list-style: none;
    font-size: 14px;
    color: var(--muted);
    display: grid;
    gap: 6px;
}

li.checked {
    color: var(--accent);
    font-weight: 500;
}

li.checked svg {
    display: inline;
    vertical-align: -2px;
    margin-right: 2px;
}

@media (max-width: 860px) {
    .line {
        grid-template-columns: 1fr;
        gap: 32px;
    }

    .line::before,
    .line::after {
        display: none;
    }
}
</style>
