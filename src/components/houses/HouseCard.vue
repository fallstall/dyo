<script setup lang="ts">
import guestsIcon from '@/assets/icons/guests-sand.svg'
import bedIcon from '@/assets/icons/bed-sand.svg'

defineProps<{
    title: string
    description: string
    image: string
    guests: number
    bedrooms: number
    link: string
}>()
function bedroomLabel(count: number) {
    const lastTwo = count % 100
    const last = count % 10
    if (lastTwo >= 11 && lastTwo <= 14) return 'спален'
    if (last === 1) return 'спальня'
    if (last >= 2 && last <= 4) return 'спальни'
    return 'спален'
}
</script>

<template>
    <article class="house-card">
        <img class="house-card__image" :src="image" :alt="title">

        <div class="house-card__content">
            <h3>{{ title }}</h3>
            <p class="house-card__description">{{ description }}</p>
            <span class="house-card__line" aria-hidden="true"></span>

            <div class="house-card__bottom">
                <div class="house-card__features">
                    <span><img :src="guestsIcon" alt="">До {{ guests }} гостей</span>
                    <span><img :src="bedIcon" alt="">{{ bedrooms }} {{ bedroomLabel(bedrooms) }}</span>
                </div>

                <RouterLink class="house-card__link" :to="link">
                    Подробнее <span aria-hidden="true">⟶</span>
                </RouterLink>
            </div>
        </div>
    </article>
</template>

<style scoped lang="scss">
.house-card {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    min-height: 440px;
    border-radius: 40px;
    color: #fff9f0;
    font-family: var(--font-inter);

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        background: linear-gradient(180deg, transparent 44%, rgba(35, 47, 38, .68) 68%, #1e281c 100%);
    }

    &__image {
        position: absolute;
        inset: 0;
        z-index: -2;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }

    &__content {
        position: absolute;
        bottom: 24px;
        left: 25px;
        right: 25px;
    }

    h3 {
        font: 400 48px/1.18 var(--font-playfair-display);
        letter-spacing: -.9px;
    }

    &__description, &__features {
        color: var(--color-btn-light);
        font-size: 16px;
        font-weight: 600;
    }

    &__line {
        display: block;
        width: 133px;
        height: 1px;
        margin: 12px 0;
        background: var(--color-btn-light);
    }

    &__bottom, &__features, &__features span, &__link {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    &__bottom { justify-content: space-between; flex-wrap: wrap; }
    &__features { flex-wrap: wrap; gap: 16px; }
    &__features img { width: 30px; height: 28px; object-fit: contain; }

    &__link {
        min-height: 42px;
        padding: 0 16px;
        border-radius: var(--radius-sm-mid);
        background: var(--color-btn-light);
        color: #30241b;
        font-size: 14px;
        font-weight: 600;
        justify-content: space-between;

        span { font-size: 26px; }
        &:hover { background: #e7c495; }
    }
}

@media (max-width: 600px) {
    .house-card {
        min-height: 360px;
        border-radius: 24px;
        h3 { font-size: 36px; }
        &__content { left: 18px; right: 18px; bottom: 18px; }
    }
}
</style>