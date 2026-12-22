<script setup lang="ts">
import { ref } from 'vue'
import BaseModal from '@/components/ui/BaseModal.vue'
import BookingCalculator from './BookingCalculator.vue'
import { useRoute } from 'vue-router'
import { services, type Service } from '@/data/services'

const route = useRoute()
const calculator = ref<InstanceType<typeof BookingCalculator>>()

function prepareBooking(event: Event) {
    const { command, source } = event as CommandEvent
    if (command !== 'show-modal') return
    const data = (source as HTMLElement | null)?.dataset
    const id = Number(data?.house || route.params.id || 3)
    const service = data?.service
    const option = service === 'boat' ? 'boat' : service && service in services ? service as Service : undefined
    calculator.value?.reset(id, option)
}
</script>

<template>
    <BaseModal id="booking" title="Оформление заявки"
               subtitle="Рассчитайте стоимость проживания и отправьте заявку." @command="prepareBooking">
        <BookingCalculator ref="calculator" />
        <div class="message panel">
            <img src="@/assets/icons/vk.svg" alt="">
            <p>После расчёта напишите нам во ВКонтакте для отправки заявки и прикрепите скриншот калькулятора.</p>
            <a class="btn btn--primary" href="https://vk.me/domyozeraa" target="_blank" rel="noopener noreferrer">Написать</a>
        </div>
    </BaseModal>
</template>

<style scoped lang="scss">
#booking {
    --modal-width: min(96vw, 1870px);
    --modal-padding: clamp(26px, 3.1vw, 60px) clamp(24px, 4vw, 78px);
}
.message {
    display: grid;
    grid-template-columns: max-content 1fr 20%;
    align-items: center;
    column-gap: clamp(20px, 3.25vw, 62px);
    margin-top: clamp(18px, 2vw, 38px);
    padding: clamp(18px, 2.1vw, 40px) clamp(20px, 4vw, 78px);
    background: var(--soft-green);
    font-weight: 600;
    line-height: 1.12;
    img { width: clamp(52px, 5vw, 95px); }
    p { border-left: 1px solid rgb(76 87 52 / 36%); padding-left: clamp(20px, 2.45vw, 47px); }
    .btn { font-size: inherit; min-height: 2.2em; padding-inline: 8px; border: 0; }
}
@media (max-width: 970px) {
    .message { grid-template-columns: 45px 1fr 142px; gap: 14px; padding: 16px; }
    .message p { padding-left: 14px; line-height: 1.3; }
}
@media (max-width: 680px) {
    #booking { --modal-width: 580px; --modal-padding: 24px clamp(14px, 4vw, 24px); }
    .message {
        grid-template-columns: 36px 1fr;
        gap: 12px;
        p { padding: 0; border: none; font-size: 15px; }
        .btn { grid-column: 1 / -1; min-height: 44px; }
    }
}
</style>
