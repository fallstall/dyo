<script setup lang="ts">
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import BookingModal from '@/components/booking/BookingModal.vue'
import RulesModal from '@/components/booking/RulesModal.vue'
</script>

<template>
    <Header />
    <main>
        <RouterView :key="$route.path" />
    </main>
    <Footer />
    <BookingModal />
    <RulesModal />
</template>
