import { nextTick } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash }
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: 'Spoonbill' },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
      meta: { title: 'Über uns' },
    },
    {
      path: '/site-map',
      name: 'site-map',
      component: () => import('../views/SiteMapView.vue'),
      meta: { title: 'Seitenübersicht' },
    },
    {
      path: '/accessibility',
      name: 'accessibility',
      component: () => import('../views/AccessibilityView.vue'),
      meta: { title: 'Barrierefreiheit' },
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
      meta: { title: 'Kontakt' },
    },
    {
      path: '/license',
      name: 'license',
      component: () => import('../views/LicenseView.vue'),
      meta: { title: 'Lizenz' },
    },
    {
      path: '/privacy-policy',
      name: 'privacy-policy',
      component: () => import('../views/PrivacyPolicyView.vue'),
      meta: { title: 'Datenschutzerklärung' },
    },
    {
      path: '/store',
      name: 'store',
      component: () => import('../views/StoreView.vue'),
      meta: { title: 'Shop' },
    },
    {
      path: '/checkout',
      name: 'checkout',
      component: () => import('../views/CheckoutView.vue'),
      meta: { title: 'Dein Einkauf' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: '404 - Seite nicht gefunden' },
    },
  ],
})

router.afterEach(async (to, from, failure) => {
  if (failure) return

  document.title = `${to.meta.title ?? 'Glavick'} | Glavick`
  if (from.matched.length === 0) return

  await nextTick()
  const focusTarget = to.hash
    ? document.getElementById(to.hash.slice(1))
    : document.getElementById('page-title')
  focusTarget?.focus()
})

export default router
