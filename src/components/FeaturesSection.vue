<script setup lang="ts">
import { Ban, FileDown, Funnel, MessageSquare, Network, Palette, SquareCode, SlidersHorizontal, Webhook } from 'lucide-vue-next'
import { screenshot } from '../site'
import BrowserFrame from './BrowserFrame.vue'
import CodeFrame from './CodeFrame.vue'
import RouteStop from './RouteStop.vue'

const apiExample = `
# Contacts at the SQL stage
curl "https://crm.yourcompany.com/api/v1/contacts?lifecycle_stage=sql" \\
  -H "Authorization: Bearer wst_..."

# Connect Claude Code to the MCP server
claude mcp add --transport http waystation \\
  https://crm.yourcompany.com/api/v1/mcp \\
  --header "Authorization: Bearer wst_..."
`

type Feature = {
    released?: boolean
    title: string
    body: string
    points: string[]
    shot?: string
    alt?: string
    code?: string
}

const features: Feature[] = [{
    released: true,
    title: 'Contacts and companies',
    body: 'Assign an owner, track lifecycle changes and see email activity alongside notes on the contact timeline.',
    points: [
        'Custom fields, tags and owners',
        'Contacts join their company by email domain',
        'Lifecycle stage history for funnel reporting',
        'Importers for HubSpot, Sendy and CSV',
    ],
    shot: 'contact',
    alt: 'Contact page',
}, {
    released: true,
    title: 'Broadcasts',
    body: 'Send one email to a list or segment through Amazon SES, now or on a schedule.',
    points: [
        'Open and click reports, with machine opens flagged',
        'Bounces and complaints suppressed automatically',
        'One-click unsubscribe for Gmail and Yahoo',
        'Subscription types and a preference center',
    ],
    shot: 'campaign-report',
    alt: 'Broadcast report',
}, {
    title: 'Drip campaigns',
    body: 'An email series through Amazon SES that each contact moves through on their own schedule, starting when they join a list.',
    points: [
        'Start after joining, on a date field, or every year on that date',
        'Send a different email to contacts who match a condition',
        'Edit on a canvas or as a list, and lock it against changes',
        'Preview the path one contact will take',
        'Reports for each email and each variant',
    ],
    shot: 'drip-builder',
    alt: 'Drip campaign editor',
}, {
    released: true,
    title: 'Sales sequences',
    body: "Sequence emails go out from each rep's own Microsoft 365 mailbox, threaded as replies. A sequence belongs to the rep who built it.",
    points: [
        'Email, wait and task steps, with stop on reply',
        "Business-hours sending in the rep's timezone",
        'A daily send limit for each mailbox',
        'Replies and out-of-office mail on the contact timeline',
    ],
    shot: 'sequence-builder',
    alt: 'Sequence builder',
}, {
    title: 'Sales templates and fillable steps',
    body: 'Reps pick from a shared template bank. A sequence author marks which steps a rep can swap for one contact, and the rest stay fixed.',
    points: [
        'Versioned templates with stats for each version',
        "Recommendations from a contact's tags and fields",
        'Private copies a rep can edit and share to the bank',
        'Open and click tracking, switchable per sequence',
    ],
    shot: 'sequence-report',
    alt: 'Sequence report with results for each template',
}, {
    released: true,
    title: 'Inbound leads',
    body: 'Hosted forms, embedded forms and the API feed the same lead inbox. Route leads to an owner or team.',
    points: [
        'A separate key for each lead source',
        'Contacts deduped by email',
        'Round robin within a team, with a fallback owner',
        'Qualify, reject or reassign from the inbox',
    ],
    shot: 'leads',
    alt: 'Lead inbox',
}, {
    title: 'Analytics and dashboards',
    body: 'Email trends, audience growth, rep activity and the lifecycle funnel over 30 days, 90 days or 12 months.',
    points: [
        'Arrange any report as a widget on your own dashboard',
        'Share a dashboard with your team or everyone',
        'Rep activity rolled up by team',
        'Embed a dashboard or a single widget in another app',
    ],
    shot: 'dashboard',
    alt: 'Dashboard',
}, {
    released: true,
    title: 'REST API and MCP server',
    body: 'Read and write contacts, companies, notes and tasks from your own code or an AI agent, with the same permissions as the app.',
    points: [
        'An OpenAPI 3.1 spec generated from the code',
        'Personal access tokens with scopes',
        'An MCP tool for each API operation',
        'Markdown docs and llms.txt for agents',
    ],
    code: apiExample,
}]

const more = [{
    icon: Funnel,
    title: 'Lists and segments',
    body: 'Static lists and dynamic segments on fields, tags and last activity, with membership history.',
}, {
    icon: Ban,
    title: 'Suppression list',
    body: 'Permanent until someone removes it, with a note. Searchable by address or domain.',
}, {
    icon: Webhook,
    title: 'Webhooks',
    body: 'Keep suppressions in sync with your other senders. Every delivery is stored and can be resent.',
}, {
    icon: FileDown,
    title: 'CSV export',
    body: 'Export contacts, leads, tasks and broadcast recipients with the columns you choose, for the current filters or selected rows.',
}, {
    icon: SlidersHorizontal,
    title: 'Subscription preferences',
    body: 'Contacts choose which email types they get. Marketing email needs an opt-in by default.',
}, {
    icon: MessageSquare,
    title: 'Slack',
    body: 'Post new leads and replies to a channel, look up contacts and claim a lead from the message.',
}, {
    icon: Network,
    title: 'Teams and org charts',
    body: 'Managers edit the contacts their team owns. Companies show who reports to whom.',
}, {
    icon: SquareCode,
    title: 'Embedded views',
    body: 'Show a contact, company or dashboard inside another app with a signed token.',
    added: true,
}, {
    icon: Palette,
    title: 'Your branding',
    body: 'Set a brand color and logo for the app, public pages and emails.',
    added: true,
}]
</script>

<template>
    <RouteStop id="features" label="02 / Features" title="Contacts, marketing email and sequences in one place.">
        <template #intro>
            Features marked “New since Beta 1” are in the source and go out with the next beta.
        </template>
        <div v-for="(feature, i) in features" :key="feature.title" class="feature" :class="{ flip: i % 2 }">
            <div class="copy">
                <span class="milestone" :class="{ released: feature.released }">{{ feature.released ? 'In Beta 1' : 'New since Beta 1' }}</span>
                <h3>{{ feature.title }}</h3>
                <p>{{ feature.body }}</p>
                <ul>
                    <li v-for="point in feature.points" :key="point">{{ point }}</li>
                </ul>
            </div>
            <CodeFrame v-if="feature.code" title="Terminal" :code="feature.code" />
            <BrowserFrame v-else-if="feature.shot" :src="screenshot(feature.shot)" :alt="feature.alt ?? ''" />
        </div>

        <div class="grid">
            <div v-for="item in more" :key="item.title" class="cell">
                <component :is="item.icon" :size="22" />
                <h4>{{ item.title }}</h4>
                <p>{{ item.body }}</p>
                <span v-if="item.added" class="milestone">New since Beta 1</span>
            </div>
        </div>
    </RouteStop>
</template>

<style scoped>
.feature {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 56px;
    align-items: center;
    padding: 40px 0;
}

.feature + .feature {
    border-top: 1px solid var(--border);
}

.feature.flip {
    grid-template-columns: 7fr 5fr;
}

.feature.flip .copy {
    order: 2;
}

h3 {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: var(--ink);
    margin: 6px 0 12px;
}

.copy p {
    color: var(--muted);
    margin: 0 0 16px;
}

ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 8px;
    font-size: 15px;
}

li {
    position: relative;
    padding-left: 22px;
}

li::before {
    content: '';
    position: absolute;
    left: 2px;
    top: 9px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
}

.milestone {
    display: inline-block;
    font-family: var(--mono);
    font-size: 11px;
    padding: 1px 8px;
    border-radius: 4px;
    background: var(--accent-soft);
    color: var(--accent-soft-text);
}

.milestone.released {
    background: var(--accent);
    color: var(--accent-text);
}

.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
    border-radius: 10px;
    overflow: hidden;
    margin-top: 40px;
}

.cell {
    background: var(--surface);
    padding: 24px;
}

.cell svg {
    color: var(--accent);
    margin-bottom: 14px;
}

h4 {
    margin: 0 0 6px;
    font-size: 16px;
    font-weight: 600;
    color: var(--ink);
}

.cell .milestone {
    margin-top: 12px;
}

.cell p {
    margin: 0;
    font-size: 14px;
    color: var(--muted);
}

@media (max-width: 860px) {
    .feature,
    .feature.flip {
        grid-template-columns: minmax(0, 1fr);
        gap: 24px;
    }

    .feature.flip .copy {
        order: 0;
    }

    .grid {
        grid-template-columns: 1fr;
    }
}
</style>
