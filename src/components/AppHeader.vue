<script setup>
import { RouterLink } from 'vue-router'
import glavickLogo from '@/assets/images/Logo.png'
</script>

<template>
  <header class="app-header">
    <RouterLink class="brand" to="/" aria-label="Glavick – zur Startseite" accesskey="g">
      <img class="brand-logo" :src="glavickLogo" alt="" />
      Glavick
    </RouterLink>

    <nav aria-label="Hauptnavigation">
      <RouterLink class="nav-link" to="/store" accesskey="s">Shop</RouterLink>
      <RouterLink class="nav-link" to="/about" accesskey="u">Über uns</RouterLink>
      <RouterLink class="nav-link" to="/site-map" accesskey="m">Seitenübersicht</RouterLink>
      <RouterLink class="nav-link" to="/accessibility" accesskey="b">Barrierefreiheit</RouterLink>
      <RouterLink class="nav-link" to="/contact" accesskey="k">Kontakt</RouterLink>
      <RouterLink class="nav-link" to="/license" accesskey="l">Lizenz</RouterLink>
      <RouterLink class="nav-link" to="/privacy-policy" accesskey="d">Datenschutzerklärung</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1rem 1.5rem;
  background: var(--color-green);
  border-radius: 0 0 0.75rem 0.75rem;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  flex: 0 0 auto;
  color: var(--color-main);
  font-size: 1.4rem;
  font-weight: 700;
}

.brand-logo {
  display: block;
  width: auto;
  height: 2.8rem;
  padding: 0.25rem 0.45rem;
  border: 1px solid var(--color-border);
  border-radius: 0.4rem;
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-control);
}

nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.35rem;
}

.nav-link {
  padding: 0.45rem 0.65rem;
  border-radius: 0.35rem;
  color: var(--color-main);
  white-space: nowrap;
}

.nav-link.router-link-exact-active {
  background: rgb(241 240 234 / 14%);
  color: var(--color-main);
}

.nav-link:hover {
  background: var(--color-orange);
  color: var(--color-on-orange);
}

.nav-link:hover:focus-visible {
  outline-color: var(--color-on-orange);
  box-shadow: 0 0 0 4px var(--color-main);
}

.app-header :focus-visible {
  outline-color: var(--color-main);
}

@media (max-width: 760px) {
  .app-header {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.75rem;
  }

  nav {
    justify-content: flex-start;
  }
}

@media (max-width: 480px) {
  .app-header {
    padding: 0.75rem;
  }

  nav {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .nav-link {
    padding: 0.5rem 0.35rem;
    text-align: center;
    white-space: normal;
  }
}
</style>
