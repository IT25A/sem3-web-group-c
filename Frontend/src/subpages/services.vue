<template>
  <section class="services-section">
    <div class="services-container">
      <div class="services-header">
        <span class="services-kicker">Unsere Services</span>
        <h1>Du feierst. Wir übernehmen das Warten</h1>
      </div>

      <div class="services-info">
        <h2>Was bieten wir an?</h2>
        <p>
          BYEBYELINE bietet einen Warteservice für Konzerte und Events an.
          Unsere Kunden können einen Jobber buchen, der für sie ansteht und
          ihnen so Zeit und Aufwand erspart. Dadurch können sie ihren Tag
          flexibler gestalten und müssen nicht selbst stundenlang in der
          Schlange stehen.
        </p>
        <p>
          Wir kümmern uns um das Anstehen, damit unsere Kunden sich auf das
          Event freuen können.
        </p>
      </div>

      <div class="services-howdoes">
        <h2>Wie funktioniert unser Service?</h2>

        <div class="howdoes-steps">
          <div class="howdoes-card step-0">
            <div class="step-top">
              <span class="step-num">01</span>
              <span class="step-tag">Auswahl</span>
            </div>
            <h3>Event auswählen</h3>
            <p>Wähle das gewünschte Konzert oder Event aus.</p>
          </div>

          <div class="howdoes-card step-1">
            <div class="step-top">
              <span class="step-num">02</span>
              <span class="step-tag">Buchung</span>
            </div>
            <h3>Daten angeben und buchen</h3>
            <p>Gib deine Kontaktdaten an und buche deinen Warteservice.</p>
          </div>

          <div class="howdoes-card step-2">
            <div class="step-top">
              <span class="step-num">03</span>
              <span class="step-tag">Übergabe</span>
            </div>
            <h3>Zurücklehnen und genießen</h3>
            <p>
              Unser Warteservice nimmt dir das Anstehen ab, damit du deine Zeit
              flexibel nutzen kannst.
            </p>
          </div>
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
        <p class="prices-subtitle">
          Wähle das passende Zeitpaket für dein Konzert oder Event. Klare
          Konditionen ohne versteckte Gebühren.
        </p>
      </div>

      <div class="prices-package">
        <div
          v-for="pkg in packages"
          :key="pkg.id"
          class="package"
          :class="{ featured: pkg.featured }"
        >
          <h2 class="package-title">{{ pkg.title }}</h2>
          <span class="duration">{{ pkg.durationLabel }}</span>
          <p class="package-description">{{ pkg.description }}</p>
          <span class="price">{{ pkg.priceLabel }}</span>
          <h3 class="benefits">Vorteile:</h3>
          <ul class="benefits-list">
            <li
              v-for="benefit in pkg.benefits"
              :key="benefit"
              class="benefits-item"
            >
              {{ benefit }}
            </li>
          </ul>
          <ButtonBookLiner class="package-btn" @click="selectPackage(pkg)">
            Paket wählen
          </ButtonBookLiner>
        </div>
      </div>
    </div>
  </section>

  <section class="options-section">
    <Services_options />
  </section>
</template>

<script setup lang="ts">
import ButtonBookLiner from "@/components/ButtonBookLiner.vue";
import Services_options from "@/components/services_options.vue";

interface ServicePackage {
  id: string;
  title: string;
  durationLabel: string;
  durationHours: number;
  description: string;
  priceLabel: string;
  offeredPrice: number;
  featured?: boolean;
  benefits: string[];
}

const packages: ServicePackage[] = [
  {
    id: "quick-spot",
    title: "Quick Spot",
    durationLabel: "Bis zu 2 Stunden",
    durationHours: 2,
    description: "Für kürzere Wartezeiten und entspannten Einlass.",
    priceLabel: "19,90 € (inkl. MwSt.)",
    offeredPrice: 19.9,
    benefits: [
      "Verifizierter Jobber vor Ort",
      "Pünktliche Platzübergabe am Eingang",
      "Kostenlose Stornierung bis 48 Std. vorher",
    ],
  },
  {
    id: "fan-pass",
    title: "Fan-Pass",
    durationLabel: "Bis zu 5 Stunden",
    durationHours: 5,
    description: "Ideal für gefragte Konzerte und gute Stehplätze.",
    priceLabel: "39,90 € (inkl. MwSt.)",
    offeredPrice: 39.9,
    featured: true,
    benefits: [
      "Alle Leistungen aus Quick Spot",
      "Regelmäßige Status-Updates vor Ort",
      "Priorisierte Jobber-Zuweisung",
    ],
  },
  {
    id: "first-row-pro",
    title: "First-Row Pro",
    durationLabel: "Bis zu 9 Stunden",
    durationHours: 9,
    description: "Für große Arena-Konzerte und frühes Anstehen.",
    priceLabel: "69,90 € (inkl. MwSt.)",
    offeredPrice: 69.9,
    benefits: [
      "Alle Leistungen aus Fan-Pass",
      "Früher Start ab Einlassbereich-Öffnung",
      "Abstimmung des genauen Eingangs vorab",
    ],
  },
];

// Persists selected package in localStorage for booking handoff
function selectPackage(pkg: ServicePackage) {
  localStorage.setItem(
    "bbl_selected_package",
    JSON.stringify({
      package: pkg.title,
      duration_hours: pkg.durationHours,
      offered_price: pkg.offeredPrice,
    }),
  );
}
</script>

<style scoped>
.services-section,
.prices-section,
.options-section {
  background: var(--bg-page);
  color: var(--text-primary);
  padding: 2.5rem 1.25rem 3.5rem;
}

.prices-section {
  padding-top: 1.5rem;
  padding-bottom: 4.5rem;
}

.services-container,
.prices-container {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.services-header {
  text-align: left;
  padding-top: 0.5rem;
}

.services-kicker,
.badge-prices {
  display: inline-block;
  background: var(--icon-lime);
  color: var(--avatar-ink);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.22rem 0.75rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  margin-bottom: 0.65rem;
}

.services-header h1 {
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
  color: var(--text-primary);
  margin: 0;
  max-width: 18ch;
}

.services-info {
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-left: 6px solid var(--accent-purple-deep);
  border-radius: 18px;
  padding: 1.5rem;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.services-info h2 {
  font-size: clamp(1.35rem, 2.8vw, 1.75rem);
  line-height: 1.2;
  margin: 0 0 0.75rem;
  color: var(--text-primary);
}

.services-info p {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.6;
  max-width: 72ch;
  margin: 0 0 0.85rem;
}

.services-info p:last-child {
  margin-bottom: 0;
  color: var(--text-primary);
  font-weight: 600;
}

.services-howdoes {
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
}

.services-howdoes > h2 {
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  line-height: 1.15;
  margin: 0;
  color: var(--text-primary);
}

.howdoes-steps {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.howdoes-steps::before {
  content: "";
  position: absolute;
  top: 30px;
  left: 12%;
  right: 12%;
  height: 2px;
  background: var(--border-subtle);
  z-index: 0;
  pointer-events: none;
}

.howdoes-card {
  position: relative;
  z-index: 1;
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.25rem;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
}

.step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 46px;
  height: 34px;
  padding: 0 0.65rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--card-green);
  color: var(--avatar-ink);
  font-size: 0.95rem;
  font-weight: 700;
}

.step-1 .step-num {
  background: var(--card-purple);
}

.step-2 .step-num {
  background: var(--card-peach);
}

.step-tag {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-card-muted);
  color: var(--text-primary);
}

.howdoes-card h3 {
  font-size: 1.15rem;
  line-height: 1.3;
  color: var(--text-primary);
  margin: 0.1rem 0 0;
}

.howdoes-card p {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.55;
  margin: 0;
}

.book-service {
  background: var(--bg-dark-box);
  color: var(--text-on-dark);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 2rem 1.5rem;
  text-align: left;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.book-service h2 {
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1.15;
  margin: 0 0 0.45rem;
  color: var(--text-on-dark);
}

.book-service p {
  color: var(--text-on-dark);
  opacity: 0.9;
  font-size: 1rem;
  margin: 0 0 1.25rem;
}

.book-service :deep(button),
.book-service :deep(a) {
  background: var(--icon-lime);
  color: var(--avatar-ink);
  font-weight: 700;
  padding: 0.75rem 1.4rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  cursor: pointer;
}

.prices-container {
  gap: 1.75rem;
}

.prices-header {
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.prices-title {
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  line-height: 1.15;
  color: var(--text-primary);
  margin: 0;
}

.prices-subtitle {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.55;
  max-width: 62ch;
  margin: 0;
}

.prices-package {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
  align-items: stretch;
}

.package {
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.35rem;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.package.featured {
  background: var(--bg-card-muted);
}

.package-title {
  font-size: 1.35rem;
  line-height: 1.2;
  color: var(--text-primary);
  margin: 0;
}

.duration {
  display: inline-block;
  align-self: flex-start;
  background: var(--card-purple);
  color: var(--avatar-ink);
  border: 1.5px solid var(--shadow-brutal);
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0.22rem 0.7rem;
  border-radius: 999px;
}

.package-description {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.5;
  margin: 0;
}

.price {
  display: block;
  font-size: 1.45rem;
  font-weight: 700;
  color: var(--avatar-ink);
  background: var(--icon-lime);
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  padding: 0.55rem 0.85rem;
}

.benefits {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0.15rem 0 0;
}

.benefits-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.benefits-item {
  font-size: 0.92rem;
  color: var(--text-secondary);
  line-height: 1.45;
  padding-left: 1.3rem;
  position: relative;
}

.benefits-item::before {
  content: "✓";
  position: absolute;
  left: 0;
  top: 0;
  color: var(--text-primary);
  font-weight: 700;
}

.package-btn {
  margin-top: auto;
  padding-top: 0.4rem;
}

@media (max-width: 860px) {
  .howdoes-steps,
  .prices-package {
    grid-template-columns: 1fr;
  }

  .howdoes-steps::before {
    display: none;
  }

  .services-info,
  .book-service,
  .package {
    padding: 1.25rem;
  }
}
</style>