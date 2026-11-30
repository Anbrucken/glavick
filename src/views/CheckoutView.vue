<script setup>
import { nextTick, reactive, ref } from 'vue'

const submitted = ref(false)
const reviewing = ref(false)
const nameInput = ref(null)
const reviewTitle = ref(null)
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

async function reviewOrder() {
  reviewing.value = true
  await nextTick()
  reviewTitle.value?.focus()
}

async function editOrder() {
  reviewing.value = false
  await nextTick()
  nameInput.value?.focus()
}

function submitDemoOrder() {
  form.cardholder = ''
  form.cardNumber = ''
  form.expiry = ''
  form.cvc = ''
  reviewing.value = false
  submitted.value = true
}
</script>

<template>
  <main class="checkout">
    <h1 id="page-title" tabindex="-1">Dein Einkauf</h1>

    <div v-if="submitted" class="confirmation" role="status">
      <h2>Bestellt</h2>
      <p>Deine Bestellung wurde bestätigt. Weitere Informationen  sollten innerhalb  der nächsten 24 Stunden per E-Mail an {{ form.email }} folgen.</p>
      <RouterLink class="back-link" to="/store">Zurück zum Store</RouterLink>
    </div>

    <div v-else class="checkout-layout">
      <form v-if="!reviewing" class="checkout-form" @submit.prevent="reviewOrder">
        <fieldset>
          <legend>Kontaktdaten</legend>
          <div class="fields">
            <label class="field">
              <span>Name</span>
              <input ref="nameInput" v-model.trim="form.name" autocomplete="name" required />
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
              <input v-model.trim="form.street" autocomplete="billing street-address" required />
            </label>
            <label class="field">
              <span>Postleitzahl</span>
              <input v-model.trim="form.postalCode" autocomplete="billing postal-code" required />
            </label>
            <label class="field">
              <span>Ort</span>
              <input v-model.trim="form.city" autocomplete="billing address-level2" required />
            </label>
            <label class="field field-wide">
              <span>Land</span>
              <input v-model.trim="form.country" autocomplete="billing country-name" required />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend>Kreditkarteninformationen</legend>
          <div class="fields">
            <label class="field field-wide">
              <span>Name auf der Karte</span>
              <input v-model.trim="form.cardholder" autocomplete="cc-name" required />
            </label>
            <div class="field field-wide">
              <label for="card-number">Kartennummer</label>
              <input
                id="card-number"
                v-model.trim="form.cardNumber"
                type="text"
                inputmode="numeric"
                autocomplete="cc-number"
                maxlength="23"
                pattern="([0-9] ?){12,19}"
                placeholder="1234 5678 9012 3456"
                title="Geben Sie 12 bis 19 Ziffern ein; Leerzeichen sind optional."
                aria-describedby="card-number-hint"
                required
              />
              <span class="field-hint" id="card-number-hint">12 bis 19 Ziffern; Leerzeichen sind optional.</span>
            </div>
            <div class="field">
              <label for="expiry">Ablaufdatum (MM/JJ)</label>
              <input
                id="expiry"
                v-model.trim="form.expiry"
                type="text"
                inputmode="numeric"
                autocomplete="cc-exp"
                maxlength="5"
                pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                placeholder="MM/JJ"
                title="Verwenden Sie das Format MM/JJ, zum Beispiel 08/29."
                aria-describedby="expiry-hint"
                required
              />
              <span class="field-hint" id="expiry-hint">Monat/Jahr, zum Beispiel 08/29.</span>
            </div>
            <div class="field">
              <label for="cvc">Prüfnummer (CVC)</label>
              <input
                id="cvc"
                v-model.trim="form.cvc"
                type="password"
                inputmode="numeric"
                autocomplete="cc-csc"
                minlength="3"
                maxlength="4"
                pattern="[0-9]{3,4}"
                title="Geben Sie 3 bis 4 Ziffern ein."
                aria-describedby="cvc-hint"
                required
              />
              <span class="field-hint" id="cvc-hint">3 bis 4 Ziffern.</span>
            </div>
          </div>
        </fieldset>

        <button class="submit-button" type="submit">Bestellung überprüfen</button>
      </form>

      <section v-else class="checkout-review" aria-labelledby="review-title">
        <h2 id="review-title" ref="reviewTitle" tabindex="-1">Bestellung überprüfen</h2>
        <p role="status">Prüfe deine Angaben vor dem Bestellen. Du kannst sie noch bearbeiten.</p>
        <dl class="review-details">
          <div>
            <dt>Name</dt>
            <dd>{{ form.name }}</dd>
          </div>
          <div>
            <dt>E-Mail</dt>
            <dd>{{ form.email }}</dd>
          </div>
          <div>
            <dt>Rechnungsadresse</dt>
            <dd>{{ form.street }}, {{ form.postalCode }} {{ form.city }}, {{ form.country }}</dd>
          </div>
          <div>
            <dt>Name auf der Karte</dt>
            <dd>{{ form.cardholder }}</dd>
          </div>
          <div>
            <dt>Kartennummer</dt>
            <dd>Endet auf {{ form.cardNumber.replace(/\D/g, '').slice(-4) }}</dd>
          </div>
          <div>
            <dt>Ablaufdatum</dt>
            <dd>{{ form.expiry }}</dd>
          </div>
        </dl>
        <p class="processing-information">
          Informationen zur Verarbeitung Ihrer personenbezogenen Daten finden Sie in unserer <RouterLink to="/privacy-policy">Datenschutzerklärung</RouterLink>.
        </p>
        <form class="review-actions" @submit.prevent="submitDemoOrder">
          <button class="edit-button" type="button" @click="editOrder">Zurück und bearbeiten</button>
          <button class="submit-button" type="submit" accesskey="t">Bestellen</button>
          <div class="license-acceptance">
            <input id="license-acceptance" type="checkbox" required />
            <label for="license-acceptance">Ich habe die Lizenz gelesen und akzeptiere sie.</label>
            <RouterLink to="/license">Lizenzbedingungen ansehen</RouterLink>
          </div>
        </form>
      </section>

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
.checkout-review,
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

.field-hint {
  font-size: 0.875rem;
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

.field input:focus-visible {
  outline: 2px solid var(--color-main);
  outline-offset: 0;
  box-shadow: 0 0 0 4px var(--color-on-orange);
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

.submit-button:focus-visible {
  outline: 2px solid var(--color-main);
  outline-offset: 0;
  box-shadow: 0 0 0 4px var(--color-on-orange);
}

.submit-button:hover {
  background: var(--color-orange);
  color: var(--color-on-orange);
}

.submit-button:hover:focus-visible {
  outline-color: var(--color-on-orange);
  box-shadow: 0 0 0 4px var(--color-main);
}

.edit-button {
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-green);
  border-radius: 0.4rem;
  background: var(--color-main);
  color: var(--color-green);
  font: inherit;
  cursor: pointer;
  box-shadow: var(--shadow-control);
}

.edit-button:focus-visible {
  outline: 2px solid var(--color-main);
  outline-offset: 0;
  box-shadow: 0 0 0 4px var(--color-on-orange);
}

.review-details {
  display: grid;
  gap: 0.75rem;
  margin: 1rem 0;
}

.review-details > div {
  display: grid;
  gap: 0.15rem;
}

.review-details dd {
  margin: 0;
}

.review-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 0.75rem;
}

.license-acceptance {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: start;
  gap: 0.25rem 0.5rem;
  flex: 1 0 100%;
}

.license-acceptance input {
  margin-top: 0.4rem;
}

.license-acceptance a {
  grid-column: 2;
}

.processing-information {
  margin: 1rem 0;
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

@media (max-width: 600px) {
  .checkout {
    margin: 2rem auto;
  }

  fieldset,
  .order-summary,
  .checkout-review,
  .confirmation {
    padding: 1rem;
  }

  .fields {
    grid-template-columns: 1fr;
  }

  .field-wide {
    grid-column: auto;
  }
}
</style>
