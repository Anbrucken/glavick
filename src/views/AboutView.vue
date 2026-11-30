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
  </main>
</template>


<style scoped>
.brand-container{
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-top: 1rem;
}
</style>

