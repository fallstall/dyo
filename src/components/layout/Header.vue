<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
    <header class="header-cnt wrap">
        <RouterLink to="/" aria-label="Дом у Озера — главная">
            <img class="logo" src="@/assets/images/logo.png" alt="">
        </RouterLink>
        <nav aria-label="Главное меню">
            <RouterLink to="/">Главная</RouterLink>
            <RouterLink to="/houses" :class="{ active: $route.params.id }">Домики</RouterLink>
            <RouterLink to="/gallery">Галерея</RouterLink>
            <RouterLink to="/contacts">Контакты</RouterLink>
        </nav>
        <BaseButton class="btn--primary" commandfor="booking" command="show-modal">
            <img src="@/assets/icons/calendar-light.svg" alt="">
            Забронировать
        </BaseButton>
    </header>
</template>

<style scoped lang="scss">
.header-cnt {
    min-height: clamp(88px, 7vw, 134px);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;

    .logo { width: clamp(102px, 7.7vw, 148px); }
    nav {
        margin-left: 6%;
        display: flex;
        align-items: center;
        gap: clamp(18px, 4.35vw, 84px);
        font: 600 var(--text)/1.3 var(--font-inter);
    }
    nav a {
        position: relative;
        padding-block: 6px;
        &::after {
            content: '';
            position: absolute;
            inset: auto 0 4px;
            height: 2px;
            background: currentColor;
            transform: scaleX(0);
            transform-origin: left;
            transition: transform var(--speed);
        }
        &:is(:hover, .router-link-active, .active)::after { transform: scaleX(1); }
    }
}
@media (max-width: 1040px) {
    .header-cnt nav { margin-left: 0; gap: 2.5vw; }
}
@media (max-width: 790px) {
    .header-cnt {
        display: grid;
        grid-template-columns: 1fr auto;
        padding-top: 12px;
        gap: 10px;
        .logo { width: clamp(86px, 20vw, 110px); }
        nav {
            grid-area: 2 / 1 / 3 / -1;
            justify-content: space-between;
            font-size: clamp(13px, 3.5vw, 16px);
            gap: 4px;
            a { padding-block: 10px; }
        }
        .btn { padding-inline: 14px; gap: 8px; font-size: 15px; }
    }
}
</style>
