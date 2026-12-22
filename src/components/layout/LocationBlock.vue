<script setup lang="ts">
const mapUrl = 'https://yandex.ru/maps/?text=Нижегородская+область,+округ+Бор,+Ваганьково,+109уч2'
</script>

<template>
    <section class="location">
        <h2 class="block-title">Расположение</h2>
        <div class="location-grid">
            <div class="address">
                <p>
                    <img src="@/assets/icons/location.svg" alt="">
                    Нижегородская обл., муниципальный округ Бор, д. Ваганьково, 109уч2
                </p>
                <a class="btn btn--sand" :href="mapUrl" target="_blank" rel="noopener noreferrer">
                    Показать на карте <img src="@/assets/icons/arrow-right.svg" alt="">
                </a>
            </div>
            <a class="map" :href="mapUrl" target="_blank" rel="noopener noreferrer" aria-label="Открыть Ваганьково в Яндекс Картах">
                <img src="@/assets/images/location-map.png" alt="Ваганьково на карте Нижегородской области" loading="lazy">
            </a>
        </div>
    </section>
</template>

<style scoped lang="scss">
.location-grid { display: grid; grid-template-columns: 44% 54%; gap: 2%; margin-top: clamp(24px, 2.6vw, 50px); }
.address { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; gap: 24px; }
p {
    display: flex;
    align-items: flex-start;
    gap: clamp(12px, 1vw, 20px);
    font-size: clamp(20px, 1.9vw, 36px);
    line-height: 1.18;
    img { width: clamp(32px, 4.06vw, 78px); }
}
.map {
    overflow: hidden;
    border-radius: var(--radius-panel);
    img { width: 100%; height: 100%; aspect-ratio: 3.74; object-fit: cover; object-position: center 63%; }
}
@media (max-width: 760px) {
    .location-grid { grid-template-columns: 1fr; gap: 24px; }
    .map img { aspect-ratio: 2.04; }
}
</style>
