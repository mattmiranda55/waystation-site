<script setup lang="ts">
import RouteStop from './RouteStop.vue'

const columns = [
    [
        ['Ships as', 'A single binary that serves the app, the tracking endpoint and the queue workers'],
        ['Databases', 'PostgreSQL, MySQL or SQLite'],
        ['Campaign email', 'Amazon SES, with SNS for bounces and complaints'],
        ['Sales email', 'Microsoft 365 through Microsoft Graph'],
        ['Sign-in', 'Microsoft, or email and password'],
    ],
    [
        ['API', 'REST under /api/v1, with an OpenAPI 3.1 spec and scoped personal access tokens'],
        ['MCP', 'Streamable HTTP at /api/v1/mcp, using the same tokens'],
        ['Encryption', 'AES-256-GCM for stored data. TLS prefers ML-KEM (X25519MLKEM768), with X25519 as the fallback.'],
        ['Roles', 'Admin, manager, marketing and member. Managers edit records owned by their team.'],
        ['Built with', 'Laravel for Go, Vue 3, Nuxt UI and Tailwind'],
        ['License', 'GNU AGPL-3.0'],
    ],
]
</script>

<template>
    <RouteStop id="specs" label="05 / Under the hood" title="One binary and a database.">
        <div class="spec">
            <dl v-for="(column, i) in columns" :key="i">
                <div v-for="[term, value] in column" :key="term">
                    <dt>{{ term }}</dt>
                    <dd>{{ value }}</dd>
                </div>
            </dl>
        </div>
    </RouteStop>
</template>

<style scoped>
.spec {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0 48px;
}

dl {
    margin: 0;
}

dl div {
    display: grid;
    grid-template-columns: 160px 1fr;
    gap: 16px;
    padding: 14px 0;
    border-bottom: 1px solid var(--border);
}

dt {
    font-family: var(--mono);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--muted);
    padding-top: 3px;
}

dd {
    margin: 0;
    font-size: 15px;
}

@media (max-width: 860px) {
    .spec {
        grid-template-columns: 1fr;
    }

    dl div {
        grid-template-columns: 1fr;
        gap: 4px;
    }
}
</style>
