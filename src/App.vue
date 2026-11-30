<script setup>
import { RouterView } from 'vue-router'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
</script>

<template>
  <a class="skip-link" href="#page-title">Zum Inhalt springen</a>
  <AppHeader />
  <RouterView />
  <AppFooter />
</template>
