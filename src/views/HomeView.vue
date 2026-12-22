<script setup lang="ts">

import TitleBig from '@/components/ui/TitleBig.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

import HouseCard from '@/components/houses/HouseCard.vue'
import ServiceCard from '@/components/services/ServiceCard.vue'
import PetBanner from '@/components/home/PetBanner.vue'

import houseWood from '@/assets/images/house-wood.png'
import houseStone from '@/assets/images/house-stone.png'
import houseFrame from '@/assets/images/house-a-frame.png'

import sauna from '@/assets/images/sauna.png'
import hotTub from '@/assets/images/hot-tub.png'
import fishing from '@/assets/images/rowboat.png'
import nature from '@/assets/images/lake-shore.png'

import saunaIcon from '@/assets/icons/sauna-badge.svg'
import hotTubIcon from '@/assets/icons/hot-tub-sand.svg'
import natureIcon from '@/assets/icons/pine-sand.svg'
import fishingIcon from '@/assets/icons/fish-sand.svg'
import TitleSmall from '@/components/ui/TitleSmall.vue'


</script>

<template>
    <div class="home">
        <section>
            <section class="hero-section" aria-labelledby="hero-title">
                <div class="hero-content">
                    <h1 id="hero-title">Дом у озера</h1>
                    <p class="hero-subtitle">Наедине с природой</p>
                    <div class="section-accent" aria-hidden="true"></div>
                    <p class="hero-description">Загородный отдых рядом с Нижним Новгородом — уютные домики, баня, чан, рыбалка и полное погружение в природу.</p>

                    <div class="hero-btn">
                        <BaseButton class="btn--primary" commandfor="booking" command="show-modal">
                            <img src="/src/assets/icons/calendar-light.svg" alt="">
                            Забронировать
                        </BaseButton>
                        <RouterLink class="btn btn--secondary" to="/gallery">Смотреть фото</RouterLink>
                    </div>
                </div>

                <ul class="hero-bottom">
                    <li><img src="/src/assets/icons/location-light.svg" alt="">45 минут от Нижнего Новгорода</li>
                    <li><img src="/src/assets/icons/house-light.svg" alt="">Уютные домики</li>
                    <li><img src="/src/assets/icons/pine-light.svg" alt="">Тишина, лес и природа</li>
                    <li><img src="/src/assets/icons/hot-tub-light.svg" alt="">Баня и сибирский чан</li>
                </ul>
            </section>

            <section class="about-section" aria-label="О нас">
                <div class="about-cnt">
                    <TitleSmall title="О нас" />
                    <h2>Уютное место для отдыха, перезагрузки и тишины</h2>
                    <p>«Дом у Озера» — это загородный комплекс для тех, кто ценит природу, комфорт и настоящее спокойствие. Здесь легко замедлиться, выдохнуть и провести время с близкими — в окружении леса и озера.</p>
                </div>
                <div class="about-cnt-img">
                    <img src="/src/assets/images/home-about.png" alt="Берег озера и деревянный причал">
                </div>
            </section>

            <TitleBig
                title="Наши домики"
                subtitle="Комфортные дома для отдыха в любое время"
            />

            <div class="cards">
                <HouseCard
                    title="Дом 1"
                    description="Деревянный дом"
                    :image="houseWood"
                    :guests="4"
                    :bedrooms="2"
                    link="/houses/1"
                />

                <HouseCard
                    title="Дом 2"
                    description="Каменный дом"
                    :image="houseStone"
                    :guests="6"
                    :bedrooms="3"
                    link="/houses/2"
                />

                <HouseCard
                    title="Дом 3"
                    description="A-Frame дом"
                    :image="houseFrame"
                    :guests="4"
                    :bedrooms="1"
                    link="/houses/3"
                />
            </div>
        </section>

        <PetBanner />

        <section>
            <TitleBig
                title="Отдых и впечатления"
                subtitle="Все для полноценного отдыха на природе"
            />

            <div class="services">
                <ServiceCard
                    title="Баня"
                    description="Настоящее парение и полное расслабление"
                    :image="sauna"
                    :icon="saunaIcon"
                />

                <ServiceCard
                    title="Сибирский чан"
                    description="Тёплый отдых под открытым небом"
                    :image="hotTub"
                    :icon="hotTubIcon"
                />

                <ServiceCard
                    title="Рыбалка"
                    description="Отдых у озера в любое время года"
                    :image="fishing"
                    :icon="fishingIcon"
                />

                <ServiceCard
                    title="Природа"
                    description="Лес, свежий воздух и тишина на берегу озера"
                    :image="nature"
                    :icon="natureIcon"
                />
            </div>
        </section>

        <section class="gallery-section" aria-label="Галерея">
            <TitleBig
                class="gallery-title"
                title="Галерея"
                subtitle="Наша атмосфера в деталях"
            />

            <RouterLink class="gallery-link" to="/gallery">
                Смотреть всю галерею
                <img src="/src/assets/icons/arrow-right-dark.svg" alt="">
            </RouterLink>

            <div class="gallery-photos">
                <img class="gallery-photo--pier" src="/src/assets/images/winter-pier.png" alt="Деревянный причал зимой" loading="lazy">
                <img src="/src/assets/images/winter-cabins.png" alt="Зимний пейзаж у домиков" loading="lazy">
                <img src="/src/assets/images/lake-fog-portrait.png" alt="Туман над озером и лодка у причала" loading="lazy">
            </div>
        </section>

        <section class="booking-banner" aria-labelledby="booking-title">
            <div class="booking-content">
                <h2 id="booking-title">Побудьте у воды</h2>
                <p>Выберите дом и напишите нам, чтобы уточнить свободные даты и стоимость.</p>
            </div>

            <button class="booking-link" type="button" commandfor="booking" command="show-modal">
                <img src="/src/assets/icons/calendar-light.svg" alt="">
                Забронировать
            </button>
        </section>
    </div>
</template>

<style scoped lang="scss">
.home {
    width: var(--wrap);
    margin: 26px auto 60px;
    display: flex;
    flex-direction: column;
    gap: clamp(42px, 4.2vw, 80px);
}

.cards,
.services {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
    margin-top: 40px;
}
.services { grid-template-columns: repeat(4, minmax(0, 1fr)); }
@media (max-width: 1250px) {
    .services { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
.hero-section {
    min-height: clamp(540px, 45.42vw, 872px);
    padding: clamp(36px, 5.2vw, 100px) clamp(28px, 5.05vw, 97px) clamp(24px, 3.2vw, 60px);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 36px;
    overflow: hidden;
    border-radius: clamp(24px, 3.96vw, 76px);
    color: #f6f0ea;
    background:
        linear-gradient(90deg, rgba(20, 27, 16, .45), transparent 75%),
        url('@/assets/images/hero-lake.png') center / cover no-repeat;
}

.hero-content {
    max-width: 650px;

    h1 {
        font: 700 clamp(46px, 5vw, 96px)/1.1 var(--font-inter);
    }
}

.hero-subtitle {
    margin-top: clamp(12px, 1.8vw, 35px);
    color: var(--color-white-subtext);
    font: 400 clamp(38px, 3.85vw, 74px)/1.15 var(--font-great-vibes);
}

.section-accent {
    width: 120px;
    height: 2px;
    margin: 20px 0;
    background: var(--color-white-subtext);
}

.hero-description {
    max-width: 455px;
    color: var(--color-white-subtext);
    font: 500 clamp(16px, 1.25vw, 24px)/1.35 var(--font-inter);
}

.hero-btn {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-top: clamp(20px, 2.1vw, 40px);

    :deep(.btn) {
        height: auto;
        min-height: 48px;
        padding: 12px clamp(18px, 2.1vw, 40px);
        font-size: clamp(16px, 1.25vw, 24px);
        gap: 12px;
    }

    img { width: 22px; height: 22px; }
}

.hero-bottom {
    width: min(100%, 1262px);
    margin-inline: auto;
    padding: 14px 12px;
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    align-items: stretch;
    border: 1px solid rgba(246, 240, 234, .5);
    border-radius: 32px;
    background: rgba(48, 61, 44, .42);
    backdrop-filter: blur(12px);

    li {
        min-width: 0;
        padding: 10px clamp(8px, 1vw, 20px);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: clamp(8px, .7vw, 14px);
        color: var(--color-white);
        font: 500 clamp(14px, 1.25vw, 24px)/1.25 var(--font-inter);

        &:not(:last-child) {
            border-right: 1px solid rgba(246, 240, 234, .5);
        }
    }

    img {
        width: clamp(24px, 1.7vw, 32px);
        height: clamp(24px, 1.7vw, 32px);
        object-fit: contain;
        flex-shrink: 0;
    }
}

.about-section {
    position: relative;
    isolation: isolate;
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    gap: 24px;
    margin: clamp(32px, 3.5vw, 70px) 0 clamp(48px, 4.5vw, 86px);

    &::before {
        content: "";
        position: absolute;
        z-index: -1;
        inset: 0 auto 0 0;
        width: 38%;
        background: url('@/assets/images/reeds-background.png') left bottom / 100% 100% no-repeat;
        mask-image: linear-gradient(to right, #000 65%, transparent);
        pointer-events: none;
    }
}

.about-cnt {
    padding: 24px 12px 24px clamp(70px, 7vw, 136px);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: clamp(12px, 1.2vw, 24px);

    :deep(.section-title) { gap: 16px; }
    :deep(.section-title__line) { width: 74px; }
    :deep(.section-title__heading) { font-size: clamp(16px, 1.25vw, 24px); }

    h2 {
        font: 600 clamp(26px, 2.1vw, 40px)/1.18 var(--font-inter);
    }

    p {
        max-width: 565px;
        color: var(--color-brown-subtext);
        font: 400 clamp(16px, 1.25vw, 24px)/1.4 var(--font-inter);
    }
}

.about-cnt-img {
    overflow: hidden;
    border-radius: clamp(22px, 2.4vw, 46px);
    aspect-ratio: 880 / 461;

    img { width: 100%; height: 100%; object-fit: cover; }
}

@media (max-width: 1100px) {
    .hero-bottom {
        width: min(100%, 760px);
        grid-template-columns: repeat(2, minmax(0, 1fr));
        padding: 8px 16px;
        border-radius: 24px;

        li {
            justify-content: flex-start;
            padding: 12px 16px;
            font-size: clamp(15px, 1.8vw, 20px);

            &:nth-child(2) { border-right: 0; }
            &:nth-child(-n + 2) { border-bottom: 1px solid rgba(246, 240, 234, .35); }
        }
    }
}

@media (max-width: 480px) {
    .hero-bottom {
        padding: 6px 10px;
        border-radius: 20px;

        li {
            flex-direction: column;
            align-items: flex-start;
            justify-content: flex-start;
            gap: 6px;
            padding: 10px;
            font-size: 13px;
            overflow-wrap: anywhere;
        }

        img { width: 24px; height: 24px; }
    }
}

@media (max-width: 1000px) {
    .cards, .services { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .about-cnt { padding-left: 52px; }
    .about-section::before { width: 35%; }
}

@media (max-width: 650px) {
    .cards, .services { grid-template-columns: 1fr; }
    .hero-section {
        min-height: 0;
        padding: 28px 20px 20px;
        background-position: center;
        gap: 28px;
    }
    .hero-btn {
        flex-direction: column;
        align-items: stretch;
    }
    .about-section {
        grid-template-columns: 1fr;
        gap: 16px;
        &::before { width: 42%; height: 65%; opacity: .35; }
    }
    .about-cnt { padding: 16px 0 0 24px; }
}


.gallery-section {
    display: grid;
    grid-template-columns: minmax(0, 1fr) max-content;
    grid-template-areas:
        "title link"
        "photos photos";
    align-items: center;
    column-gap: 24px;
    row-gap: clamp(24px, 2.85vw, 55px);
}

.gallery-title {
    grid-area: title;
    min-width: 0;
}

.gallery-link,
.booking-link {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: clamp(48px, 3.34vw, 64px);
    padding: 12px clamp(18px, 1.15vw, 22px);
    border-radius: 29px;
    font: 500 clamp(15px, 1.25vw, 24px)/1.2 var(--font-inter);
    text-decoration: none;
    gap: clamp(12px, 1vw, 20px);
    transition: filter .2s ease;

    &:hover { filter: brightness(1.08); }

    &:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 4px;
    }

    img {
        display: block;
        object-fit: contain;
        flex-shrink: 0;
    }
}

.gallery-link {
    grid-area: link;
    justify-self: end;
    background: var(--color-gradient-gold, linear-gradient(180deg, #f4d6ad, #d0a66b));
    color: #554a40;

    img {
        width: clamp(24px, 2vw, 38px);
        height: 18px;
    }
}

.gallery-photos {
    grid-area: photos;
    display: grid;
    grid-template-columns: minmax(0, 685fr) minmax(0, 550fr) minmax(0, 474fr);
    gap: clamp(12px, 1.04vw, 20px);

    img {
        display: block;
        width: 100%;
        height: clamp(220px, 22.55vw, 433px);
        min-width: 0;
        object-fit: cover;
        border-radius: clamp(20px, 2.08vw, 40px);
    }

    .gallery-photo--pier {
        object-position: center 74%;
    }
}

.booking-banner {
    box-sizing: border-box;
    position: relative;
    isolation: isolate;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: clamp(24px, 3vw, 58px);
    min-height: clamp(190px, 12vw, 230px);
    padding: clamp(32px, 2.5vw, 48px) clamp(28px, 8.54vw, 164px) clamp(32px, 2.5vw, 48px) clamp(28px, 5.89vw, 113px);
    border-radius: 22px;
    background: linear-gradient(90deg, #232f26, #42523b);

    &::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -2;
        background: url('@/assets/images/lake-sunset.png') center 69% / cover no-repeat;
        opacity: .69;
        pointer-events: none;
    }

    &::after {
        content: "";
        position: absolute;
        z-index: -1;
        top: 50%;
        left: 2.3%;
        width: 37.4%;
        height: 67%;
        transform: translateY(-42%);
        border-radius: 228px;
        background: #e8dac6;
        opacity: .46;
        filter: blur(33px);
        pointer-events: none;
    }
}

.booking-content {
    min-width: 0;

    h2 {
        font: 700 clamp(32px, 3.34vw, 64px)/1.04 var(--font-inter);
        letter-spacing: -.9px;
        color: #465441;
    }

    p {
        max-width: 592px;
        margin-top: 16px;
        color: #fff9f0;
        font: 400 clamp(25px, 1.88vw, 36px)/clamp(24px, 1.36vw, 26px) var(--font-great-vibes);
        text-shadow: 0 1px 5px rgba(35, 47, 38, .35);
    }
}

.booking-link {
    flex-shrink: 0;
    width: clamp(210px, 16.15vw, 310px);
    border: 2px solid #d8cabd;
    background: var(--color-gradient-green, linear-gradient(180deg, #313a1e, #4c5734));
    color: #d8cabd;

    img {
        width: clamp(18px, 1.15vw, 22px);
        height: clamp(18px, 1.2vw, 23px);
    }
}

@media (max-width: 900px) {
    .gallery-section {
        grid-template-columns: minmax(0, 1fr);
        grid-template-areas:
            "title"
            "photos"
            "link";
    }

    .gallery-link { justify-self: end; }

    .gallery-photos {
        grid-template-columns: repeat(2, minmax(0, 1fr));

        img:first-child {
            grid-column: 1 / -1;
            height: auto;
            aspect-ratio: 16 / 8;
        }

        img:not(:first-child) {
            height: auto;
            aspect-ratio: 4 / 3;
        }
    }

    .booking-banner {
        padding: 32px;
        background-position: center;

        &::after {
            width: 60%;
            height: 85%;
        }
    }

    .booking-content p { max-width: 430px; }
}

@media (max-width: 600px) {
    .gallery-title {
        flex-wrap: wrap;
        gap: 8px 12px;

        :deep(.section-title__line) {
            width: 36px;
        }

        :deep(.section-title__subtitle) {
            white-space: normal;
        }
    }

    .gallery-photos {
        grid-template-columns: minmax(0, 1fr);

        img:first-child,
        img:not(:first-child) {
            grid-column: auto;
            aspect-ratio: 4 / 3;
        }
    }

    .gallery-link { justify-self: stretch; }

    .booking-banner {
        flex-direction: column;
        align-items: flex-start;
        padding: 28px 20px;
        gap: 24px;

        &::before {
            background-position: 55% center;
            opacity: .55;
        }

        &::after {
            top: 27%;
            left: 0;
            width: 100%;
            height: 56%;
            opacity: .7;
        }
    }

    .booking-content p {
        margin-top: 12px;
        line-height: 1.15;
    }

    .booking-link { width: 100%; }
}
</style>
