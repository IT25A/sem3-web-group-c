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
  padding: 64px 20px;
}

.faq-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 960px;
  gap: 28px;
}

.faq-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.faq-badge-top {
  background-color: var(--bg-pill);
  color: var(--accent-purple-deep);
  border: 2px solid var(--shadow-brutal);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 999px;
}

.faq-headline {
  font-size: 40px;
  font-weight: 800;
  margin: 0;
  line-height: 1.12;
}

.faq-subtitle {
  margin: 0;
  max-width: 620px;
  color: var(--text-muted);
  font-size: 16px;
  line-height: 1.5;
}

.faq-categories {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}

.faq-cat-btn {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 9px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.faq-cat-btn:hover {
  background-color: var(--bg-pill);
}

.faq-cat-btn.active {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  box-shadow: 2px 2px 0 var(--shadow-brutal);
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.faq-item {
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 20px;
  overflow: hidden;
  transition: transform 0.15s ease;
}

.faq-item.accent-0 {
  box-shadow: 4px 4px 0 var(--accent-purple-deep);
}

.faq-item.accent-1 {
  box-shadow: 4px 4px 0 var(--icon-lime);
}

.faq-item.accent-2 {
  box-shadow: 4px 4px 0 var(--card-peach);
}

.faq-question-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 22px;
  background: transparent;
  border: none;
  color: var(--text-primary);
  text-align: left;
  cursor: pointer;
}

.faq-question-btn:hover {
  background-color: var(--bg-card-muted);
}

.faq-question-left {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.faq-cat-pill {
  background-color: var(--bg-pill);
  color: var(--accent-purple-deep);
  border: 1.5px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
}

.faq-question-text {
  font-size: 16px;
  font-weight: 800;
  line-height: 1.35;
}

.faq-toggle-icon {
  width: 34px;
  height: 34px;
  border-radius: 999px;
  border: 2px solid var(--shadow-brutal);
  background-color: var(--bg-card-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.faq-item.open .faq-toggle-icon {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
}

.faq-answer {
  padding: 0 22px 20px;
  border-top: 1.5px solid var(--border-subtle);
}

.faq-answer p {
  margin: 14px 0 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--text-secondary);
}

.faq-footer-cta {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

.faq-cta-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 700;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

@media (max-width: 720px) {
  .faq-headline {
    font-size: 30px;
  }

  .faq-question-btn {
    padding: 16px 18px;
  }
}
</style>