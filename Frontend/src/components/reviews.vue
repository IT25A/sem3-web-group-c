<template>
  <section class="reviews-section">
    <div class="reviews-container">
      <div class="reviews-header">
        <span class="reviews-badge-top">ECHTE ERFAHRUNGEN</span>
        <h2 v-if="compact" class="reviews-headline">Das sagen unsere Kunden.</h2>
        <h1 v-else class="reviews-headline">Das sagen unsere Kunden.</h1>
      </div>

      <div v-if="!compact" class="reviews-toolbar">
        <div class="rating-overview">
          <span class="rating-score">4.9</span>
          <span class="rating-scale">/ 5.0</span>
          <span class="rating-total">({{ allReviews.length }} Bewertungen)</span>
        </div>

        <div class="filter-pills" role="tablist" aria-label="Bewertungen filtern">
          <button
            v-for="filter in filters"
            :key="filter"
            type="button"
            class="filter-pill"
            :class="{ active: activeFilter === filter }"
            @click="selectFilter(filter)"
          >
            {{ filter }}
          </button>
        </div>

        <button
          type="button"
          class="write-review-btn"
          @click="$emit('open-review-form')"
        >
          <span>Bewertung schreiben</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </button>
      </div>

      <div class="reviews-grid">
        <article
          v-for="(review, index) in visibleReviews"
          :key="review.id"
          class="review-card"
          :class="`accent-${index % 3}`"
        >
          <div class="review-card-top">
            <span class="review-rating" :aria-label="`${review.rating} von 5 Punkten`">
              <span class="review-score">{{ review.rating.toFixed(1) }}</span> / 5.0
            </span>

            <span v-if="review.verified" class="verified-badge">
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Verifiziert</span>
            </span>
          </div>

          <blockquote class="review-quote">
            <svg
              class="quote-svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.21-1.79 4-4 4v-2c1.1 0 2-.9 2-2v-3zm9 0h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.21-1.79 4-4 4v-2c1.1 0 2-.9 2-2v-3z" />
            </svg>
            <p>„{{ review.comment }}“</p>
          </blockquote>

          <div class="review-author-footer">
            <div class="author-avatar" :class="`avatar-tone-${index % 3}`">
              {{ review.initials }}
            </div>
            <div class="author-details">
              <span class="author-name">
                {{ review.author }} aus {{ review.city }}
              </span>
              <span class="review-context">
                {{ review.category }} · {{ review.venue }} · Liner:
                <span class="liner-name">{{ review.liner }}</span>
              </span>
            </div>
          </div>
        </article>
      </div>

      <div v-if="!compact && remainingCount > 0" class="load-more-wrapper">
        <button type="button" class="load-more-btn" @click="loadMore">
          <span>Weitere Bewertungen laden ({{ remainingCount }} verbleibend)</span>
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
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  limit?: number
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  compact: false
})

defineEmits<{
  (e: 'open-review-form'): void
}>()

interface ReviewItem {
  id: number
  author: string
  initials: string
  city: string
  category: 'Konzerte' | 'Festivals' | 'Show'
  venue: string
  liner: string
  rating: number
  verified: boolean
  comment: string
}

const filters = ['Alle', 'Konzerte', 'Festivals', 'Köln', 'Berlin'] as const
const activeFilter = ref<string>('Alle')
const visibleLimit = ref<number>(props.limit)

watch(
  () => props.limit,
  (newLimit) => {
    visibleLimit.value = newLimit
  }
)

const allReviews = ref<ReviewItem[]>([
  {
    id: 1,
    author: 'Lukas M.',
    initials: 'LM',
    city: 'Köln',
    category: 'Konzerte',
    venue: 'Lanxess Arena',
    liner: 'Aylin S.',
    rating: 5.0,
    verified: true,
    comment:
      'Aylin hat mir den besten Platz in der Schlange gesichert! Sogar Powerbank und Decke dabei – super entspannt.'
  },
  {
    id: 2,
    author: 'Hannah W.',
    initials: 'HW',
    city: 'Berlin',
    category: 'Show',
    venue: 'Uber Arena',
    liner: 'Mila K.',
    rating: 4.9,
    verified: true,
    comment:
      'Super lieb und mega pünktlich! Dank Mila und ihren Live-Updates war die Wartezeit komplett gerettet.'
  },
  {
    id: 3,
    author: 'Tim B.',
    initials: 'TB',
    city: 'Hamburg',
    category: 'Festivals',
    venue: 'Reeperbahn',
    liner: 'Jonas R.',
    rating: 4.8,
    verified: true,
    comment:
      'Jonas war absolut verlässlich und hat mir stundenlang die Wartezeit gespart. Kennt die Eingänge in- und auswendig.'
  },
  {
    id: 4,
    author: 'Sophie K.',
    initials: 'SK',
    city: 'Berlin',
    category: 'Konzerte',
    venue: 'Velodrom',
    liner: 'Mila K.',
    rating: 5.0,
    verified: true,
    comment:
      'Erste Reihe ohne stundenlang in der Kälte zu stehen. Die Übergabe lief auf die Minute genau ab!'
  },
  {
    id: 5,
    author: 'David R.',
    initials: 'DR',
    city: 'Köln',
    category: 'Festivals',
    venue: 'Tanzbrunnen',
    liner: 'Aylin S.',
    rating: 4.9,
    verified: true,
    comment:
      'Mega unkomplizierte Kommunikation über die App. Würde ich beim nächsten großen Open-Air sofort wieder buchen.'
  },
  {
    id: 6,
    author: 'Clara N.',
    initials: 'CN',
    city: 'Berlin',
    category: 'Festivals',
    venue: 'Tempodrom',
    liner: 'Jonas R.',
    rating: 5.0,
    verified: true,
    comment:
      'Alles wie besprochen und mega freundlich. Hat uns direkt am richtigen Eingang in Empfang genommen.'
  },
  {
    id: 7,
    author: 'Maximilian F.',
    initials: 'MF',
    city: 'Köln',
    category: 'Konzerte',
    venue: 'Palladium',
    liner: 'Aylin S.',
    rating: 4.9,
    verified: true,
    comment:
      'Trotz Regen total gut gelaunt geblieben und den Spot gehalten. Absoluter Lebensretter nach der Arbeit!'
  },
  {
    id: 8,
    author: 'Lea S.',
    initials: 'LS',
    city: 'Berlin',
    category: 'Konzerte',
    venue: 'Waldbühne',
    liner: 'Mila K.',
    rating: 5.0,
    verified: true,
    comment:
      'Perfektes Timing und super sympathisch. Konnten dadurch ganz entspannt anreisen und hatten top Plätze.'
  },
  {
    id: 9,
    author: 'Janis P.',
    initials: 'JP',
    city: 'Hamburg',
    category: 'Festivals',
    venue: 'Stadtpark',
    liner: 'Jonas R.',
    rating: 4.8,
    verified: true,
    comment:
      'Klare Empfehlung! Kein Stress beim Einlass und ständig kurze Updates per Chat.'
  }
])

const filteredReviews = computed(() => {
  if (activeFilter.value === 'Alle') return allReviews.value
  return allReviews.value.filter(
    (r) =>
      r.category === activeFilter.value || r.city === activeFilter.value
  )
})

const visibleReviews = computed(() =>
  filteredReviews.value.slice(0, visibleLimit.value)
)

const remainingCount = computed(() =>
  Math.max(0, filteredReviews.value.length - visibleLimit.value)
)

function selectFilter(filter: string) {
  activeFilter.value = filter
  visibleLimit.value = props.limit
}

function loadMore() {
  visibleLimit.value += 3
}
</script>

<style scoped>
.reviews-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 64px 20px;
}

.reviews-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  gap: 36px;
}

.reviews-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
}

.reviews-badge-top {
  background-color: var(--avatar-mk-bg, #ede9fe);
  color: var(--accent-purple-deep, #5b21b6);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  padding: 6px 14px;
  border-radius: 999px;
}

.reviews-headline {
  font-size: 44px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.1;
}

.reviews-toolbar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border-subtle);
}

.rating-overview {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  font-size: 15px;
  color: var(--text-primary);
}

.rating-score {
  font-size: 20px;
  font-weight: 800;
}

.rating-scale {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  margin-right: 4px;
}

.rating-total {
  color: var(--text-muted);
  font-size: 14px;
}

.filter-pills {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.filter-pill {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border: 1.5px solid var(--border-subtle);
  border-radius: 999px;
  padding: 7px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-pill:hover {
  border-color: var(--accent-purple-deep);
  transform: translateY(-1px);
}

.filter-pill.active {
  background-color: var(--accent-purple-deep);
  color: #ffffff;
  border-color: var(--accent-purple-deep);
  box-shadow: 0 4px 14px rgba(109, 40, 217, 0.28);
}

.write-review-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--bg-surface);
  color: var(--accent-purple-deep);
  border: 2px solid var(--accent-purple-deep);
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  transition: all 0.2s ease;
}

.write-review-btn:hover {
  background-color: var(--accent-purple-deep);
  color: #ffffff;
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  width: 100%;
}

.review-card {
  background-color: var(--bg-surface);
  border: 2px solid var(--border-subtle);
  border-radius: 24px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  text-align: left;
  transition: transform 0.22s ease, box-shadow 0.22s ease;
}

.review-card.accent-0 {
  border-color: var(--accent-purple-deep, #7c3aed);
  box-shadow: 0 10px 26px rgba(124, 58, 237, 0.08);
}

.review-card.accent-1 {
  border-color: var(--avatar-as-bg, #bef264);
  box-shadow: 0 10px 26px rgba(163, 230, 53, 0.14);
}

.review-card.accent-2 {
  border-color: var(--avatar-jr-bg, #fdba74);
  box-shadow: 0 10px 26px rgba(251, 146, 60, 0.12);
}

.review-card:hover {
  transform: translateY(-4px) rotate(-0.4deg);
}

.review-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
}

.review-rating {
  font-size: 14px;
  color: var(--text-muted);
}

.review-score {
  font-size: 17px;
  font-weight: 800;
  color: var(--text-primary);
}

.verified-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background-color: var(--badge-verified-bg);
  color: var(--badge-verified-text);
  font-size: 12px;
  font-weight: 700;
  padding: 5px 12px;
  border-radius: 999px;
  white-space: nowrap;
}

.review-quote {
  margin: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.quote-svg {
  flex-shrink: 0;
}

.accent-0 .quote-svg {
  color: var(--accent-purple-deep, #7c3aed);
  opacity: 0.35;
}

.accent-1 .quote-svg {
  color: #84cc16;
  opacity: 0.55;
}

.accent-2 .quote-svg {
  color: #fb923c;
  opacity: 0.55;
}

.review-quote p {
  font-size: 15px;
  font-weight: 500;
  color: var(--text-primary);
  line-height: 1.55;
  margin: 0;
}

.review-author-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border-subtle);
}

.author-avatar {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: 800;
  color: var(--avatar-ink);
  flex-shrink: 0;
}

.avatar-tone-0 {
  background-color: var(--avatar-mk-bg);
}

.avatar-tone-1 {
  background-color: var(--avatar-as-bg);
}

.avatar-tone-2 {
  background-color: var(--avatar-jr-bg);
}

.author-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.author-name {
  font-size: 14px;
  font-weight: 800;
  color: var(--text-primary);
}

.review-context {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.liner-name {
  color: var(--text-secondary);
  font-weight: 700;
}

.load-more-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 8px;
}

.load-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border: 1.5px solid var(--text-primary);
  border-radius: 999px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.2s ease;
}

.load-more-btn:hover {
  background-color: var(--text-primary);
  color: var(--bg-surface);
  transform: translateY(-2px);
}

@media (max-width: 960px) {
  .reviews-grid {
    grid-template-columns: 1fr;
  }

  .reviews-headline {
    font-size: 34px;
  }

  .reviews-toolbar {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>