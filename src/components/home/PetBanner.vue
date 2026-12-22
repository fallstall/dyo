<script setup lang="ts">
import petImage from '@/assets/images/pet-friendly.png'

</script>

<template>
    <section class="pet-banner">
        <img class="pet-banner__image" :src="petImage" alt="Отдых с питомцем">

        <div class="pet-banner__content">
            <div class="pet-banner__label">
                <span>Питомцы</span>
                <span class="pet-banner__line" aria-hidden="true"></span>
            </div>

            <h2>Отдых с питомцем</h2>
            <p>Собираетесь взять питомца? Сообщите об этом при бронировании, чтобы согласовать проживание.</p>
            <button type="button" commandfor="rules" command="show-modal">Правила проживания</button>
        </div>
    </section>
</template>

<style scoped lang="scss">
.pet-banner {
    display: grid;
    grid-template-columns: 39% 1fr;
    overflow: hidden;
    min-height: 490px;
    border-radius: 22px;
    background: var(--color-bg-dark);

    &__image {
        width: 100%;
        height: 100%;
        min-height: 0;
        object-fit: cover;
    }

    &__content {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: center;
        padding: 32px clamp(28px, 4vw, 75px);
    }

    &__label {
        display: flex;
        align-items: center;
        gap: 14px;
        font: 700 24px/1.2 var(--font-inter);
    }

    &__line { width: 74px; height: 1px; background: currentColor; }

    h2 {
        margin: 40px 0 18px;
        color: #30241b;
        font: 400 clamp(40px, 6.66vw, 128px)/.95 var(--font-great-vibes);
        letter-spacing: -.9px;
    }

    p {
        max-width: 632px;
        color: var(--color-brown-subtext);
        font: 600 24px/1.15 var(--font-inter);
    }

    button {
        min-height: 64px;
        margin-top: 42px;
        padding: 0 27px;
        border-radius: var(--radius-small);
        background: var(--color-gradient-gold);
        color: #554a40;
        font: 500 24px/1.2 var(--font-inter);

        &:hover { filter: brightness(.96); }
    }
}

@media (max-width: 900px) {
    .pet-banner {
        grid-template-columns: 1fr;
        &__image { height: 280px; }
        &__content { padding: clamp(18px, 5vw, 28px); }
        h2 { margin-top: 24px; }
        p { font-size: 18px; }
        button { margin-top: 24px; font-size: 18px; min-height: 48px; }
    }
}
</style>