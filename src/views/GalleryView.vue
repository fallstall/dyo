<script setup lang="ts">
import BaseButton from '@/components/ui/BaseButton.vue'
const images = import.meta.glob<string>('/src/assets/images/*.png', { eager: true, import: 'default' })
const photos = [
    ['winter-pier', 'Зимний причал'], ['winter-cabins', 'Домики зимой'], ['lake-fog-portrait', 'Утро у воды'],
    ['house-wood', 'Деревянный дом'], ['house-stone', 'Каменный дом'], ['house-a-frame', 'Дом A-Frame'],
    ['interior-living-room', 'Гостиная'], ['interior-loft', 'Второй этаж'], ['interior-kitchen', 'Кухня'],
    ['interior-dining', 'Обеденная зона'], ['interior-bedroom', 'Спальня'], ['sauna-interior', 'Баня'],
    ['lake-shore', 'Берег озера'], ['hot-tub', 'Сибирский чан'], ['paddleboards', 'Сапборды'],
    ['rowboat', 'Лодка на берегу'], ['atv', 'Квадроцикл'], ['lake-fog', 'Причал в тумане'],
]
</script>

<template>
    <div class="wrap page">
        <nav class="breadcrumbs" aria-label="Хлебные крошки"><RouterLink to="/">Главная</RouterLink> &gt; Галерея</nav>
        <h1 class="page-title">Галерея</h1>
        <p class="page-lead">Наша атмосфера в деталях</p>
        <div class="page-line"></div>
        <div class="photos">
            <a v-for="[name, alt] in photos" :key="name" :href="images['/src/assets/images/' + name + '.png']"
               target="_blank" rel="noopener noreferrer">
                <img :src="images['/src/assets/images/' + name + '.png']" :alt="alt" loading="lazy">
            </a>
        </div>
        <BaseButton class="btn--primary" commandfor="booking" command="show-modal">
            <img src="@/assets/icons/calendar-light.svg" alt="">Забронировать
        </BaseButton>
    </div>
</template>

<style scoped lang="scss">
.photos {
    display: grid;
    gap: clamp(12px, 1vw, 20px);
    grid-template-columns: repeat(3, 1fr);
    a { border-radius: var(--radius-panel); overflow: hidden; }
    img { width: 100%; aspect-ratio: 1.3; object-fit: cover; transition: transform .4s ease; }
    a:hover img { transform: scale(1.05); }
    a:first-child img { object-position: center 74%; }
}
.btn { display: flex; margin: var(--section-gap) auto 0; }
@media (max-width: 950px) { .photos { grid-template-columns: 1fr 1fr; } }
@media (max-width: 480px) { .photos { grid-template-columns: 1fr; } }
</style>
