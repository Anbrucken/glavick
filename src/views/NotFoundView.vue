<template>
  <main>
    <h1 id="page-title" tabindex="-1">404 - Seite nicht gefunden</h1>
    <p>Diese Seite konnte nicht gefunden werden.</p>
    <RouterLink to="/">Zur Startseite</RouterLink>
    <p class="site-map-link"><RouterLink to="/site-map">Seitenübersicht öffnen</RouterLink></p>
  </main>
</template>

<style scoped>
.site-map-link {
  margin-top: 0.4rem;
}
</style>
