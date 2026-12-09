<template>
  <section class="services-section">
    <div class="services-container">
      <div class="services-header">
        <h1>Unsere Services</h1>
        <h2>Du feierst. Wir übernehmen das Warten</h2>
      </div>
      <div class="services-info">
        <h2>Was bieten wir an?</h2>
        <p>BYEBYELINE bietet einen Warteservice für Konzerte und Events an. Unsere Kunden können einen Jobber buchen,
          der für sie ansteht und ihnen so Zeit und Aufwand erspart. Dadurch können sie ihren Tag flexibler gestalten
          und müssen nicht selbst stundenlang in der Schlange stehen.</p>
        <p>Wir kümmern uns um das Anstehen, damit unsere Kunden sich auf das Event freuen können.</p>
      </div>
      <div class="services-howdoes">
        <h2>Wie funktioniert unser Service?</h2>
        <div class="howdoes-card">
          <h3>01 Event auswählen</h3>
          <p>Wähle das gewünschte Konzert oder Event aus.</p>
        </div>
        <div class="howdoes-card">
          <h3>02 Daten angeben und buchen</h3>
          <p>Gib deine Kontaktdaten an und buche deinen Warteservice.</p>
        </div>
        <div class="howdoes-card">
          <h3>03 Zurücklehnen und genießen</h3>
          <p>Unser Warteservice nimmt dir das Anstehen ab, damit du deine Zeit flexibel nutzen kannst.“</p>
        </div>
      </div>
      <div class="book-service">
        <h2>Bereit für dein nächstes Event?</h2>
        <p>Spare Zeit und überlasse uns das Anstehen.</p>
        <ButtonBookLiner>Jetzt Service buchen</ButtonBookLiner>
      </div>
    </div>
  </section>

  <section class="prices-section">
    <div class="prices-container">
      <div class="prices-header">
        <span class="badge-prices">PREISE & PAKETE</span>
        <h2 class="prices-title">Transparente Preise für dein Event</h2>
        <p class="prices-subtitle">Wähle das passende Zeitpaket für dein Konzert oder Event. Klare Konditionen ohne
          versteckte Gebühren.</p>
      </div>
      <div class="prices-package">
        <div class="package">
          <h2 class="package-title">Quick Spot</h2>
          <span class="duration">Bis zu 2 Stunden</span>
          <p class="package-description">Für kürzere Wartezeiten und entspannten Einlass.</p>
          <span class="price">19,90 € (inkl. MwSt.)</span>
          <h3 class="benefits">Vorteile:</h3>
          <ul class="benefits-list">
            <li class="benefits-item">Verifizierter Jobber vor Ort</li>
            <li class="benefits-item">Pünktliche Platzübergabe am Eingang</li>
            <li class="benefits-item">Kostenlose Stornierung bis 48 Std. vorher</li>
          </ul>
          <ButtonBookLiner class="package-btn">Paket wählen</ButtonBookLiner>
        </div>
        <div class="package">
          <h2 class="package-title">Fan-Pass</h2>
          <span class="duration">Bis zu 5 Stunden</span>
          <p class="package-description">Ideal für gefragte Konzerte und gute Stehplätze.</p>
          <span class="price">39,90 € (inkl. MwSt.)</span>
          <h3 class="benefits">Vorteile:</h3>
          <ul class="benefits-list">
            <li class="benefits-item">Alle Leistungen aus Quick Spot</li>
            <li class="benefits-item">Regelmäßige Status-Updates vor Ort</li>
            <li class="benefits-item">Priorisierte Jobber-Zuweisung</li>
          </ul>
          <ButtonBookLiner class="package-btn">Paket wählen</ButtonBookLiner>
        </div>
        <div class="package">
          <h2 class="package-title">First-Row Pro</h2>
          <span class="duration">Bis zu 9 Stunden</span>
          <p class="package-description">Für große Arena-Konzerte und frühes Anstehen.</p>
          <span class="price">69,90 € (inkl. MwSt.)</span>
          <h3 class="benefits">Vorteile:</h3>
          <ul class="benefits-list">
            <li class="benefits-item">Alle Leistungen aus Fan-Pass</li>
            <li class="benefits-item">Früher Start ab Einlassbereich-Öffnung</li>
            <li class="benefits-item">Abstimmung des genauen Eingangs vorab</li>
          </ul>
          <ButtonBookLiner class="package-btn">Paket wählen</ButtonBookLiner>
        </div>
      </div>
    </div>
  </section>

  <section class="options-section">
    <Services_options />
  </section>
</template>

<script setup lang="ts">
import ButtonBookLiner from '@/components/ButtonBookLiner.vue'
import Services_options from '@/components/services_options.vue';
import '@/assets/main.css'
import { ref, onMounted } from 'vue'
// Reaktive Variablen oder Logik hier einfügen
</script>

<style scoped>
.services-section,
.prices-section,
.options-section {
  background-color: var(--bg-page);
  color: var(--text-primary);
  padding: 4rem 1.5rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.services-section {
  min-height: 100vh;
  padding-bottom: 3rem;
}

.prices-section {
  padding-top: 2rem;
  padding-bottom: 6rem;
}

.services-container,
.prices-container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 4.5rem;
}

.services-header,
.services-info,
.services-howdoes,
.book-service,
.prices-header,
.prices-package {
  width: 100%;
  margin: 0 auto;
}

/* HEADER */
.services-header {
  text-align: center;
  padding-top: 1.5rem;
}

.services-header h1 {
  display: inline-block;
  background-color: var(--icon-lime);
  color: var(--text-primary);
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding: 0.45rem 1rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  margin-bottom: 1.25rem;
}

.services-header h2 {
  font-size: clamp(2.1rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--text-primary);
  margin: 0 auto;
  max-width: 18ch;
}

/* INFO SECTION */
.services-info {
  background-color: var(--bg-page);
  border: 2px solid var(--shadow-brutal);
  border-left: 6px solid var(--accent-purple-deep);
  border-radius: 20px;
  padding: 2.5rem;
  box-shadow: 6px 6px 0px var(--shadow-brutal);
}

.services-info h2 {
  font-size: 1.75rem;
  font-weight: 800;
  margin-top: 0;
  margin-bottom: 1rem;
  color: var(--text-primary);
}

.services-info p {
  color: var(--text-primary);
  font-size: 1.05rem;
  line-height: 1.65;
  max-width: 75ch;
  margin-top: 0;
  margin-bottom: 1rem;
}

.services-info p:last-child {
  margin-bottom: 0;
  color: var(--accent-purple-deep);
  font-weight: 700;
}

/* WIE FUNKTIONIERT ES */
.services-howdoes {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
}

.services-howdoes>h2 {
  grid-column: 1 / -1;
  font-size: 2rem;
  font-weight: 800;
  margin: 0 0 0.5rem;
  text-align: center;
  color: var(--text-primary);
}

.howdoes-card {
  background-color: var(--bg-page);
  border: 2px solid var(--shadow-brutal);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 5px 5px 0px var(--accent-purple-deep);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.howdoes-card:hover {
  transform: translateY(-4px);
  box-shadow: 7px 7px 0px var(--icon-lime);
}

.howdoes-card h3 {
  font-size: 1.2rem;
  font-weight: 800;
  line-height: 1.3;
  color: var(--text-primary);
  margin: 0;
}

.howdoes-card p {
  color: var(--text-secondary);
  font-size: 0.98rem;
  line-height: 1.6;
  margin: 0;
}

/* ENDE */
.book-service {
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  border: 2px solid var(--shadow-brutal);
  border-radius: 24px;
  padding: 3.25rem 2rem;
  text-align: center;
  box-shadow: 8px 8px 0px var(--shadow-brutal);
}

.book-service h2 {
  font-size: clamp(1.75rem, 3.5vw, 2.4rem);
  font-weight: 800;
  margin-top: 0;
  margin-bottom: 0.75rem;
  color: var(--text-on-dark);
}

.book-service p {
  color: var(--text-on-dark);
  font-size: 1.1rem;
  margin-top: 0;
  margin-bottom: 2rem;
}

.book-service :deep(button),
.book-service :deep(a) {
  background-color: var(--icon-lime);
  color: var(--text-primary);
  font-weight: 800;
  padding: 0.95rem 2rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  cursor: pointer;
  transition: transform 0.2s ease;
}

.book-service :deep(button:hover),
.book-service :deep(a:hover) {
  transform: scale(1.03);
}

/* PRICES SECTION */
.prices-container {
  gap: 3rem;
}

.prices-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.badge-prices {
  display: inline-block;
  background-color: var(--icon-lime);
  color: var(--text-primary);
  font-size: 0.85rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding: 0.45rem 1rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
}

.prices-title {
  font-size: clamp(1.9rem, 4vw, 2.8rem);
  font-weight: 800;
  line-height: 1.15;
  color: var(--text-primary);
  margin: 0;
}

.prices-subtitle {
  color: var(--text-secondary);
  font-size: 1.05rem;
  line-height: 1.6;
  max-width: 60ch;
  margin: 0;
}

.prices-package {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  align-items: stretch;
}

.package {
  background-color: var(--bg-page);
  border: 2px solid var(--shadow-brutal);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 6px 6px 0px var(--shadow-brutal);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.package:hover {
  transform: translateY(-4px);
  box-shadow: 8px 8px 0px var(--accent-purple-deep);
}

.package-title {
  font-size: 1.55rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
}

.duration {
  display: inline-block;
  align-self: flex-start;
  background-color: var(--bg-pill);
  color: var(--accent-purple-deep);
  border: 1.5px solid var(--shadow-brutal);
  font-size: 0.85rem;
  font-weight: 800;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
}

.package-description {
  color: var(--text-secondary);
  font-size: 0.98rem;
  line-height: 1.55;
  margin: 0;
}

.price {
  display: block;
  font-size: 1.75rem;
  font-weight: 900;
  color: var(--avatar-ink);
  background-color: var(--icon-lime);
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  padding: 0.65rem 1rem;
  margin: 0.35rem 0;
}

.benefits {
  font-size: 1rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0.25rem 0 0;
}

.benefits-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.benefits-item {
  font-size: 0.95rem;
  color: var(--text-secondary);
  line-height: 1.45;
  padding-left: 1.4rem;
  position: relative;
}

.benefits-item::before {
  content: "✓";
  position: absolute;
  left: 0;
  top: 0;
  color: var(--accent-purple-deep);
  font-weight: 900;
}

.package-btn {
  margin-top: auto;
  padding-top: 0.5rem;
}

/* RESPONSIVE */
@media (max-width: 860px) {

  .services-howdoes,
  .prices-package {
    grid-template-columns: 1fr;
  }

  .services-info,
  .book-service,
  .package {
    padding: 2rem 1.5rem;
  }
}
</style>
