<script setup lang="ts">
defineProps<{
    title: string
}>()

</script>
<template>
    <div class="section-title">
        <h2 class="section-title__heading">{{ title }}</h2>

        <span class="section-title__line"></span>
    </div>
</template>

<style scoped lang="scss">
.section-title {
    display: flex;
    align-items: center;
    gap: 40px;
    width: 100%;

    &__heading {
        font-size: 24px;
        font-weight: 700;
        white-space: nowrap;
    }

    &__line {
        width: 110px;
        height: 2px;
        background-color: #4B361E;
        flex-shrink: 0;
    }

}

@media (max-width: 768px) {
    .section-title {
        flex-wrap: wrap;
        gap: 15px;

        &__heading {
        font-size: 32px;
        }

        &__line {
        width: 50px;
        }

    }
}
</style>