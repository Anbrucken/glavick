<template>
  <footer class="app-footer">
    <nav class="footer-nav" aria-label="Weitere Seiten">
      <RouterLink class="footer-link" to="/site-map" accesskey="m">Seitenübersicht</RouterLink>
      <RouterLink class="footer-link" to="/accessibility" accesskey="b">Barrierefreiheit</RouterLink>
      <RouterLink class="footer-link" to="/contact" accesskey="k">Kontakt</RouterLink>
      <RouterLink class="footer-link" to="/license" accesskey="l">Lizenz</RouterLink>
      <RouterLink class="footer-link" to="/privacy-policy" accesskey="d">Datenschutzerklärung</RouterLink>
    </nav>
  </footer>
</template>

<style scoped>
.app-footer {
  margin-top: auto;
  padding-top: 2.5rem;
}

.footer-nav {
  position: relative;
  isolation: isolate;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.35rem;
  padding: 1rem 1.5rem;
  background: var(--color-green);
}

.footer-nav::before {
  position: absolute;
  z-index: -1;
  inset: 0 calc(50% - 50vw);
  background: var(--color-green);
  content: "";
}

.footer-link {
  padding: 0.45rem 0.65rem;
  border-radius: 0.35rem;
  color: var(--color-main);
}

.footer-link.router-link-exact-active {
  background: rgb(241 240 234 / 14%);
}

.footer-link:hover {
  background: var(--color-orange);
  color: var(--color-on-orange);
}

.footer-link:hover:focus-visible {
  outline-color: var(--color-on-orange);
  box-shadow: 0 0 0 4px var(--color-main);
}

@media (max-width: 480px) {
  .footer-nav {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding: 0.75rem;
  }

  .footer-link {
    padding: 0.5rem 0.35rem;
    text-align: center;
  }
}
</style>
