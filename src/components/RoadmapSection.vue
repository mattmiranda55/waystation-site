<script setup lang="ts">
import RouteStop from './RouteStop.vue'

const stations = [{
    when: 'v0.1 · In progress',
    title: 'Contacts and campaigns',
    now: true,
    items: ['Contacts, companies and importers', 'Lists and segments', 'Campaigns through Amazon SES', 'Suppression list and webhooks'],
}, {
    when: 'v0.2',
    title: 'Sequences',
    items: ['Microsoft 365 mailboxes', 'Sequence builder with reply detection', 'Tasks for each rep'],
}, {
    when: 'v0.3',
    title: 'Leads, integrations and reporting',
    items: ['Lead inbox and routing', 'Embedded forms', 'Slack, API and MCP server', 'Dashboards'],
}, {
    when: 'Later',
    title: 'After v0.3',
    items: ['Gmail mailboxes', 'Deals and pipeline', 'A/B subject lines', 'Audit log'],
}]
</script>

<template>
    <RouteStop id="roadmap" label="04 / Roadmap" title="Where it's headed.">
        <ol class="line">
            <li v-for="station in stations" :key="station.when" class="station" :class="{ now: station.now }">
                <div class="dot" />
                <span class="when">{{ station.when }}</span>
                <h4>{{ station.title }}</h4>
                <ul>
                    <li v-for="item in station.items" :key="item">{{ item }}</li>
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
    width: 12.5%;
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
