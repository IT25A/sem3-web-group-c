<template>
  <section class="jobs-page" aria-labelledby="jobs-title">
    <header class="jobs-hero">
      <span class="jobs-eyebrow">
        <span class="status-dot" aria-hidden="true"></span>
        Wir suchen neue Liner
      </span>

      <h1 id="jobs-title">Werde Liner bei ByeByeLine</h1>

      <p class="jobs-lead">
        Du suchst einen einfachen, flexiblen Verdienst neben dem Studium oder
        ein entspanntes Nebeneinkommen? Stelle dich für andere in die
        Warteschlange – bei Konzerten und verdiene dir dabei unkompliziert etwas
        dazu.
      </p>
    </header>

    <section class="jobs-section" aria-labelledby="benefits-title">
      <h2 id="benefits-title" class="section-heading">
        Warum der Job perfekt zu dir passt
      </h2>

      <div class="benefits-grid">
        <article v-for="item in benefits" :key="item.id" class="benefit-card">
          <h3>{{ item.title }}</h3>
          <p>{{ item.detail }}</p>
        </article>
      </div>
    </section>

    <section class="jobs-section" aria-labelledby="req-title">
      <h2 id="req-title" class="section-heading">
        Das solltest du als Liner mitbringen
      </h2>
      <p class="section-sub">
        Du brauchst keinen Lebenslauf und keine spezielle Vorerfahrung – wichtig
        ist vor allem deine Art, Geduld und Zuverlässigkeit.
      </p>

      <div class="req-grid">
        <article
          v-for="req in requirements"
          :key="req.id"
          class="req-card"
          :class="`tone-${req.tone}`"
        >
          <span class="req-icon" aria-hidden="true">{{ req.icon }}</span>
          <h3>{{ req.title }}</h3>
          <p>{{ req.text }}</p>
        </article>
      </div>
    </section>

    <section class="jobs-dark-banner" aria-label="Auf einen Blick">
      <div>
        <h2>Alles auf einen Blick</h2>
        <p>
          Ideal für Studierende, Frühaufsteher, Nachtschwärmer und alle, die
          ihre freie Zeit flexibel in zusätzliches Einkommen verwandeln möchten.
        </p>
      </div>

      <ul class="quick-facts">
        <li>Einsatzorte: Berlin, Hamburg, München, Köln und weitere Städte</li>
        <li>Arbeitszeit: Frei einteilbar pro Auftrag</li>
        <li>Typische Dauer: 2 bis 6 Stunden</li>
        <li>Vergütung: Ab ca. 15 € / Stunde plus Trinkgeld</li>
      </ul>
    </section>
    <div class="jobs-cta">
      <ButtonChangePage to="/subpages/contact"
        >Jetzt Kontakt aufnehmen</ButtonChangePage
      >
    </div>
  </section>
</template>

<style scoped>
.jobs-page {
  max-width: 1040px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
}

.jobs-hero {
  background-color: var(--bg-card-muted);
  border: 2px solid var(--shadow-brutal);
  border-radius: 20px;
  padding: 2.5rem 2rem;
  box-shadow: 6px 6px 0 var(--shadow-brutal);
  margin-bottom: 3rem;
}

.jobs-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: var(--bg-pill);
  color: var(--accent-purple-deep);
  font-size: 0.85rem;
  font-weight: 700;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  border: 1.5px solid var(--accent-purple);
  margin-bottom: 1rem;
}

[data-theme="dark"] .jobs-eyebrow {
  color: var(--text-primary);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: var(--accent-green-dot);
}

.jobs-hero h1 {
  font-size: clamp(2rem, 4vw, 2.85rem);
  line-height: 1.1;
  margin: 0 0 1rem;
  color: var(--text-primary);
}

.jobs-lead {
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--text-secondary);
  max-width: 68ch;
  margin: 0;
}

.jobs-section {
  margin-bottom: 3rem;
}

.section-heading {
  font-size: 1.6rem;
  margin: 0 0 0.5rem;
  color: var(--text-primary);
}

.section-sub {
  margin: 0 0 1.5rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.benefits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1.25rem;
  margin-top: 1.25rem;
}

.benefit-card {
  background-color: var(--bg-surface);
  border: 1.5px solid var(--border-subtle);
  border-radius: 16px;
  padding: 1.35rem;
}

.benefit-card h3 {
  margin: 0 0 0.5rem;
  font-size: 1.05rem;
}

.benefit-card p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.95rem;
  line-height: 1.5;
}

.req-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1.25rem;
}

.req-card {
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.4rem;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.tone-green {
  background-color: var(--card-green);
}

.tone-purple {
  background-color: var(--card-purple);
}

.tone-peach {
  background-color: var(--card-peach);
}

.req-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  font-size: 1.35rem;
  background-color: var(--bg-surface);
  border: 1.5px solid var(--shadow-brutal);
  margin-bottom: 0.9rem;
}

.req-card h3 {
  margin: 0 0 0.45rem;
  font-size: 1.05rem;
  color: var(--text-primary);
}

.req-card p {
  margin: 0;
  font-size: 0.92rem;
  line-height: 1.5;
  color: var(--text-secondary);
}

.jobs-dark-banner {
  background-color: var(--bg-dark-box);
  color: var(--text-on-dark);
  border-radius: 20px;
  padding: 2rem;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
  align-items: center;
}

.jobs-dark-banner h2 {
  margin: 0 0 0.6rem;
  font-size: 1.45rem;
}

.jobs-dark-banner p {
  margin: 0;
  color: #d4d4dc;
  line-height: 1.55;
}
.jobs-cta {
  display: flex;
  justify-content: center;
  margin-top: 2.5rem;
}

.quick-facts {
  margin: 0;
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  font-size: 0.95rem;
}

@media (max-width: 640px) {
  .jobs-hero,
  .jobs-dark-banner {
    padding: 1.4rem;
  }
}
</style>

<script setup lang="ts">
import ButtonChangePage from "@/components/ButtonChangePage.vue";
/**
 * Beschreibt eine Voraussetzung oder ein Kriterium für Liner.
 */
interface LinerRequirement {
  id: number;
  icon: string;
  title: string;
  text: string;
  tone: "green" | "purple" | "peach";
}

/**
 * Beschreibt einen Vorteil der Tätigkeit als Liner.
 */
interface LinerBenefit {
  id: number;
  title: string;
  detail: string;
}

/**
 * Liefert die Kriterien und Voraussetzungen für neue Liner.
 * @returns Liste der Voraussetzungen inklusive Farbakzent für die Anzeige.
 */
function getLinerRequirements(): LinerRequirement[] {
  return [
    {
      id: 1,
      icon: "😊",
      title: "Menschenfreundlich & zuverlässig",
      text: "Du hast ein offenes, freundliches Auftreten, hältst Absprachen ein und kommunizierst entspannt mit unseren Kundinnen und Kunden.",
      tone: "green",
    },
    {
      id: 2,
      icon: "⏳",
      title: "Geduldig & entspannt",
      text: "Warteschlangen bringen dich nicht aus der Ruhe. Egal ob Regen, Musik oder kleine Verzögerungen – du bleibst locker und pünktlich.",
      tone: "purple",
    },
    {
      id: 3,
      icon: "📱",
      title: "Smartphone & Erreichbarkeit",
      text: "Du hast ein geladenes Smartphone (am besten mit Powerbank) und gibst deinen Auftraggebern kurze Updates zur aktuellen Wartezeit.",
      tone: "peach",
    },
    {
      id: 4,
      icon: "🪪",
      title: "Mindestens 18 Jahre alt",
      text: "Für Event-Locations und rechtliche Sicherheit solltest du volljährig sein und ein gültiges Ausweisdokument mitbringen können.",
      tone: "green",
    },
  ];
}

/**
 * Liefert die Vorteile des Liner-Jobs, insbesondere für Studierende und Nebenjob-Suchende.
 * @returns Liste der Vorteile für die Kartenansicht.
 */
function getLinerBenefits(): LinerBenefit[] {
  return [
    {
      id: 1,
      title: "Flexibles Nebeneinkommen",
      detail:
        "Perfekt neben Studium, Ausbildung oder Hauptjob – du nimmst nur Aufträge an, die in deinen Zeitplan passen.",
    },
    {
      id: 2,
      title: "Fairer Verdienst",
      detail:
        "Du legst deinen Stundensatz selbst fest (meist zwischen 15 € und 25 € pro Stunde) und siehst die Vergütung vor jeder Annahme.",
    },
    {
      id: 3,
      title: "Kein Stress, kein Vorwissen",
      detail:
        "Hör nebenbei Podcasts, lerne für die Uni oder lese ein Buch – bezahlt werden für entspanntes Warten.",
    },
  ];
}

const requirements = getLinerRequirements();
const benefits = getLinerBenefits();
</script>
