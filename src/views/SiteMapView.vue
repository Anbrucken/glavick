<template>
  <main class="site-map">
    <h1 id="page-title" tabindex="-1">Seitenübersicht</h1>

    <section aria-labelledby="main-pages-title">
      <h2 id="main-pages-title">Seiten</h2>
      <ul>
        <li><RouterLink to="/">Startseite</RouterLink></li>
        <li><RouterLink to="/about">Über uns</RouterLink></li>
        <li><RouterLink to="/accessibility">Barrierefreiheit</RouterLink></li>
        <li><RouterLink to="/contact">Kontakt</RouterLink></li>
        <li><RouterLink to="/license">Lizenz</RouterLink></li>
        <li><RouterLink to="/privacy-policy">Datenschutzerklärung</RouterLink></li>
      </ul>
    </section>

    <section aria-labelledby="shop-pages-title">
      <h2 id="shop-pages-title">Shop</h2>
      <ul>
        <li><RouterLink to="/store">Produktseite</RouterLink></li>
        <li><RouterLink to="/checkout">Bestellung</RouterLink></li>
      </ul>
    </section>
  </main>
</template>

<style scoped>
.site-map {
  max-width: 48rem;
  margin: 3rem auto;
}

.site-map section {
  margin-top: 1.5rem;
}

.site-map ul {
  padding-left: 1.5rem;
}

.site-map li {
  margin-top: 0.35rem;
}
</style>
