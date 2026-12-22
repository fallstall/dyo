<script setup lang="ts">
import type { House } from '@/data/houses'
import SiteIcon from '@/components/ui/SiteIcon.vue'

defineProps<{ house: House }>()

const comfort = [
    ['kitchen', 'Оборудованная кухня'], ['microwave', 'Микроволновка'], ['bathroom', 'Раздельный санузел'],
    ['wifi', 'Wi-Fi'], ['heating', 'Отопление'], ['tv', 'Smart-ТВ'],
    ['bed-linen', 'Чистое постельное бельё'], ['towels', 'Чистые полотенца'], ['air-conditioning', 'Кондиционер'],
    ['heating', 'Водонагреватель'], ['hair-dryer', 'Фен и утюг'], ['garden-furniture', 'Садовая мебель'],
] as const

const leisure = [
    ['campfire', 'Костровое место'], ['fishing', 'Рыбалка'], ['gamepad', 'Игровая приставка'],
    ['badminton', 'Бадминтон'], ['table-tennis', 'Настольный теннис'],
] as const
</script>

<template>
    <section class="about">
        <div>
            <h2 class="block-title">О нас</h2>
            <p>Уютный и современный дом для семейного отдыха с продуманным оснащением и всем необходимым для комфортного проживания на природе.</p>
        </div>
        <div class="features panel">
            <ul>
                <li><SiteIcon name="house" />Количество комнат: {{ house.rooms }}</li>
                <li><SiteIcon name="bed" />Количество спальных мест: {{ house.beds }}</li>
            </ul>
            <ul>
                <li><SiteIcon name="stairs" />Этажей: {{ house.floors }}</li>
                <li><SiteIcon name="toilet" />Санузел: 1 раздельный внутри</li>
                <li><SiteIcon name="terrace" />Терраса / веранда: есть</li>
            </ul>
        </div>
    </section>
    <section>
        <h2 class="block-title">Оснащение и комфорт</h2>
        <ul class="comfort panel">
            <li v-for="[icon, label] in comfort" :key="label"><SiteIcon :name="icon" />{{ label }}</li>
        </ul>
    </section>
    <section class="leisure-section">
        <h2 class="block-title">Отдых и развлечения</h2>
        <ul class="leisure panel">
            <li v-for="[icon, label] in leisure" :key="label"><SiteIcon :name="icon" />{{ label }}</li>
        </ul>
    </section>
</template>

<style scoped lang="scss">
.about {
    display: grid;
    grid-template-columns: 36% 60%;
    gap: 4%;
    margin-bottom: clamp(44px, 4.8vw, 92px);
    p { margin-top: 1.25em; line-height: 1.2; }
}
.leisure-section { margin-top: var(--section-gap); }
.panel {
    padding: clamp(20px, 1.65vw, 32px) clamp(20px, 2.05vw, 40px);
    display: grid;
    align-items: center;
    font-weight: 500;
    line-height: 1.1;
}
li {
    display: flex;
    align-items: center;
    gap: clamp(10px, 1.05vw, 20px);
    img { width: clamp(29px, 2.75vw, 53px); height: clamp(27px, 2.6vw, 50px); }
}
.features {
    grid-template-columns: 1fr 1.04fr;
    column-gap: 4%;
    ul { display: grid; align-content: space-between; height: 100%; gap: clamp(14px, 1vw, 20px); }
    ul + ul { border-left: var(--border); padding-left: 9%; }
    li:nth-child(2) { align-items: flex-start; }
    img { width: clamp(28px, 2.5vw, 48px); height: clamp(25px, 2.2vw, 42px); }
}
.comfort {
    grid-template-rows: repeat(3, auto);
    grid-template-columns: 1fr .9fr 1.35fr 1fr;
    grid-auto-flow: column;
    row-gap: clamp(16px, 1.17vw, 23px);
    li { position: relative; }
    li:nth-child(n + 4) {
        padding-left: clamp(20px, 4vw, 77px);
        &::before { content: ''; position: absolute; left: 0; height: 150%; border-left: var(--border); }
        &:nth-child(3n+1)::before { top: 0; }
        &:nth-child(3n)::before { bottom: 0; }
    }
}
.leisure {
    grid-auto-flow: column;
    justify-content: space-between;
    padding-block: clamp(20px, 1.85vw, 36px);
    li + li { border-left: var(--border); padding-left: clamp(14px, 2.4vw, 46px); }
}
@media (max-width: 1150px) {
    .about { grid-template-columns: 1fr; gap: 22px; }
    .comfort, .leisure {
        grid-auto-flow: row;
        grid-template-rows: none;
        grid-template-columns: repeat(3, 1fr);
        gap: 22px;
        li:nth-child(n) { padding: 0; border: 0; &::before { display: none; } }
    }
}
@media (max-width: 800px) {
    .comfort, .leisure { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
    .features { grid-template-columns: 1fr; gap: 16px; }
    .features ul + ul { border: 0; padding: 0; }
    .comfort, .leisure { gap: 18px 12px; font-size: 15px; }
}
@media (max-width: 450px) {
    .comfort, .leisure { grid-template-columns: 1fr; }
}
</style>
