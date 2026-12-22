<script setup lang="ts">
defineProps<{
    title: string
    subtitle: string
}>()

</script>
<template>
    <div class="section-title">
        <h2 class="section-title__heading">{{ title }}</h2>

        <span class="section-title__line"></span>

        <p class="section-title__subtitle">{{ subtitle }}</p>
    </div>
</template>

<style scoped lang="scss">
.section-title {
    display: flex;
    align-items: center;
    gap: clamp(16px, 2vw, 40px);
    width: 100%;

    &__heading {
        font-size: var(--heading);
        font-weight: 700;
        text-wrap: balance;
    }

    &__line {
        width: clamp(36px, 4vw, 74px);
        height: 2px;
        background-color: #4B361E;
        flex-shrink: 0;
    }

    &__subtitle {
        font-size: var(--text);
        font-weight: 700;
    }
}

@media (max-width: 768px) {
    .section-title {
        flex-wrap: wrap;
        gap: 15px;

        &__heading {
        font-size: clamp(26px, 5vw, 32px);
        }

        &__line {
        width: 50px;
        }

        &__subtitle {
        width: 100%;
        font-size: 16px;
        }
    }
}
</style>