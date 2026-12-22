<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import SiteIcon from '@/components/ui/SiteIcon.vue'
import { houses, type House } from '@/data/houses'
import { services, type Service } from '@/data/services'

const house = ref<House>(houses[2])
const guests = ref(2)
const nights = ref(2)
const selected = ref<Service[]>([])
const calculated = ref(false)
const boat = ref(false)

function reset(id: number, service?: Service | 'boat') {
    house.value = houses.find(item => item.id === id) ?? houses[2]
    guests.value = 2
    nights.value = 2
    boat.value = service === 'boat'
    selected.value = service && service !== 'boat' ? [service] : []
    calculated.value = false
}

defineExpose({ reset })

watch(house, value => {
    guests.value = Math.min(guests.value, value.guests)
})

const extras = computed(() => selected.value.map(id => services[id]))
const total = computed(() => house.value.price * nights.value +
    extras.value.reduce((sum, item) => sum + item.price, 0))

const money = (value: number) => value.toLocaleString('ru-RU') + '₽'
const plural = new Intl.PluralRules('ru')
function nightLabel(value: number) {
    const form = plural.select(value)
    return value + ' ' + (form === 'one' ? 'ночь' : form === 'few' ? 'ночи' : 'ночей')
}
</script>

<template>
    <form class="calculator" @change="calculated = false" @submit.prevent="calculated = true">
        <div class="options">
            <div class="fields panel">
                <label>
                    <span><SiteIcon name="house" />Домик</span>
                    <select v-model="house" aria-label="Домик">
                        <option v-for="item in houses" :key="item.id" :value="item">{{ item.name }}</option>
                    </select>
                </label>
                <label>
                    <span><SiteIcon name="guests-booking" />Количество гостей</span>
                    <select v-model="guests" aria-label="Количество гостей">
                        <option v-for="n in house.guests" :key="n" :value="n">{{ n }} {{ n === 1 ? 'гость' : n < 5 ? 'гостя' : 'гостей' }}</option>
                    </select>
                </label>
                <label>
                    <span><SiteIcon name="calendar" />Время</span>
                    <select v-model="nights" aria-label="Количество ночей">
                        <option v-for="n in 30" :key="n" :value="n">{{ nightLabel(n) }}</option>
                    </select>
                </label>
            </div>
            <fieldset>
                <legend>Дополнительные услуги</legend>
                <div class="choices">
                    <label v-for="(item, key) in services" :key="key" class="panel">
                        <input v-model="selected" type="checkbox" :value="key">
                        <SiteIcon :name="item.icon" />
                        {{ item.name }}
                    </label>
                </div>
            </fieldset>
        </div>
        <div class="estimate panel">
            <h3>Ваш расчёт:</h3>
            <div class="row"><SiteIcon name="house" />{{ house.title }}<b>{{ money(house.price) }}</b></div>
            <div class="row"><SiteIcon name="calendar" />{{ nightLabel(nights) }}<b>×{{ nights }}</b></div>
            <div v-for="item in extras" :key="item.name" class="row">
                <SiteIcon :name="item.icon" />{{ item.name }}<b>{{ money(item.price) }}</b>
            </div>
            <div v-if="boat" class="row"><SiteIcon name="fishing" />Лодка<b>По запросу</b></div>
            <div class="sum">
                <p v-if="calculated" class="breakdown">
                    {{ guests }} {{ guests === 1 ? 'гость' : guests < 5 ? 'гостя' : 'гостей' }} ·
                    Проживание {{ money(house.price * nights) }}
                    <template v-if="extras.length"> · Услуги {{ money(total - house.price * nights) }}</template>
                </p>
                <output aria-live="polite">Итого: <strong>{{ money(total) }}</strong></output>
                <button class="btn btn--primary" type="submit">
                    <SiteIcon name="calculator" />
                    {{ calculated ? 'Стоимость рассчитана' : 'Рассчитать стоимость' }}
                </button>
            </div>
        </div>
    </form>
</template>

<style scoped lang="scss">
.calculator {
    display: grid;
    grid-template-columns: minmax(0, 1.62fr) minmax(0, 1fr);
    gap: clamp(20px, 1.8vw, 36px);
    margin-top: clamp(22px, 2.55vw, 50px);
    font-weight: 600;
    line-height: 1.2;
}
.fields {
    display: grid;
    grid-template-columns: 1fr 1.53fr 1.2fr;
    column-gap: 3%;
    padding: 1em .95em 1.1em;
    label { min-width: 0; }
    span { display: flex; align-items: center; gap: .42em; }
    img { width: 1.4em; height: 1.4em; }
    select {
        display: block;
        width: 100%;
        height: 2.35em;
        margin-top: .35em;
        padding-inline: .5em;
        background: var(--field);
        color: var(--text-muted);
        border-radius: .7em;
        border: var(--border);
        font-size: .75em;
        font-weight: 400;
        cursor: pointer;
        &:hover { border-color: var(--olive); }
    }
}
fieldset { min-width: 0; border: 0; margin-top: .95em; }
legend, h3 { font-size: 1.5em; font-weight: 700; }
.choices {
    margin-top: .87em;
    display: grid;
    grid-template-columns: .92fr 1.12fr;
    gap: .85em 1em;
    justify-items: start;
    label {
        display: flex;
        align-items: center;
        border-radius: 2em;
        padding: .48em .91em;
        gap: .45em;
        cursor: pointer;
        transition: background var(--speed), border-color var(--speed);
        &:hover, &:has(:checked) { border-color: #9c9e80; }
        &:has(:checked) { background: #e0dfcd; }
    }
    img { width: 1.6em; height: 1.4em; }
    label:last-child img { transform: scale(1.6); }
    input { cursor: pointer; width: 1.18em; height: 1.18em; accent-color: var(--olive); flex: none; margin-right: .25em; }
}
.estimate {
    display: flex;
    flex-direction: column;
    padding: .95em 1.28em .8em;
    gap: .85em;
    font-size: 1.12em;
    font-weight: 500;
    h3 { font-size: 1.35em; }
}
.row {
    display: grid;
    grid-template-columns: 1.3em 1fr auto;
    align-items: center;
    gap: .65em;
    img { width: 1.3em; height: 1.3em; }
    b { color: var(--olive); font-weight: 600; white-space: nowrap; }
}
.sum {
    margin-top: auto;
    padding-top: .7em;
    border-top: var(--border);
    .breakdown { font-size: .86em; margin-bottom: .75em; line-height: 1.4; }
    output {
        display: flex;
        justify-content: space-between;
        background: var(--soft-green);
        border-radius: .8em;
        padding: .55em .7em;
        font-size: 1.15em;
        font-weight: 600;
    }
    .btn {
        border: none;
        font-size: .9em;
        gap: .6em;
        padding: .4em;
        width: 100%;
        min-height: 2.18em;
        margin-top: .75em;
        img { width: 1em; height: 1.25em; }
    }
}
@media (max-width: 1100px) {
    .fields select { font-size: 14px; height: 36px; }
    .choices { gap: 12px 8px; label { padding: 9px 10px; gap: 6px; } }
    .estimate { padding: 18px; font-size: 17px; }
}
@media (max-width: 970px) {
    .calculator { grid-template-columns: minmax(0, 1fr); }
    .fields { grid-template-columns: 1fr 1.2fr 1fr; }
    .choices { grid-template-columns: repeat(2, 1fr); }
    .choices label { padding: 10px 16px; }
    .sum .btn { min-height: 44px; }
}
@media (max-width: 680px) {
    .fields { grid-template-columns: 1fr 1fr; gap: 14px; padding: 14px; }
    .fields label:nth-child(2) { grid-column: 1 / -1; grid-row: 2; }
    .fields select { font-size: 16px; height: 42px; }
    legend, h3 { font-size: 21px; }
    .choices { grid-template-columns: 1fr 1fr; gap: 10px; }
    .choices label { font-size: 15px; padding: 9px 12px; min-height: 44px; }
    .estimate { font-size: 16px; padding: 16px 12px; }
}
@media (max-width: 525px) {
    .choices { grid-template-columns: 1fr; }
    .choices label { width: 100%; }
}
@media (max-width: 380px) {
    .fields { grid-template-columns: minmax(0, 1fr); }
    .fields label:nth-child(2) { grid-row: auto; }
}
</style>
