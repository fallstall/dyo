<script setup lang="ts">
import { useRoute } from 'vue-router'
import { houses } from '@/data/houses'
import { activities, services } from '@/data/services'
import BaseButton from '@/components/ui/BaseButton.vue'
import HouseGallery from '@/components/houses/HouseGallery.vue'
import HouseFeatures from '@/components/houses/HouseFeatures.vue'
import LocationBlock from '@/components/layout/LocationBlock.vue'

const route = useRoute()
const house = houses.find(item => item.id === Number(route.params.id)) ?? houses[0]
</script>

<template>
    <div class="detail">
        <section class="house-head">
            <img class="house-cover" :src="house.hero" :alt="house.title + ' на берегу озера'">
            <div class="wide">
                <nav class="breadcrumbs" aria-label="Хлебные крошки">
                    <RouterLink to="/">Главная</RouterLink> &gt;
                    <RouterLink to="/houses">Дома</RouterLink> &gt; {{ house.name }}
                </nav>
                <h1 class="page-title">{{ house.title }} <span>у&nbsp;озера</span></h1>
                <p class="house-intro">{{ house.intro }}</p>
                <ul class="facts">
                    <li><img src="@/assets/icons/guests.svg" alt="">До {{ house.guests }} гостей</li>
                    <li><img src="@/assets/icons/floor-area.svg" alt="">50 м²</li>
                    <li><img src="@/assets/icons/plot-area.svg" alt="">15 соток</li>
                </ul>
                <div class="actions">
                    <BaseButton class="btn--primary" :data-house="house.id" commandfor="booking" command="show-modal">
                        <img src="@/assets/icons/calendar-light.svg" alt="">Забронировать
                    </BaseButton>
                    <BaseButton class="btn--sand" commandfor="rules" command="show-modal">
                        Правила проживания <img src="@/assets/icons/arrow-right.svg" alt="">
                    </BaseButton>
                </div>
            </div>
        </section>

        <div class="wide description">
            <HouseGallery />
            <HouseFeatures :house="house" />

            <section id="activities">
                <h2 class="block-title">Отдых и развлечения</h2>
                <div class="activities">
                    <button v-for="activity in activities" :key="activity.title" type="button" class="activity"
                            commandfor="booking" command="show-modal" :data-service="activity.id ?? 'boat'" :data-house="house.id">
                        <span class="activity-photo"><img :src="activity.image" alt="" loading="lazy"></span>
                        <span class="activity-caption">
                            <span>
                                {{ activity.title }}<br>
                                <template v-if="activity.id">
                                    От <strong>{{ services[activity.id].price }}₽</strong>
                                    <template v-if="activity.id === 'quad'"> / час</template>
                                </template>
                                <strong v-else>По запросу</strong>
                            </span>
                            <img src="@/assets/icons/arrow-right-green.svg" alt="">
                        </span>
                    </button>
                </div>
            </section>
            <LocationBlock />
        </div>
    </div>
</template>

<style scoped lang="scss">
.detail { color: var(--ink); padding-bottom: var(--section-gap); }
.house-head {
    position: relative;
    isolation: isolate;
    max-width: 1920px;
    margin: clamp(16px, 1.65vw, 32px) auto 0;
    padding: 4px 0 clamp(32px, 2.5vw, 48px);
    min-height: min(35.2vw, 676px);
    display: flex;
    align-items: flex-start;
    .page-title span { display: block; }
    .page-title { text-wrap: balance; letter-spacing: -.025em; font-size: clamp(48px, 5vw, 96px); }
}
.house-cover {
    position: absolute;
    inset: 0 0 0 auto;
    z-index: -1;
    width: 75%;
    height: 100%;
    object-fit: cover;
    transform: scaleX(-1);
    object-position: center;
    mask-image: linear-gradient(to left, transparent 4%, rgb(0 0 0 / 22%) 40%, #000 71%);
}
.house-intro {
    max-width: min(40vw, 754px);
    font: 400 clamp(26px, 1.88vw, 36px)/.86 var(--font-great-vibes);
    margin-block: clamp(24px, 1.7vw, 34px) clamp(24px, 2.2vw, 42px);
}
.facts, .actions {
    display: flex;
    flex-wrap: wrap;
    gap: clamp(8px, .6vw, 12px);
}
.facts li {
    display: flex;
    align-items: center;
    gap: .85em;
    border-radius: clamp(15px, 1.3vw, 24px);
    padding: .65em .92em;
    font-size: clamp(14px, 1.05vw, 20px);
    font-weight: 600;
    background: rgb(234 225 214 / 74%);
    border: var(--border);
    img { width: 1.5em; height: 1.5em; object-fit: contain; }
}
.actions { margin-top: clamp(25px, 2.1vw, 40px); gap: clamp(14px, 1.35vw, 26px); }
.description {
    > #activities, > .location { margin-top: var(--section-gap); }
    :deep(.block-title + ul), .activities { margin-top: clamp(25px, 2.9vw, 56px); }
}
.activities {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: clamp(12px, .77vw, 16px);
}
.activity {
    overflow: hidden;
    border-radius: clamp(18px, 1.55vw, 30px);
    text-align: left;
    background: var(--panel);
    border: var(--border);
    box-shadow: 0 8px 20px rgb(93 68 39 / 8%);
    transition: box-shadow var(--speed);
    > .activity-photo { display: block; overflow: hidden; }
    > .activity-photo img { width: 100%; aspect-ratio: 1.96; object-fit: cover; }
    &:hover { box-shadow: 0 12px 25px rgb(93 68 39 / 15%); }
}
.activity-caption {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: .48em .62em;
    font-weight: 500;
    gap: 6px;
    font-size: clamp(15px, 1.25vw, 24px);
    strong { color: var(--olive); font-size: 1.33em; font-weight: 600; }
    img { width: clamp(20px, 2.1vw, 40px); }
}
@media (max-width: 1250px) {
    .house-intro { max-width: 48vw; line-height: 1; }
    .house-cover { width: 82%; object-position: 35% center; }
    .activities { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (max-width: 960px) {
    .house-head .page-title { font-size: clamp(38px, 5vw, 48px); }
    .house-cover { width: 86%; object-position: 30% center; mask-image: linear-gradient(to left, transparent 15%, rgb(0 0 0 / 25%) 49%, #000 74%); }
    .actions .btn { padding-inline: 16px; }
}
@media (max-width: 780px) {
    .house-head {
        margin-top: 20px;
        min-height: 0;
        padding: 0;
        display: block;
        .wide { display: flex; flex-direction: column; }
        .page-title { margin-top: calc(clamp(165px, 50vw, 385px) + 32px); font-size: clamp(38px, 7.5vw, 56px); }
        .page-title span { display: inline; }
    }
    .house-cover {
        top: 34px;
        width: var(--wide);
        margin: auto;
        inset-inline: 0;
        bottom: auto;
        height: clamp(165px, 50vw, 385px);
        border-radius: var(--radius-panel);
        mask-image: none;
        object-position: center;
    }
    .house-intro { max-width: none; margin-block: 18px; font-size: clamp(25px, 4.5vw, 32px); }
    .facts li { padding: .6em; gap: .4em; }
    .activities { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 520px) {
    .actions .btn { width: 100%; }
    .activity-caption { font-size: 14px; strong { font-size: 17px; } img { width: 17px; } }
}
@media (max-width: 380px) {
    .activities { grid-template-columns: 1fr; }
}
</style>
