<script setup lang="ts">
import RouteStop from './RouteStop.vue'

const rows = [
    ['Contacts', 'Priced by contact tier', 'No limit'],
    ['Users', 'Priced per seat', 'No limit'],
    ['Lists and segments', 'Capped by plan', 'No limit'],
    ['Email sends', 'Monthly cap tied to your tier', 'Your Amazon SES quota, at SES prices'],
    ['Sales email', 'Synced through the vendor', "Each rep's Microsoft 365 mailbox"],
    ['Your data', "On the vendor's servers", 'In your own database'],
    ['Source code', 'Closed', 'Open, under AGPL-3.0'],
]
</script>

<template>
    <RouteStop id="why" label="01 / Why Waystation" title="One contact list for sales and marketing.">
        <template #intro>
            When your CRM and email tool have separate lists, keeping them in sync takes work. Waystation uses the same
            contact records for both. You pay for hosting and email delivery. Waystation charges no per-contact fee.
        </template>
        <div class="scroll">
            <table>
                <thead>
                    <tr>
                        <th><span class="sr-only">Topic</span></th>
                        <th>Example tiered plan</th>
                        <th>Waystation</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="[topic, hosted, ours] in rows" :key="topic">
                        <td>{{ topic }}</td>
                        <td>{{ hosted }}</td>
                        <td>{{ ours }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
    </RouteStop>
</template>

<style scoped>
.scroll {
    overflow-x: auto;
    border: 1px solid var(--border);
    border-radius: 10px;
}

table {
    width: 100%;
    min-width: 560px;
    border-collapse: collapse;
    background: var(--surface);
    font-size: 15px;
}

th,
td {
    text-align: left;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    vertical-align: top;
}

tr:last-child td {
    border-bottom: 0;
}

thead th {
    font-family: var(--mono);
    font-size: 12px;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    background: var(--surface-2);
}

thead th:nth-child(3) {
    background: var(--accent);
    color: var(--accent-text);
}

td:first-child {
    font-weight: 500;
    width: 22%;
}

td:nth-child(2) {
    color: var(--muted);
    width: 36%;
}

td:nth-child(3) {
    background: var(--accent-soft);
    color: var(--accent-soft-text);
    font-weight: 500;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
}
</style>
