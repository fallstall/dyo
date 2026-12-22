<script setup lang="ts">
defineProps<{ id: string; title: string; subtitle: string }>()
</script>

<template>
    <dialog :id="id" class="modal" closedby="any" :aria-labelledby="id + '-title'">
        <button type="button" class="close" :commandfor="id" command="close" aria-label="Закрыть">
            <img src="@/assets/icons/close.svg" alt="">
        </button>
        <h2 :id="id + '-title'">{{ title }}</h2>
        <p>{{ subtitle }}</p>
        <slot />
    </dialog>
</template>

<style scoped lang="scss">
.modal {
    position: fixed;
    inset: 0;
    margin: auto;
    border: 0;
    width: var(--modal-width);
    max-width: calc(100% - 24px);
    max-height: calc(100dvh - 24px);
    overscroll-behavior: contain;
    scrollbar-width: thin;
    scrollbar-color: var(--line) transparent;
    padding: var(--modal-padding);
    background: var(--color-bg);
    color: var(--ink);
    border-radius: clamp(24px, 3.85vw, var(--radius-big));
    font: 500 var(--modal-text)/1.32 var(--font-inter);

    &::backdrop { background: rgb(12 12 10 / 87%); }
    &[open] { animation: appear .24s ease-out; }
    &[open]::backdrop { animation: fade .2s ease-out; }
    h2 { font-size: var(--modal-heading); line-height: 1.14; padding-right: 40px; }
    > p { color: var(--olive); margin-top: .32em; font-size: var(--modal-subtitle); }
}
.close {
    position: absolute;
    top: clamp(10px, 2.25vw, 44px);
    right: clamp(10px, 3.5vw, 68px);
    width: clamp(42px, 3.6vw, 68px);
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    transition: transform var(--speed), filter var(--speed);
    img { width: clamp(22px, 2.5vw, 48px); }
    &:hover { transform: rotate(8deg); filter: brightness(.65); }
}
</style>
