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
            <p>Die Spoonbill ist ein Jagdbomber mit einem sehr markanten System für elektronische Kriegsführung, das in der Nase verbaut ist. Der Spitzname "Spoonbill" leitet sich vom gleichnamigen Vogel (dt. Löffler) ab, dessen Schnabelspitze der Nase des Fliegers ähnelt. </p>
            <figure class="spoonbill-figure">
                <img class="spoonbill-photo" src="@/assets/images/spoonbill.jpg" alt="Bild eines Löfflers">
                <figcaption>
                    <a class="link" href="https://commons.wikimedia.org/wiki/File:African_Spoonbill-001.jpg" lang="en">African Spoonbill-001</a>
                    von Leo za1, via Wikimedia Commons, lizenziert unter
                    <a class="link" rel="license" href="https://creativecommons.org/licenses/by-sa/3.0/deed.de" lang="en">CC BY-SA 3.0 Unported</a>.
                </figcaption>
            </figure>
            <section class="weapon-section" aria-labelledby="weapon-title">
                <h3 id="weapon-title">Waffengattungen der Spoonbill</h3>
                <div class="weapon-table-wrapper" role="region" aria-label="Waffentabelle – horizontal scrollbarer Bereich" tabindex="0">
                <table class="weapon-table">
                    <caption>Übersicht der Waffengattungen</caption>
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
                        <tr>
                            <td colspan="3">Anmerkung: Aufgrund fehlender Lizenzen können einige der hier genannten Typen nicht unter ihrem realen Namen und Aussehen in der Simulation erscheinen. Werden aber durch fiktive Varianten so nah wie möglich angenähert.</td>
                        </tr>
                    </tbody>
                </table>
                </div>
            </section>
            <p>Hauptmerkmale der Simulation: </p>
            <ul>
                <li>Vollständige (<span lang="en">full-fidelity</span>) Simulation des Cockpits der GLV-38 (sämtliche Knöpfe, Hebel, Displays, Instrumente, etc. sind interaktiv)</li>
                <li>Detaillierte Simulation von (Flug)verhalten, Bewaffnung, Radar und elektronischer Kriegsführung aller simulierten Luft-, Land- und Seeeinheiten</li>
                <li>Detaillierte Karte des Baltikums inkl. Südfinnland und Oblast Leningrad.</li>
                <li>Dynamische Kampagne mit sich entwickelnden Frontlinien, Lagerbeständen, usw.</li>
                <li><span lang="en">COOP</span> Mehrspieler, sowohl als <span lang="en">Co-Pilot</span>/<abbr title="Waffensystemoffizier">WSO</abbr> als auch in getrennten Flugzeugen als <span lang="en">Wingman/Wingwoman</span> </li>
                <li>Gratis enthalten: Ausführliches digitales Handbuch sowohl zur Simulation an sich als auch zur GLV-38</li>
            </ul>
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

.weapon-section {
    margin-block: 1.5rem;
}

.weapon-section h3 {
    margin-bottom: 0.5rem;
}

.weapon-table {
    width: 100%;
    border-collapse: collapse;
    text-align: left;
}

.weapon-table-wrapper {
    overflow-x: auto;
}

.weapon-table-wrapper:focus-visible {
    outline-offset: 3px;
}

.weapon-table caption {
    margin-bottom: 0.5rem;
    text-align: left;
}

.weapon-table th,
.weapon-table td {
    padding: 0.65rem 0.75rem;
    border: 1px solid var(--color-border);
}

.weapon-table th {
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
