<script setup>

</script>

<template>
  <main>
    <h1>SPOONBILL</h1>
    <div class="info-container">
        <div class="purchase-container">
            <figure>
                <img src="@/assets/images/gameCover.png" class="game-cover" alt="Game Cover" lang="en">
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
            <h2>Erlebe die GLV-38 Spoonbill!</h2>
            <p>In dieser hautnahen Simulation der GLV-38 Spoonbill [yappen]</p>
            <p>Die Spoonbill ist ein Jagdbomber mit einem sehr markanten System für elektronische Kriegsführung, das in der Nase verbaut ist. Der Spitzname "Spoonbill" leitet sich vom gleichnamigen Vogel (dt. Löffler) ab, dessen Schnabel der Nase des Fliegers ähnelt. </p>
            <figure class="spoonbill-figure">
                <img class="spoonbill-photo" src="@/assets/images/spoonbill.jpg" alt="Bild eines Löfflers">
                <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:African_Spoonbill-001.jpg" lang="en">African Spoonbill-001</a>
                    von Leo za1, via Wikimedia Commons, lizenziert unter
                    <a class="link" rel="license" href="https://creativecommons.org/licenses/by-sa/3.0/deed.de" lang="en">CC BY-SA 3.0 Unported</a>.
                </figcaption>
            </figure>
            <p>Hauptmerkmale der Simulation: </p>
            <ul>
                <li>Vollständige (<span lang="en">full-fidelity</span>) Simulation des Cockpits der GLV-38 (sämtliche Knöpfe, Hebel, Displays, Instrumente, etc. sind interaktiv)</li>
                <li>Detaillierte Simulation von (Flug)verhalten, Bewaffnung, Radar und elektronischer Kriegsführung aller simulierten Luft-, Land- und Seeeinheiten</li>
                <li>Dynamische Kampagne mit sich entwickelnden Frontlinien, Lagerbeständen, usw.</li>
                <li><span lang="en">COOP</span> Mehrspieler, sowohl als <span lang="en">Co-Pilot</span>/<abbr title="Waffensystemoffizier">WSO</abbr> als auch in getrennten Flugzeugen als <span lang="en">Wingman/Wingwoman</span> </li>
                <li>Ausführliches digitales Handbuch sowohl zur Simulation an sich als auch zur GLV-38</li>
            </ul>
        </div>

    </div>
  </main>
</template>

<style scoped>


h2{
    font-weight: bold;
}
main > h1 {
    margin-bottom: 1rem;
}

.purchase-container {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
}

.price{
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

.purchase-container {
    flex: 0 1 16rem;
}



@media (max-width: 600px) {
    .purchase-container {
        flex: 1 1 100%;
    }

    .game-cover {
        margin-inline: auto;
    }
}
</style>
