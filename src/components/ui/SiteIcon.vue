<script setup lang="ts">
defineProps<{ name: string }>()
const icons = import.meta.glob<string>('/src/assets/icons/*.svg', {
    eager: true, import: 'default', query: '?url',
})
</script>

<template>
    <img class="site-icon" :src="icons['/src/assets/icons/' + name + '.svg']" alt="">
</template>

<style scoped>
.site-icon { flex: none; object-fit: contain; }
</style>
