<script setup lang="ts">
import FeaturesSection from './components/FeaturesSection.vue'
import HeroSection from './components/HeroSection.vue'
import RoadmapSection from './components/RoadmapSection.vue'
import ScreenshotsSection from './components/ScreenshotsSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import SiteHeader from './components/SiteHeader.vue'
import SpecsSection from './components/SpecsSection.vue'
import WhySection from './components/WhySection.vue'
</script>

<template>
    <SiteHeader />
    <main>
        <HeroSection />
        <div class="wrap">
            <div class="route">
                <WhySection />
                <FeaturesSection />
                <ScreenshotsSection />
                <RoadmapSection />
                <SpecsSection />
            </div>
        </div>
        <SiteFooter />
    </main>
</template>

<style scoped>
.route {
    position: relative;
    padding-top: 32px;
}

.route::before {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    left: 31px;
    width: 3px;
    background: var(--rail);
    border-radius: 2px;
}

@media (max-width: 860px) {
    .route::before {
        left: 15px;
    }
}
</style>
