<script setup>

</script>

<template>
  <main>
    <h1 id="page-title" tabindex="-1">SPOONBILL</h1>
    <div class="info-container">
        <div class="purchase-container">
            <figure>
                <img src="@/assets/images/gameCover.png" class="game-cover" alt="Cover des Flugsimulators SPOONBILL">
                <figcaption>Flugzeuge und Hintergrund KI generiert.</figcaption>
            </figure>
            
            <div class="purchase-action">
                <div class="price-block">
                    <p class="price"><strong>79,99 €</strong></p>
                    <p class="price-note">inkl. gesetzlicher MwSt.</p>
                </div>
                <RouterLink class="buy-button" to="/checkout" accesskey="a">Kaufen</RouterLink>
            </div>
            <p class="shipping-note">Versandkostenfrei – digitale Zustellung per E-Mail</p>
        </div>
        <div class="game-description">
            <h2>Erlebe die GLV-38 Spoonbill hautnah!</h2>
            <p>In diesem Simulator bekommst du den Nervenkitzel eines Einsatzes in einem modernen Überschall-Jagdbomber zu spüren!</p>
            <p>Die Spoonbill ist ein Jagdbomber mit einem sehr markanten System für elektronische Kriegsführung, das in der Nase verbaut ist. Der Spitzname "Spoonbill" leitet sich vom gleichnamigen Vogel (dt. Löffler) ab, dessen Schnabelspitze der Nase des Fliegers ähnelt. </p>
            <figure class="spoonbill-figure">
                <img class="spoonbill-photo" src="@/assets/images/spoonbill.jpg" alt="Bild eines Löfflers">
                <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:African_Spoonbill-001.jpg" lang="en">African Spoonbill-001</a>
                    von Leo za1, via Wikimedia Commons, lizenziert unter
                    <a class="link" rel="license" href="https://creativecommons.org/licenses/by-sa/3.0/deed.de" lang="en">CC BY-SA 3.0 Unported</a>.
                </figcaption>
            </figure>
            <section class="technical-details" aria-labelledby="technical-details-title">
                <h3 id="technical-details-title">Technische Details</h3>
                <div class="table-wrapper" role="region" aria-label="Technische Details – horizontal scrollbarer Bereich" tabindex="0">
                    <table class="data-table">
                        <caption>Technische Daten</caption>
                        <thead>
                            <tr>
                                <th scope="col">Merkmal</th>
                                <th scope="col">Angabe</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr><td>Typ</td><td>Jagdbomber</td></tr>
                            <tr><td>Länge</td><td>19,43m</td></tr>
                            <tr><td>Spannweite</td><td>13,05m</td></tr>
                            <tr><td>Gewicht</td><td>14.379kg (leer), 36.741kg (max)</td></tr>
                            <tr><td>Höchstgeschwindigkeit</td><td>Mach 2.8 auf optimaler Höhe</td></tr>
                            <tr><td>Dienstgipfelhöhe</td><td>19.720m</td></tr>
                            <tr><td>Reichweite</td><td>2000km (ohne Zusatztanks), 4500km (mit Abwurftanks)</td></tr>
                        </tbody>
                    </table>
                </div>
            </section>
            <section class="weapon-section" aria-labelledby="weapon-title">
                <h3 id="weapon-title">Bewaffnung</h3>
                <p>Die folgende Bewaffnung wird durch fiktive Waffensysteme simuliert:</p>
                <ul>
                    <li>30-mm-Bordkanone</li>
                    <li>Luft-Luft-Raketen mit Infrarotsuchkopf</li>
                    <li>Luft-Luft-Raketen mit aktiver Radarzielsuche</li>
                    <li>Anti-Radar-Raketen</li>
                    <li>Freifallbomben</li>
                    <li>Präzisionsgelenkte Bomben</li>
                    <li>Luft-Boden-Marschflugkörper</li>
                    <li>Streumunition</li>
                </ul>
                <p><RouterLink class="link" :to="{ name: 'about', hash: '#weapon-table' }">Diese Bewaffnung sollte die reale Spoonbill, laut den Plänen, mit sich führen.</RouterLink></p>
            </section>
            <section class="technical-details" aria-labelledby="sensor-title">
                <h3 id="sensor-title">Sensoren und Selbstverteidigungssysteme</h3>
                <ul>
                    <li><abbr title="Active Electronically Scanned Array" lang="en">AESA</abbr>-Radarsystem</li>
                    <li>Zielbehälter</li>
                    <li>Infrarotzielsystem</li>
                    <li>Laserwarnsystem</li>
                    <li>Raketenwarnsystem</li>
                    <li>Radarwarnsystem</li>
                    <li>Schleppstörsender</li>
                    <li>Radarstörsystem</li>
                    <li>Täuschkörperwerfer</li>
                </ul>
            </section>
            <section class="simulation-details" aria-labelledby="simulation-title">
                <h3 id="simulation-title">Hauptmerkmale der Simulation: </h3>
                <ul>
                    <li>Vollständige (<span lang="en">full-fidelity</span>) Simulation des Cockpits der GLV-38 (sämtliche Knöpfe, Hebel, Displays, Instrumente, etc. sind interaktiv).</li>
                    <li>Detaillierte Simulation von (Flug)verhalten, Bewaffnung, Radar und elektronischer Kriegsführung aller simulierten Luft-, Land- und Seeeinheiten.</li>
                    <li>Detaillierte Karte des Baltikums inkl. Südfinnland und den Oblasten Leningrad und Pskow (ca. 475.000km²).</li>
                    <li>Dynamische Kampagne mit sich entwickelnden Frontlinien, Lagerbeständen, usw.</li>
                    <li><span lang="en">COOP</span> Mehrspieler, sowohl als <span lang="en">Co-Pilot</span>/<abbr title="Waffensystemoffizier">WSO</abbr> als auch in getrennten Flugzeugen als <span lang="en">Wingman/Wingwoman</span>. </li>
                    <li>Gratis enthalten: Ausführliches digitales Handbuch sowohl zur Simulation an sich als auch zur GLV-38.</li>
                </ul>
            </section>
        </div>

    </div>
  </main>
</template>

<style scoped>
main > h1 {
    margin-bottom: 1rem;
}

.purchase-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
    flex: 0 1 16rem;
}

.price {
    font-size: 2rem;
}

.price-block {
    display: grid;
    gap: 0.1rem;
}

.price-note {
    font-size: 0.85rem;
    line-height: 1.3;
}

.shipping-note {
    color: var(--color-green);
    font-size: 0.9rem;
    font-weight: 600;
}

.purchase-action {
    display: flex;
    align-items: center;
    gap: 1rem;
}

.buy-button {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    border-radius: 0.4rem;
    background: var(--color-green);
    color: var(--color-main);
    font-weight: 700;
    box-shadow: var(--shadow-control);
}

.buy-button:hover {
    background: var(--color-orange);
    color: var(--color-on-orange);
}

.buy-button:focus-visible {
    outline: 2px solid var(--color-main);
    outline-offset: 0;
    box-shadow: 0 0 0 4px var(--color-on-orange);
}

.buy-button:hover:focus-visible {
    outline-color: var(--color-on-orange);
    box-shadow: 0 0 0 4px var(--color-main);
}

.info-container{
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 1.5rem;
}

.info-container img {
    display: block;
    max-width: 100%;
    height: auto;
}

.game-cover {
    width: 100%;
    max-width: 22rem;
    box-shadow: var(--shadow-media);
}

.game-description {
    flex: 1 1 20rem;
    min-width: 0;
}

.spoonbill-figure {
    margin: 1rem 0;
}

.spoonbill-photo {
    width: 40%;
    max-width: 20rem;
    margin-inline: auto;
}

.spoonbill-figure figcaption {
    margin-top: 0.5rem;
    text-align: center;
    font-size: 0.875rem;
}

.technical-details {
    margin-block: 1.5rem;
}

.technical-details h3 {
    margin-bottom: 0.5rem;
}

.data-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.table-wrapper {
    overflow-x: auto;
}

.table-wrapper:focus-visible {
    outline-offset: 3px;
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

@media (max-width: 600px) {
    .purchase-container {
        flex: 1 1 100%;
    }

    .game-cover {
        margin-inline: auto;
    }
}

@media (min-width: 761px) and (min-height: 640px) {
    .purchase-container {
        position: sticky;
        top: 1rem;
        align-self: flex-start;
    }
}
</style>
