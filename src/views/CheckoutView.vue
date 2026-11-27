<script setup>
import { reactive, ref } from 'vue'

const submitted = ref(false)
const form = reactive({
  name: '',
  email: '',
  street: '',
  postalCode: '',
  city: '',
  country: '',
  cardholder: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
})

function submitDemoOrder() {
  form.cardholder = ''
  form.cardNumber = ''
  form.expiry = ''
  form.cvc = ''
  submitted.value = true
}
</script>

<template>
  <main class="checkout">
    <h1>Dein Einkauf</h1>

    <div v-if="submitted" class="confirmation" role="status">
      <h2>Bestellt</h2>
      <p>Deine Bestellung wurde aufgegeben und weitere Instruktionen sollten innerhalb der nächsten 24h via E-Mail folgen.</p>
      <RouterLink class="back-link" to="/store">Zurück zum Store</RouterLink>
    </div>

    <div v-else class="checkout-layout">
      <form class="checkout-form" @submit.prevent="submitDemoOrder">
        <fieldset>
          <legend>Kontaktdaten</legend>
          <div class="fields">
            <label class="field">
              <span>Name</span>
              <input v-model.trim="form.name" autocomplete="name" required />
            </label>
            <label class="field">
              <span>E-Mail</span>
              <input
                v-model.trim="form.email"
                type="email"
                autocomplete="email"
                required
              />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Rechnungsadresse</legend>
          <div class="fields">
            <label class="field field-wide">
              <span>Straße und Hausnummer</span>
              <input v-model.trim="form.street" autocomplete="street-address" required />
            </label>
            <label class="field">
              <span>Postleitzahl</span>
              <input v-model.trim="form.postalCode" autocomplete="postal-code" required />
            </label>
            <label class="field">
              <span>Ort</span>
              <input v-model.trim="form.city" autocomplete="address-level2" required />
            </label>
            <label class="field field-wide">
              <span>Land</span>
              <input v-model.trim="form.country" autocomplete="country-name" required />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Kreditkarteninformationen</legend>
          <div class="fields">
            <label class="field field-wide">
              <span>Name auf der Karte</span>
              <input v-model.trim="form.cardholder" autocomplete="off" required />
            </label>
            <label class="field field-wide">
              <span>Kartennummer</span>
              <input
                v-model.trim="form.cardNumber"
                type="text"
                inputmode="numeric"
                autocomplete="off"
                maxlength="23"
                pattern="[0-9 ]{12,23}"
                placeholder="Nur Testdaten eingeben"
                required
              />
            </label>
            <label class="field">
              <span>Ablaufdatum (MM/JJ)</span>
              <input
                v-model.trim="form.expiry"
                type="text"
                inputmode="numeric"
                autocomplete="off"
                maxlength="5"
                pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                placeholder="MM/JJ"
                required
              />
            </label>
            <label class="field">
              <span>Prüfnummer (CVC)</span>
              <input
                v-model.trim="form.cvc"
                type="password"
                inputmode="numeric"
                autocomplete="off"
                minlength="3"
                maxlength="4"
                pattern="[0-9]{3,4}"
                required
              />
            </label>
          </div>
        </fieldset>

        <button class="submit-button" type="submit">Bestellen</button>
      </form>

      <aside class="order-summary" aria-labelledby="order-title">
        <h2 id="order-title">Bestellübersicht</h2>
        <p>SPOONBILL</p>
        <dl class="order-totals">
          <div>
            <dt>Produktpreis (inkl. gesetzlicher MwSt.)</dt>
            <dd>79,99 €</dd>
          </div>
          <div>
            <dt>Versandkosten</dt>
            <dd>Kostenlos</dd>
          </div>
          <div class="order-total">
            <dt>Gesamtbetrag</dt>
            <dd>79,99 €</dd>
          </div>
        </dl>
        <p class="shipping-detail">Digitale Zustellung per E-Mail</p>
        <RouterLink class="back-link" to="/store">Zurück zum Store</RouterLink>
      </aside>
    </div>
  </main>
</template>

<style scoped>
.checkout {
  max-width: 64rem;
  margin: 3rem auto;
}

.notice {
  margin: 1.5rem 0;
  padding: 1rem;
  border: 1px solid var(--color-orange);
  border-radius: 0.4rem;
  background: var(--color-background-soft);
  color: var(--color-text);
}

.checkout-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(14rem, 0.65fr);
  align-items: start;
  gap: 2rem;
}

.checkout-form {
  display: grid;
  gap: 1.25rem;
}

fieldset,
.order-summary,
.confirmation {
  min-width: 0;
  padding: 1.25rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background: var(--color-background-soft);
  box-shadow: var(--shadow-card);
}

legend {
  padding: 0 0.4rem;
  font-weight: 700;
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.field {
  display: grid;
  gap: 0.35rem;
}

.field-wide {
  grid-column: 1 / -1;
}

.field input {
  width: 100%;
  min-height: 2.6rem;
  padding: 0.5rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 0.3rem;
  background: var(--color-main);
  color: var(--color-text);
  box-shadow: var(--shadow-control);
  font: inherit;
}

.field input:focus {
  outline: 2px solid var(--color-orange);
  outline-offset: 1px;
}

.submit-button {
  justify-self: start;
  padding: 0.75rem 1.25rem;
  border: 0;
  border-radius: 0.4rem;
  background: var(--color-green);
  color: var(--color-main);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  box-shadow: var(--shadow-control);
}

.submit-button:hover {
  background: var(--color-orange);
  color: var(--color-on-orange);
}

.price {
  margin-top: 1rem;
  font-size: 1.5rem;
  font-weight: 700;
}

.order-totals {
  display: grid;
  gap: 0.75rem;
  margin-top: 1rem;
}

.order-totals > div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
}

.order-totals dd {
  flex: 0 0 auto;
  margin: 0;
}

.order-total {
  padding-top: 0.75rem;
  border-top: 1px solid var(--color-border);
  color: var(--color-green);
  font-weight: 700;
}

.order-total dt,
.order-total dd {
  font-weight: 700;
}

.shipping-detail {
  font-size: 0.9rem;
}

.back-link {
  display: inline-block;
  margin-top: 1rem;
}

.confirmation {
  max-width: 40rem;
}

@media (max-width: 760px) {
  .checkout-layout {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .fields {
    grid-template-columns: 1fr;
  }

  .field-wide {
    grid-column: auto;
  }
}
</style>
