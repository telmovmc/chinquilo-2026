import DashboardView from '@/views/DashboardView.vue'
import GamesView from '@/views/GamesView.vue'
import PlayersView from '@/views/PlayersView.vue'
import PrizesView from '@/views/PrizesView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      name: 'Dashboard',
      path: '/',
      component: DashboardView,
    },
    {
      name: 'Players',
      path: '/players',
      component: PlayersView,
    },
    {
      name: 'Games',
      path: '/games',
      component: GamesView,
    },
    {
      name: 'Prizes',
      path: '/prizes',
      component: PrizesView,
    },
  ],
})

export default router
