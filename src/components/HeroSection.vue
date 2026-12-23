<script setup lang="ts">
import { docs, repo, screenshot } from '../site'
import BrowserFrame from './BrowserFrame.vue'
import InstallBar from './InstallBar.vue'
</script>

<template>
    <div class="hero">
        <div class="wrap">
            <span class="status"><i />Beta 1 is out. Drip campaigns and dashboards are in the source.</span>
            <h1>A CRM <em>without contact caps</em>.</h1>
            <p class="lede">
                Keep sales and marketing on the same contact list in your own database. Send broadcasts and drip campaigns
                through Amazon SES, and sales sequences through Microsoft 365. Waystation is open source and free to self-host.
            </p>
            <div class="ctas">
                <a class="btn btn-primary" :href="repo">View on GitHub</a>
                <a class="btn btn-outline" :href="docs('development.md')">Run from source</a>
            </div>
            <InstallBar />
            <div class="shot">
                <BrowserFrame :src="screenshot('contacts')" alt="Contacts list in Waystation" url="crm.yourcompany.com/contacts" eager />
            </div>
        </div>
    </div>
</template>

<style scoped>
.hero {
    padding: 88px 0 0;
    text-align: center;
}

.status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 4px 12px 4px 8px;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: var(--surface);
    font-family: var(--mono);
    font-size: 12px;
    color: var(--muted);
}

.status i {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    border: 2.5px solid var(--signal);
    background: var(--surface);
}

h1 {
    font-family: var(--serif);
    font-weight: 400;
    font-size: clamp(44px, 7vw, 84px);
    line-height: 1.02;
    letter-spacing: -0.01em;
    color: var(--ink);
    margin: 28px auto 20px;
    max-width: 900px;
}

h1 em {
    color: var(--accent);
}

.lede {
    font-size: 19px;
    color: var(--muted);
    max-width: 640px;
    margin: 0 auto 32px;
}

.ctas {
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
}

.shot {
    position: relative;
    margin-top: 64px;
}

.shot::before {
    content: '';
    position: absolute;
    inset: 35% -100vw 0;
    background: var(--band);
    z-index: -1;
}
</style>
