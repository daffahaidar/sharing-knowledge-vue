import { createRouter, createWebHistory } from 'vue-router'
import ProductPage from '@/modules/products/pages/ProductPage.vue'
import CustomerPage from '@/modules/customers/pages/CustomerPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'HomeView',
      component: ProductPage,
    },
    {
      path: '/customers',
      name: 'CustomerPage',
      component: CustomerPage,
    },
  ],
})

export default router
