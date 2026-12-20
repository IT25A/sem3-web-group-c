<template>
  <section class="faq-section">
    <div class="faq-container">
      <div class="faq-header">
        <span class="faq-badge-top">HÄUFIGE FRAGEN</span>
        <h2 class="faq-headline">Alles, was du zu ByeByeLine wissen musst.</h2>
        <p class="faq-subtitle">
          Kurz und klar erklärt: wie das Anstehen, die Übergabe und die
          Bewertungen ablaufen.
        </p>
      </div>

      <div v-if="!compact" class="faq-categories" role="tablist">
        <button
          v-for="category in categories"
          :key="category"
          type="button"
          class="faq-cat-btn"
          :class="{ active: activeCategory === category }"
          @click="selectCategory(category)"
        >
          {{ category }}
        </button>
      </div>

      <div class="faq-list">
        <article
          v-for="(item, index) in visibleFaqs"
          :key="item.id"
          class="faq-item"
          :class="{
            open: openIds.has(item.id),
            [`accent-${index % 3}`]: true,
          }"
        >
          <button
            type="button"
            class="faq-question-btn"
            :aria-expanded="openIds.has(item.id)"
            @click="toggleItem(item.id)"
          >
            <div class="faq-question-left">
              <span class="faq-cat-pill">{{ item.category }}</span>
              <span class="faq-question-text">{{ item.question }}</span>
            </div>

            <span class="faq-toggle-icon" aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <line x1="12" y1="5" x2="12" y2="19" />
                <line
                  v-if="!openIds.has(item.id)"
                  x1="5"
                  y1="12"
                  x2="19"
                  y2="12"
                />
              </svg>
            </span>
          </button>

          <div v-if="openIds.has(item.id)" class="faq-answer">
            <p>{{ item.answer }}</p>
          </div>
        </article>
      </div>

      <div v-if="compact" class="faq-footer-cta">
        <RouterLink :to="faqRoute" class="faq-cta-btn">
          <span>Alle FAQ ansehen</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </RouterLink>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";
import { RouterLink } from "vue-router";

interface Props {
  limit?: number;
  compact?: boolean;
  faqRoute?: string;
}

const props = withDefaults(defineProps<Props>(), {
  limit: 8,
  compact: false,
  faqRoute: "/subpages/faq",
});

interface FaqItem {
  id: number;
  category: "Allgemein" | "Buchungen" | "Liner" | "Bewertungen";
  question: string;
  answer: string;
}

const faqItems: FaqItem[] = [
  {
    id: 1,
    category: "Allgemein",
    question: "Wie funktioniert ByeByeLine?",
    answer:
      "Du erstellst einen Auftrag für ein Konzert, Festival oder Event, legst Datum und Budget fest und ein verifizierter Liner übernimmt das Anstehen. Kurz vor Einlass übergibt er dir deinen Platz.",
  },
  {
    id: 2,
    category: "Buchungen",
    question: "Brauche ich ein Konto, um Aufträge oder Reviews zu erstellen?",
    answer:
      "Das Stöbern durch Events und Bewertungen ist offen. Zum Erstellen von Aufträgen oder Bewertungen brauchst du einen Login (HTTP Basic Auth über dein Konto).",
  },
  {
    id: 3,
    category: "Buchungen",
    question: "Kann ich meinen eigenen Auftrag als Liner annehmen?",
    answer:
      "Nein. Das System blockiert Selbstbuchungen, damit Aufträge und Übergaben nachvollziehbar bleiben.",
  },
  {
    id: 4,
    category: "Liner",
    question: "Wer kann als Liner arbeiten?",
    answer:
      "Registrierte Nutzer mit Profil (Stadt, Stundensatz und Rolle). Nach abgeschlossenen Aufträgen steigt die Erfahrung und der Bewertungsdurchschnitt.",
  },
  {
    id: 5,
    category: "Bewertungen",
    question: "Wie werden Bewertungen gezählt?",
    answer:
      "Bewertungen nutzen eine Skala von 1.0 bis 5.0 Punkten und beziehen sich auf eine Buchung (booking_id) sowie den bewerteten Liner (reviewee_id). Der Durchschnitt des Liners wird automatisch aktualisiert.",
  },
  {
    id: 6,
    category: "Bewertungen",
    question: "Warum bekomme ich beim Absenden einer Bewertung einen Fehler?",
    answer:
      "Meist fehlt der Basic-Auth-Login (401), die booking_id existiert nicht in der Datenbank oder ein Pflichtfeld ist leer.",
  },
];

const categories = ["Alle", "Allgemein", "Buchungen", "Liner", "Bewertungen"];
const activeCategory = ref<string>("Alle");
const openIds = ref<Set<number>>(new Set([1]));

const filteredFaqs = computed(() => {
  if (props.compact || activeCategory.value === "Alle") {
    return faqItems;
  }
  return faqItems.filter((item) => item.category === activeCategory.value);
});

const visibleFaqs = computed(() =>
  filteredFaqs.value.slice(0, props.compact ? Math.min(props.limit, 4) : props.limit),
);

function selectCategory(category: string) {
  activeCategory.value = category;
}

function toggleItem(id: number) {
  const next = new Set(openIds.value);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  openIds.value = next;
}
</script>

<style scoped>
.faq-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
}

.faq-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1000px;
  gap: 1.5rem;
}

.faq-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 0.45rem;
}

.faq-badge-top {
  background: var(--icon-lime);
  color: var(--avatar-ink);
  border: 2px solid var(--shadow-brutal);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.22rem 0.75rem;
  border-radius: 999px;
}

.faq-headline {
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  line-height: 1.15;
  margin: 0;
}

.faq-subtitle {
  margin: 0;
  max-width: 68ch;
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.5;
}

.faq-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.faq-cat-btn {
  background: var(--bg-surface);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 0.45rem 1rem;
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.faq-cat-btn:hover {
  background: var(--bg-navbar-hover);
}

.faq-cat-btn.active {
  background: var(--icon-lime);
  color: var(--avatar-ink);
  box-shadow: 2px 2px 0 var(--shadow-brutal);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.faq-item {
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.faq-item.accent-0 {
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.faq-item.accent-1 {
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.faq-item.accent-2 {
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.faq-question-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.15rem 1.25rem;
  background: transparent;
  border: none;
  color: var(--text-primary);
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.faq-question-btn:hover {
  background: var(--bg-card-muted);
}

.faq-question-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.faq-cat-pill {
  background: var(--bg-card-muted);
  color: var(--text-primary);
  border: 1.5px solid var(--border-subtle);
  border-radius: 999px;
  padding: 0.18rem 0.65rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.faq-question-text {
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
}

.faq-toggle-icon {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 2px solid var(--shadow-brutal);
  background: var(--bg-card-muted);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.faq-item.open .faq-toggle-icon {
  background: var(--icon-lime);
  color: var(--avatar-ink);
}

.faq-answer {
  padding: 0 1.25rem 1.15rem;
  border-top: 1.5px solid var(--border-subtle);
}

.faq-answer p {
  margin: 0.85rem 0 0;
  font-size: 0.95rem;
  line-height: 1.6;
  color: var(--text-secondary);
}

.faq-footer-cta {
  display: flex;
  justify-content: flex-start;
  margin-top: 0.25rem;
}

.faq-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  background: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  padding: 0.65rem 1.25rem;
  font-size: 0.95rem;
  font-weight: 700;
  box-shadow: 3px 3px 0 var(--shadow-brutal);
}

.faq-cta-btn:hover {
  background: var(--bg-navbar-hover);
  color: var(--text-primary);
}

:is(.faq-cat-btn, .faq-question-btn, .faq-cta-btn):focus-visible {
  outline: 3px solid var(--accent-purple);
  outline-offset: 2px;
}

@media (max-width: 720px) {
  .faq-section {
    padding: 2rem 1rem 3rem;
  }

  .faq-question-btn {
    padding: 1rem;
  }
}
</style>