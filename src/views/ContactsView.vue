<script setup lang="ts">
import LocationBlock from '@/components/layout/LocationBlock.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
</script>

<template>
    <div class="page wrap">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><RouterLink to="/">Главная</RouterLink> &gt; Контакты</nav>
        <h1 class="page-title">Контакты</h1>
        <p class="page-lead">Мы находимся в 45 минутах от Нижнего Новгорода</p>
        <div class="page-line"></div>
        <LocationBlock />
        <section class="contacts panel">
            <div>
                <h2 class="block-title">Связаться с нами</h2>
                <p>Если понадобится помощь с дорогой, напишите нам — мы подскажем.</p>
                <div class="socials">
                    <a href="https://vk.me/domyozeraa" target="_blank" rel="noopener noreferrer">ВКонтакте ↗</a>
                    <a href="https://www.instagram.com/dom_y_ozera_nn/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
                </div>
            </div>
            <BaseButton class="btn--primary" commandfor="booking" command="show-modal">
                <img src="@/assets/icons/calendar-light.svg" alt="">Оставить заявку
            </BaseButton>
        </section>
    </div>
</template>

<style scoped lang="scss">
.contacts {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 28px;
    margin-top: var(--section-gap);
    padding: clamp(22px, 4vw, 76px);
    p { margin-block: 1em; }
    .btn { flex: none; }
}
.socials {
    display: flex;
    gap: 1.5em;
    flex-wrap: wrap;
    color: var(--olive);
    font-weight: 600;
    a:hover { text-decoration: underline; }
}
@media (max-width: 780px) {
    .contacts { flex-direction: column; align-items: flex-start; }
}
</style>
