<script setup lang="ts">
import Brand from '@/components/Brand.vue';
import imageBrand from '@/assets/images/Logo.svg';
import colorBrand from '@/assets/images/colourBrand.png'
const GLAVICK_DESCRIPTION = {
  "brand-name": "Glavick",
  "brandType": "Wortmarke",
  "description": "Der Name Glavick geht auf den Namen des Gründers \"Heinrich Glavick\", der 1997 die Firma in Linz gründete, zurück.",
  "niceClasses": [
      {number: 9, justification: "\"Glavick\" wird als Marke für Computersoftware angemeldet, da Glavick einen Flugsimulator vertreibt."},
      {number: 41, justification: "\"Glavick\" wird als Marke für Bereitstellung von Online-Spielen angemeldet, da Glavick Server für den Mehrspielermodus des Simulators bereitstellt."},
  ]
}

const LOGO_DESCRIPTION = {
  brandType: "Bildmarke",
  brandImage: imageBrand,
  brandImageAlt: "Glavick-Logo",
  niceClasses: [
    { number: 9, justification: "Das Glavick-Logo wird als Marke für Computersoftware angemeldet, da das Logo sowohl auf der Website verwendet wird als auch beim Spielstart aufscheint" }
  ]
}

const COLOUR_DESCRIPTION = {
  brandType: "Farbmarke",
  brandImage: colorBrand,
  brandImageAlt: "Glavick-Farbkombination",
  description: "Die Farbkombination besteht aus ca. 51.5% RAL 9016 (Verkehrsweiß), 31% RAL 2026 (Opalgrün) und 17.5% RAL 2008 (Hellrotorange). Die Verhältnisse leiten sich aus dem Logo ab.",
  niceClasses: [
    { number: 9, justification: "Die Farbkombination wird als Marke für Computersoftware angemeldet, da sie in der Homepage und Werbematerial eingesetzt wird." }
  ]
}
</script>

<template>
  <main class="about">
    <h1 id="page-title" tabindex="-1">Über uns</h1>
    <p>Die Firma Glavick wurde 1997 als Rüstungsunternehmen gegründet. Ziel war es eine unabhängige, einheimische Produktion von fortschrittlichen Kampfflugzeugen aller Art aufzubauen.</p>
    <p>Im Jahr 2008 mussten wir uns jedoch umorientieren, da keines unsere Flugzeuge jemals einen Produktionsauftrag erhielt. Da aber noch sämtliche Pläne existierten wollten wir unsere "Papierflieger" trotzdem realisieren. So kam es dazu, dass unser (ehemaliger) Projektleiter kurzerhand in seiner Freizeit einen Prototypen eines Flugsimulators der GLV-38 Spoonbill programmierte, was uns dazu brachte Glavick in ein Spielestudio zu rebranden.</p>
    <div class="brand-container">
      <Brand v-bind="GLAVICK_DESCRIPTION"/>
      <Brand v-bind="LOGO_DESCRIPTION">
        <template #description>Das Glavick-Logo stellt einen weißen Vogel mit opalgrünen Schwingen auf einem orangen Ring dar. Der weiße Vogel steht für die Flieger die niemals das weiße Papier der Pläne verlassen haben. Die gesamte Form des Vogels sollte in <abbr lang="en" title="Head-up Display">HUD</abbr>s von Glavick Flugzeugen den <span lang="en">Velocity Vector</span> darstellen, das opalgrün ist an der Farbe der <abbr lang="en" title="Head-up Display">HUD</abbr>-Symbole angelehnt. </template>
      </Brand>
      <Brand v-bind="COLOUR_DESCRIPTION" />
    </div>
    <section class="planning-details" aria-labelledby="planning-details-title">
      <h2 id="planning-details-title">Planungsdetails der GLV-38 Spoonbill</h2>
      <section class="weapon-section" aria-labelledby="weapon-table">
        <h3 id="weapon-table" tabindex="-1">Bewaffnung</h3>
      <div class="table-wrapper" role="region" aria-label="Waffentabelle – horizontal scrollbarer Bereich" tabindex="0">
        <table class="data-table">
          <caption>Die Spoonbill sollte, laut den Plänen, folgende Bewaffnung mit sich führen. Diese Auflistung dient lediglich der historischen Dokumentation und ist in keiner Form Teil des Produkts.</caption>
          <thead>
            <tr>
              <th scope="col">Waffengattung</th>
              <th scope="col">Typ</th>
              <th scope="col">Foto</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>30mm Bordkanone</td>
              <td><abbr lang="fr" title="Groupement industriel des armements terrestres">GIAT</abbr>-30-M791</td>
              <td>
                <figure class="weapon-photo-figure">
                  <img class="weapon-photo" src="@/assets/images/weapons/giat-30-m791.jpg" alt="30-mm-GIAT-30-Kanone für eine Dassault Rafale, ausgestellt" loading="lazy" decoding="async">
                  <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:DEFA_791_cannon_for_the_Dassault_Rafale_fighter.jpg" lang="en">DEFA 791 cannon for the Dassault Rafale fighter</a>
                    von David Monniaux, via Wikimedia Commons, lizenziert unter
                    <a class="link" rel="license" href="https://creativecommons.org/licenses/by-sa/3.0/deed.de" lang="en">CC BY-SA 3.0 Unported</a>.
                  </figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>Luft-Luft-Rakete mit Infrarotsuchkopf</td>
              <td><abbr lang="en" title="Infrared Imaging System – Tail/Thrust vector-controlled">IRIS-T</abbr></td>
              <td>
                <figure class="weapon-photo-figure">
                  <img class="weapon-photo" src="@/assets/images/weapons/iris-t.JPG" alt="IRIS-T-Lenkflugkörper bei einer Ausstellung vor einem Eurofighter" loading="lazy" decoding="async">
                  <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:IRIS-T_expo_front.JPG" lang="en">IRIS-T expo front</a>
                    von HaraF, via Wikimedia Commons, lizenziert unter
                    <a class="link" rel="license" href="https://creativecommons.org/licenses/by-sa/3.0/deed.de" lang="en">CC BY-SA 3.0 Unported</a>.
                  </figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>Luft-Luft-Rakete mit aktiver Radarzielsuche</td>
              <td><span lang="en">Meteor</span></td>
              <td>
                <figure class="weapon-photo-figure">
                  <img class="weapon-photo" src="@/assets/images/weapons/meteor.JPG" alt="Meteor-Luft-Luft-Lenkflugkörper als inertes Ausstellungsstück" loading="lazy" decoding="async">
                  <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:ILA_2008_PD_446.JPG" lang="en">ILA 2008 PD 446</a>
                    von ILA-boy, via Wikimedia Commons, gemeinfrei (Public Domain).
                  </figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>Anti-Radar-Rakete</td>
              <td><abbr lang="en" title="Air-Launched Anti-Radiation Missile">ALARM</abbr></td>
              <td>
                <figure class="weapon-photo-figure">
                  <img class="weapon-photo" src="@/assets/images/weapons/alarm.jpg" alt="ALARM-Anti-Radar-Rakete im RAF Museum Hendon" loading="lazy" decoding="async">
                  <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:ALARM-Hendon.jpg" lang="en">ALARM-Hendon</a>
                    von Corrado Baldassi, via Wikimedia Commons, lizenziert unter
                    <a class="link" rel="license" href="https://creativecommons.org/licenses/by-sa/3.0/deed.de" lang="en">CC BY-SA 3.0 Unported</a>.
                  </figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>Freifallbomben</td>
              <td colspan="2">
                <abbr lang="en" title="Mark">Mk</abbr> 82,
                <abbr lang="en" title="Mark">Mk</abbr> 83,
                <abbr lang="en" title="Mark">Mk</abbr> 84
                in gebremsten und ungebremsten Ausführungen.
              </td>
            </tr>
            <tr>
              <td>Präzisionsgelenkte Bomben</td>
              <td colspan="2">
                <abbr lang="en" title="Laser Joint Direct Attack Munition">LJDAM</abbr>,
                <abbr lang="en" title="Joint Direct Attack Munition">JDAM</abbr>
              </td>
            </tr>
            <tr>
              <td>Luft-Boden-Marschflugkörper</td>
              <td>Taurus</td>
              <td>
                <figure class="weapon-photo-figure">
                  <img class="weapon-photo" src="@/assets/images/weapons/taurus.JPG" alt="Taurus-Marschflugkörper auf der ILA 2006" loading="lazy" decoding="async">
                  <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:Taurus_ILA2006.JPG" lang="en">Taurus ILA2006</a>
                    von axesofevil2000, via Wikimedia Commons, gemeinfrei (Public Domain).
                  </figcaption>
                </figure>
              </td>
            </tr>
            <tr>
              <td>Streumunition</td>
              <td>
                <abbr lang="en" title="Cluster Bomb Unit">CBU</abbr>-105
                <abbr lang="en" title="Wind-Corrected Munitions Dispenser">WCMD</abbr>
              </td>
              <td>
                <figure class="weapon-photo-figure">
                  <img class="weapon-photo" src="@/assets/images/weapons/cbu-105.jpg" alt="CBU-105-Streubombe an einem Messestand auf der Singapore Airshow" loading="lazy" decoding="async">
                  <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:CBU-105_SFW.jpg" lang="en">CBU-105 SFW</a>
                    von Texcoco, via Wikimedia Commons, gemeinfrei (Public Domain).
                  </figcaption>
                </figure>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="weapon-note">
        <h4 id="weapon-note-title">Anmerkung</h4>
        <p>Anmerkung: Die hier genannten Typen gehören den jeweiligen Herstellern, die in keinster Weise eine Verbindung zu der Glavick GmbH pflegen. SPOONBILL</p>
      </div>
      </section>
    </section>
  </main>
</template>


<style scoped>
.brand-container{
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}

.planning-details {
  margin-block: 1.5rem;
}

.planning-details > h2 {
  margin-bottom: 0.5rem;
}

.weapon-section {
  margin-block: 1.5rem;
}

.weapon-section h3 {
  margin-bottom: 0.5rem;
}

.weapon-note {
  margin-top: 1rem;
}

.weapon-note h4 {
  margin-bottom: 0.5rem;
}

.table-wrapper {
  overflow-x: auto;
}

.table-wrapper:focus-visible {
  outline-offset: 3px;
}

.data-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.data-table caption {
  margin-bottom: 0.5rem;
  text-align: left;
}

.data-table th,
.data-table td {
  padding: 0.65rem 0.75rem;
  border: 1px solid var(--color-border);
}

.data-table th {
  background: var(--color-surface-raised);
  color: var(--color-heading);
}

.weapon-photo-figure {
  display: grid;
  gap: 0.35rem;
  margin: 0;
}

.weapon-photo {
  display: block;
  width: min(100%, 16rem);
  height: auto;
}

.weapon-photo-figure figcaption {
  max-width: 24rem;
  font-size: 0.8rem;
  line-height: 1.4;
}
</style>

