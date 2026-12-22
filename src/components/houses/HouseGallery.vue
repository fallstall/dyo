<script setup lang="ts">
import kitchen from '@/assets/images/interior-kitchen.png'
import dining from '@/assets/images/interior-dining.png'
import living from '@/assets/images/interior-living-room.png'
import bedroom from '@/assets/images/interior-bedroom.png'
import loft from '@/assets/images/interior-loft.png'

const photos = [
    { src: dining, alt: 'Обеденная зона' },
    { src: kitchen, alt: 'Кухня' },
    { src: living, alt: 'Гостиная' },
    { src: bedroom, alt: 'Спальня' },
    { src: loft, alt: 'Второй этаж' },
]
</script>

<template>
    <section class="interiors" aria-label="Интерьер дома">
        <template v-for="(photo, index) in photos" :key="photo.src">
            <input :id="'photo-' + index" type="radio" name="interior" :aria-label="photo.alt" :checked="index === 0">
            <div class="controls">
                <label :for="'photo-' + (index + photos.length - 1) % photos.length">
                    <img src="@/assets/icons/gallery-prev.svg" alt="Предыдущее фото">
                </label>
                <label :for="'photo-' + (index + 1) % photos.length">
                    <img src="@/assets/icons/gallery-next.svg" alt="Следующее фото">
                </label>
            </div>
        </template>
        <div class="strip">
            <img v-for="photo in photos" :key="photo.src" :src="photo.src" :alt="photo.alt">
        </div>
    </section>
</template>

<style scoped lang="scss">
.interiors {
    --arrow: clamp(42px, 4.65vw, 89px);
    position: relative;
    margin: clamp(24px, 2.1vw, 40px) 4.3% clamp(52px, 6.8vw, 130px);
    input { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); }
    input:checked + .controls { display: flex; }
    input:focus-visible + .controls label { outline: 2px solid var(--olive); border-radius: 50%; }
}
.controls {
    display: none;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    inset-inline: calc(var(--arrow) * -.74);
    justify-content: space-between;
    z-index: 1;
    pointer-events: none;
    label {
        pointer-events: auto;
        width: var(--arrow);
        cursor: pointer;
        transition: transform var(--speed);
        &:hover { transform: scale(1.05); }
    }
}
.strip {
    --count: 4;
    --gap: clamp(10px, .84vw, 16px);
    overflow: hidden;
    display: flex;
    gap: var(--gap);
    img {
        width: calc((100% - (var(--count) - 1) * var(--gap)) / var(--count));
        flex: none;
        aspect-ratio: 1.48;
        object-fit: cover;
        border-radius: var(--radius-panel);
    }
}
@for $i from 1 through 5 {
    input:nth-of-type(#{$i}):checked ~ .strip img:nth-child(-n + #{$i - 1}) { order: 1; }
    input:nth-of-type(#{$i}):checked ~ .strip img:nth-child(#{$i}) { animation: fade .3s ease-out; }
}
@media (max-width: 1000px) {
    .strip { --count: 3; }
}
@media (max-width: 760px) {
    .strip { --count: 2; }
    .controls { inset-inline: -5%; }
}
@media (max-width: 490px) {
    .strip { --count: 1; }
}
</style>
