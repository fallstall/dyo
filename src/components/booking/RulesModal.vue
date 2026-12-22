<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BaseModal from '@/components/ui/BaseModal.vue'
import SiteIcon from '@/components/ui/SiteIcon.vue'
import { houses } from '@/data/houses'

const route = useRoute()
const house = computed(() => houses.find(item => item.id === Number(route.params.id)))
</script>

<template>
    <BaseModal id="rules" title="Правила проживания" subtitle="Соблюдайте правила и уважайте отдых других гостей">
        <div class="columns">
            <ul>
                <template v-if="house">
                    <li><SiteIcon name="check-in" />Заезд: с {{ house.arrival }}</li>
                    <li><SiteIcon name="check-out" />Выезд: до {{ house.departure }}</li>
                    <li><SiteIcon name="guests-rules" />Количество гостей: до {{ house.guests }}</li>
                </template>
                <template v-else>
                    <li v-for="item in houses" :key="item.id">
                        <SiteIcon name="house" />
                        <span>{{ item.title }} · до {{ item.guests }} гостей<br>Заезд с {{ item.arrival }}, выезд до {{ item.departure }}</span>
                    </li>
                </template>
                <li><SiteIcon name="children" />Можно с детьми</li>
                <li><SiteIcon name="pets" />Можно с питомцами (по согласованию)</li>
                <li><SiteIcon name="no-smoking" />Курение в доме: запрещено</li>
                <li><SiteIcon name="quiet" />Шуметь на участке: нельзя</li>
                <li><SiteIcon name="no-parties" />Вечеринки: запрещены</li>
            </ul>
            <div class="additional">
                <h3>Дополнительно</h3>
                <p>Мыть посуду в душевой запрещено.</p>
                <p>Сдавать дом в чистом и аккуратном состоянии.</p>
                <p>Бережно относиться к имуществу.</p>
                <p>Соблюдать чистоту на территории.</p>
                <p>При отмене брони возврат возможен при уведомлении за 14 календарных дней до заезда.</p>
            </div>
        </div>
        <button type="button" class="btn btn--primary" commandfor="rules" command="close">Понятно</button>
    </BaseModal>
</template>

<style scoped lang="scss">
#rules {
    --modal-width: min(91vw, 1520px);
    --modal-padding: clamp(24px, 2.8vw, 54px) clamp(24px, 5vw, 96px);
}
.columns {
    margin: .5em 0 1.6em;
    display: grid;
    grid-template-columns: 47% 53%;
    line-height: 2.12;
    ul { padding-right: 1.5em; }
    li {
        display: flex;
        align-items: flex-start;
        gap: clamp(16px, 2.5vw, 48px);
    }
    img { width: 1.35em; height: 1.35em; margin-top: .31em; }
}
.additional {
    position: relative;
    padding-left: clamp(24px, 5.2vw, 100px);
    &::before { content: ''; position: absolute; inset: .95em auto .6em 0; border-left: var(--border); }
    h3 { font-size: 1.5em; color: var(--olive); line-height: 1.3; }
}
.btn { display: flex; margin-inline: auto; width: clamp(180px, 16.3vw, 312px); min-height: 2.2em; font-size: inherit; }
@media (max-width: 1300px) {
    .columns { line-height: 1.6; font-size: clamp(16px, 1.55vw, 20px); }
    .columns ul { padding-right: 1em; }
    .columns li { gap: .8em; }
    .additional { padding-left: 1.4em; }
}
@media (max-width: 780px) {
    #rules { --modal-width: 600px; --modal-padding: 26px 20px; }
    .columns {
        margin-top: 20px;
        grid-template-columns: 1fr;
        gap: 20px;
        line-height: 1.45;
        ul { padding: 0; }
        li + li, p + p { margin-top: 10px; }
        img { margin-top: 0; }
    }
    .additional {
        padding: 16px 0 0;
        border-top: var(--border);
        &::before { display: none; }
        h3 { margin-bottom: 10px; font-size: 21px; }
    }
}
</style>
