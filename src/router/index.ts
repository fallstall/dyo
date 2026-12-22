import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import HousesView from '@/views/HousesView.vue'
import HouseDetailView from '@/views/HouseDetailView.vue'
import ContactsView from '@/views/ContactsView.vue'
import GalleryView from '@/views/GalleryView.vue'

export default createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        { path: '/', component: HomeView },
        { path: '/houses', component: HousesView },
        { path: '/houses/:id([1-3])', component: HouseDetailView },
        { path: '/gallery', component: GalleryView },
        { path: '/contacts', component: ContactsView },
        { path: '/houses/:pathMatch(.*)*', redirect: '/houses' },
    ],
    scrollBehavior(to, _from, savedPosition) {
        if (savedPosition) return savedPosition
        if (to.hash) return { el: to.hash }
        return { top: 0 }
    },
})
