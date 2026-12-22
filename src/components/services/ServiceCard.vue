<script setup lang="ts">
defineProps<{
    title: string
    description: string
    image: string
    icon: string
}>()
</script>

<template>
    <article class="service-card">
        <img class="service-card__image" :src="image" alt="">

        <div class="service-card__content">
            <span class="service-card__badge">
                <img :src="icon" alt="">
            </span>
            <h3>{{ title }}</h3>
            <p>{{ description }}</p>
        </div>
    </article>
</template>

<style scoped lang="scss">
.service-card {
    position: relative;
    isolation: isolate;
    overflow: hidden;
    min-height: 426px;
    border-radius: 40px;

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
        bottom: 26px;
        left: clamp(16px, 1.35vw, 26px);
        right: clamp(16px, 1.35vw, 26px);
    }

    &__badge {
        display: grid;
        place-items: center;
        width: 58px;
        height: 58px;
        margin-bottom: 10px;
        border: 1px solid var(--color-btn-light);
        border-radius: 50%;
        background: rgba(217, 172, 112, .35);

        img { width: 38px; height: 38px; object-fit: contain; }
    }

    h3 {
        color: #fff9f0;
        font: 400 clamp(29px, 2.45vw, 48px)/1.18 var(--font-playfair-display);
        letter-spacing: -.9px;
    }

    p {
        margin-top: 8px;
        color: var(--color-btn-light);
        font: 600 16px/1.4 var(--font-inter);
    }
}

@media (max-width: 600px) {
    .service-card {
        min-height: 320px;
        border-radius: 24px;
        h3 { font-size: 36px; }
    }
}
</style>