<script setup lang="ts">
import { houses } from '@/data/houses'
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
    <div class="page wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
            <RouterLink to="/">Главная</RouterLink> &gt; Дома
        </nav>
        <h1 class="page-title">Наши домики</h1>
        <p class="page-lead">Посмотрите, чем отличаются три дома, и выберите, где провести выходные.</p>
        <div class="page-line"></div>
        <div class="catalog">
            <article v-for="house in houses" :key="house.id">
                <div class="catalog-info">
                    <p class="number">Дом № {{ house.id }}</p>
                    <h2><RouterLink :to="'/houses/' + house.id">{{ house.title }}</RouterLink></h2>
                    <p>{{ house.description }}</p>
                    <p class="times">Заезд {{ house.arrival }} <span>/</span> Выезд {{ house.departure }}</p>
                    <BaseButton class="btn--primary" :data-house="house.id" commandfor="booking" command="show-modal">
                        <img src="@/assets/icons/calendar-light.svg" alt="">
                        Забронировать
                    </BaseButton>
                    <RouterLink class="btn btn--primary" :to="'/houses/' + house.id">
                        <img src="@/assets/icons/search.svg" alt="">
                        Посмотреть услуги
                    </RouterLink>
                </div>
                <RouterLink class="catalog-photo" :to="'/houses/' + house.id" :aria-label="house.title">
                    <img :src="house.image" :alt="house.title" :loading="house.id === 1 ? 'eager' : 'lazy'">
                </RouterLink>
            </article>
        </div>
    </div>
</template>

<style scoped lang="scss">
.catalog {
    display: grid;
    gap: clamp(24px, 2.15vw, 42px);
    article {
        display: grid;
        grid-template-columns: 49% 51%;
        min-height: clamp(475px, 34.15vw, 656px);
        border-radius: clamp(14px, 1.05vw, 22px);
        background: var(--color-bg-dark);
    }
    article:nth-child(-n + 2) .catalog-photo { transform: scaleX(-1); }
    article:nth-child(even) {
        grid-template-columns: 50% 50%;
        .catalog-photo { order: -1; }
        .catalog-info { padding-left: clamp(36px, 5.5vw, 106px); }
    }
}
.catalog-info {
    display: flex;
    align-items: flex-start;
    flex-direction: column;
    justify-content: center;
    padding: clamp(28px, 2vw, 40px) clamp(30px, 3.1vw, 60px);
    p { max-width: 31em; font-size: clamp(15px, 1.04vw, 20px); line-height: 1.17; color: var(--color-brown-subtext); }
    .number { font: 400 clamp(22px, 1.45vw, 28px)/1.25 var(--font-great-vibes); color: #947556; }
    h2 {
        font-size: clamp(32px, 2.75vw, 53px);
        font-weight: 600;
        margin: .4em 0 .12em;
        letter-spacing: -.025em;
        a:hover { color: var(--olive); }
    }
    .times {
        color: #876847;
        font-size: clamp(14px, .9vw, 17px);
        font-weight: 500;
        margin-block: clamp(16px, 1.7vw, 32px);
        span { margin-inline: .5em; }
    }
    .btn + .btn { margin-top: clamp(12px, 1.2vw, 24px); }
}
.catalog-photo {
    position: relative;
    border-radius: inherit;
    overflow: hidden;
    img { position: absolute; width: 100%; height: 100%; object-fit: cover; object-position: center 54%; }
}
@media (max-width: 780px) {
    .catalog article, .catalog article:nth-child(even) {
        grid-template-columns: minmax(0, 1fr);
        .catalog-info { padding: clamp(18px, 5vw, 32px); }
    }
    .catalog-photo { order: -1; aspect-ratio: 1.5; }
    .catalog-info p { line-height: 1.4; max-width: none; }
}
@media (max-width: 460px) {
    .catalog-info .btn { width: 100%; padding-inline: 8px; }
}
</style>
