<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <main class="home">
    <section class="intro" aria-labelledby="page-title">
      <div class="intro-copy">
        <h1 id="page-title" tabindex="-1">SPOONBILL</h1>
        <div class="intro-actions">
          <RouterLink class="primary-action" to="/store">Produkt ansehen</RouterLink>
        </div>
      </div>

      <figure class="intro-media">
        <img
          src="@/assets/images/gameCover.png"
          alt="Cover des Flugsimulators SPOONBILL"
        >
        <figcaption>Flugzeuge und Hintergrund KI-generiert.</figcaption>
      </figure>
    </section>

  </main>
</template>

<style scoped>
.home {
  max-width: 64rem;
  margin: 3rem auto;
}

.intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(18rem, 0.75fr);
  align-items: center;
  gap: 2.5rem;
}

.intro h1 {
  margin-top: 0.25rem;
  font-size: clamp(3rem, 10vw, 6rem);
  line-height: 0.95;
  letter-spacing: 0.02em;
}

.intro-actions {
  margin-top: 1.5rem;
}

.primary-action {
  display: inline-flex;
  align-items: center;
  min-height: 2.75rem;
  padding: 0.65rem 1rem;
  border-radius: 0.4rem;
  background: var(--color-green);
  color: var(--color-main);
  font-weight: 700;
}

.primary-action:hover {
  background: var(--color-orange);
  color: var(--color-on-orange);
}

.intro-media {
  max-width: 22rem;
  justify-self: center;
}

.intro-media img {
  display: block;
  width: 100%;
  height: auto;
  box-shadow: var(--shadow-media);
}

.intro-media figcaption {
  margin-top: 0.5rem;
  font-size: 0.875rem;
  text-align: right;
}

@media (max-width: 760px) {
  .intro {
    grid-template-columns: 1fr;
  }

  .intro-media {
    justify-self: start;
  }
}

@media (max-width: 600px) {
  .home {
    margin: 2rem auto;
  }

}
</style>
