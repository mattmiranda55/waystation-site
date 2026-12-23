<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import { docs } from '../site'
import RouteStop from './RouteStop.vue'

type Station = {
    when: string
    title: string
    now?: boolean
    done?: boolean
    items: { text: string, done?: boolean }[]
}

const stations: Station[] = [{
    when: 'Beta 1 · December 2026',
    title: 'Contacts, broadcasts, sequences and leads',
    done: true,
    items: [
        { text: 'Contacts, companies and importers', done: true },
        { text: 'Lists, segments and broadcasts', done: true },
        { text: 'Suppression list and webhooks', done: true },
        { text: 'Microsoft 365 sequences and tasks', done: true },
        { text: 'Lead inbox, routing and signup forms', done: true },
        { text: 'Slack, REST API and MCP server', done: true },
    ],
}, {
    when: 'Beta 2 · December 2026',
    title: 'Drip campaigns, sales templates and reporting',
    done: true,
    items: [
        { text: 'Drip campaigns with conditional emails', done: true },
        { text: 'Canvas editors for drip campaigns and sequences', done: true },
        { text: 'Sales template bank and fillable steps', done: true },
        { text: 'Analytics and dashboards', done: true },
        { text: 'Custom branding', done: true },
        { text: 'Embedded CRM views', done: true },
        { text: 'MCP sign-in with OAuth', done: true },
        { text: 'Segments on opens and clicks', done: true },
        { text: 'Bounce detection for sequence emails', done: true },
        { text: 'Lists, broadcasts and reports over the API and MCP', done: true },
        { text: 'Notifications and search', done: true },
    ],
}, {
    when: 'Next · Before stable',
    title: 'Release checks',
    now: true,
    items: [
        { text: 'Fresh installs on PostgreSQL, MySQL and SQLite' },
        { text: 'Large imports, exports and audiences' },
        { text: 'Recovery after interrupted sends and restarts' },
        { text: 'Backup and restore' },
    ],
}, {
    when: 'Later',
    title: 'After the first stable release',
    items: [
        { text: 'Drip campaigns started by segments, forms, tags or owner changes' },
        { text: 'Gmail mailboxes' },
        { text: 'Deals and pipeline' },
        { text: 'A/B subject lines' },
        { text: 'Audit log' },
    ],
}]
</script>

<template>
    <RouteStop id="roadmap" label="04 / Roadmap" title="Where it's headed.">
        <template #intro>
            Most of what’s planned for the first stable release is in Beta 2. Checkmarks show what’s released. See the <a :href="docs('roadmap.md')">beta roadmap</a> for the planned release order.
        </template>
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
