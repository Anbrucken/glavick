<script setup>
defineProps({
  brandName: {
    type: String,
    default: '',
  },
  brandType: {
    type: String,
    required: true,
  },
  brandImage: {
    type: String,
    default: '',
  },
  brandImageAlt: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  niceClasses: {
    type: Array,
    required: true,
  },
})
</script>

<template>
  <article
    class="brand-card"
    :class="{
      'brand-card--with-image': brandImage && brandType !== 'Wortmarke',
      'brand-card--wordmark': brandType === 'Wortmarke',
    }"
  >
    <img
      v-if="brandImage"
      class="brand-image"
      :src="brandImage"
      :alt="brandImageAlt || `Bildmarke ${brandName}`"
    />
    <div class="brand-details">
      <h2 v-if="brandName" class="brand-name">{{ brandName }}</h2>
      <p><strong>Markenart:</strong> {{ brandType }}</p>
      <p v-if="description || $slots.description">
        <slot name="description">{{ description }}</slot>
      </p>
      <section
        class="nice-classes"
        :aria-label="'Nizza-Klassen und Begründungen für ' + (brandName || brandType)"
      >
        <h3>Nizza-Klassen</h3>
        <ul>
          <li v-for="niceClass in niceClasses" :key="niceClass.number">
            <strong>Klasse {{ niceClass.number }}</strong>
            <span>{{ niceClass.justification }}</span>
          </li>
        </ul>
      </section>
    </div>
  </article>
</template>

<style scoped>
.brand-card {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  gap: 1.5rem;
  padding: 1.5rem;
  border: 1px solid var(--color-border);
  border-left: 0.35rem solid var(--color-green);
  border-radius: 0.5rem;
  background: var(--color-surface-raised);
  box-shadow: var(--shadow-card);
}

.brand-card--with-image {
  grid-template-columns: minmax(0, 14rem) minmax(0, 1fr);
}

.brand-card--wordmark {
  grid-template-columns: minmax(0, 1fr);
}

.brand-image {
  display: block;
  width: 100%;
  height: auto;
  object-fit: contain;
}

.brand-name {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 700;
}

.brand-details {
  display: grid;
  gap: 0.75rem;
}

.nice-classes ul {
  display: grid;
  gap: 0.5rem;
  padding: 0;
  list-style: none;
}

.nice-classes li {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  gap: 0.5rem;
}

@media (max-width: 600px) {
  .brand-card {
    grid-template-columns: 1fr;
  }

  .brand-image {
    max-width: 14rem;
  }

  .nice-classes li {
    grid-template-columns: 1fr;
  }
}
</style>