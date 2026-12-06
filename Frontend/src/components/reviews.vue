<template>
  <section class="reviews-section">
    <div class="reviews-container">
      <div class="reviews-header">
        <span class="reviews-badge-top">ECHTE ERFAHRUNGEN</span>
        <h1 class="reviews-headline">Das sagen unsere Kunden.</h1>
      </div>

      <div v-if="!compact" class="reviews-toolbar">
        <div class="filter-bar">
          <button
            type="button"
            class="filter-main-btn"
            :class="{ 'has-active': activeFilterCount > 0 }"
            @click="openFilterDrawer('menu')"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <line x1="4" y1="6" x2="20" y2="6" />
              <circle cx="9" cy="6" r="2" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <circle cx="15" cy="12" r="2" />
              <line x1="4" y1="18" x2="20" y2="18" />
              <circle cx="11" cy="18" r="2" />
            </svg>
            <span>Filter</span>
            <span v-if="activeFilterCount > 0" class="filter-count-pill">
              {{ activeFilterCount }}
            </span>
          </button>

          <button
            type="button"
            class="quick-filter-btn"
            :class="{ active: !!selectedCategory }"
            @click="openFilterDrawer('category')"
          >
            <span>{{ selectedCategory || 'Kategorie' }}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <button
            type="button"
            class="quick-filter-btn"
            :class="{ active: !!selectedCity }"
            @click="openFilterDrawer('city')"
          >
            <span>{{ selectedCity || 'Stadt' }}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <button
            type="button"
            class="quick-filter-btn"
            :class="{ active: !!selectedLiner }"
            @click="openFilterDrawer('liner')"
          >
            <span>{{ selectedLiner || 'Liner' }}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>

          <button
            type="button"
            class="quick-filter-btn"
            :class="{ active: minRating > 0 }"
            @click="openFilterDrawer('rating')"
          >
            <span>{{ minRating > 0 ? `Ab ${minRating.toFixed(1)}` : 'Bewertung' }}</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        <div class="toolbar-right">
          <div class="sort-control">
            <label for="reviews-sort" class="sort-label">Sortieren nach:</label>
            <select id="reviews-sort" v-model="sortBy" class="sort-select">
              <option value="popular">Beliebtheit</option>
              <option value="rating-desc">Beste Bewertung</option>
              <option value="newest">Neueste zuerst</option>
            </select>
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

      <div v-if="compact" class="load-more-wrapper">
        <RouterLink :to="reviewsRoute" class="load-more-btn">
          <span>Mehr Reviews lesen</span>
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

      <div v-else-if="remainingCount > 0" class="load-more-wrapper">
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

      <div
        v-if="drawerOpen"
        class="filter-backdrop"
        @click.self="closeDrawer"
      >
        <aside class="filter-drawer" aria-label="Filteroptionen">
          <div class="drawer-header">
            <button
              v-if="drawerStep !== 'menu'"
              type="button"
              class="drawer-back-btn"
              aria-label="Zurück"
              @click="drawerStep = 'menu'"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <span v-else class="drawer-spacer" />

            <span class="drawer-title">
              {{ drawerTitle }}
            </span>

            <button
              type="button"
              class="drawer-close-btn"
              aria-label="Schließen"
              @click="closeDrawer"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>

          <div v-if="drawerStep === 'menu'" class="drawer-list">
            <button type="button" class="drawer-row" @click="drawerStep = 'category'">
              <span class="drawer-row-main">
                <span class="drawer-row-label">Kategorie</span>
                <span class="drawer-row-value">{{ selectedCategory || 'Alle' }}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <button type="button" class="drawer-row" @click="drawerStep = 'city'">
              <span class="drawer-row-main">
                <span class="drawer-row-label">Stadt</span>
                <span class="drawer-row-value">{{ selectedCity || 'Alle Städte' }}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <button type="button" class="drawer-row" @click="drawerStep = 'venue'">
              <span class="drawer-row-main">
                <span class="drawer-row-label">Veranstaltungsort</span>
                <span class="drawer-row-value">{{ selectedVenue || 'Alle Orte' }}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <button type="button" class="drawer-row" @click="drawerStep = 'liner'">
              <span class="drawer-row-main">
                <span class="drawer-row-label">Liner</span>
                <span class="drawer-row-value">{{ selectedLiner || 'Alle Liner' }}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <button type="button" class="drawer-row" @click="drawerStep = 'rating'">
              <span class="drawer-row-main">
                <span class="drawer-row-label">Bewertung</span>
                <span class="drawer-row-value">
                  {{ minRating > 0 ? `Ab ${minRating.toFixed(1)} / 5.0` : 'Alle Werte' }}
                </span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>

            <label class="drawer-row drawer-toggle-row">
              <span class="drawer-row-main">
                <span class="drawer-row-label">Nur verifizierte Buchungen</span>
              </span>
              <input v-model="onlyVerified" type="checkbox" class="drawer-checkbox" />
            </label>
          </div>

          <div v-else-if="drawerStep === 'category'" class="drawer-options">
            <button
              v-for="cat in categoryOptions"
              :key="cat"
              type="button"
              class="drawer-option-btn"
              :class="{ selected: selectedCategory === (cat === 'Alle' ? '' : cat) }"
              @click="pickCategory(cat === 'Alle' ? '' : cat)"
            >
              <span>{{ cat }}</span>
            </button>
          </div>

          <div v-else-if="drawerStep === 'city'" class="drawer-options">
            <button
              v-for="city in cityOptions"
              :key="city"
              type="button"
              class="drawer-option-btn"
              :class="{ selected: selectedCity === (city === 'Alle' ? '' : city) }"
              @click="pickCity(city === 'Alle' ? '' : city)"
            >
              <span>{{ city }}</span>
            </button>
          </div>

          <div v-else-if="drawerStep === 'venue'" class="drawer-options">
            <button
              v-for="venue in venueOptions"
              :key="venue"
              type="button"
              class="drawer-option-btn"
              :class="{ selected: selectedVenue === (venue === 'Alle' ? '' : venue) }"
              @click="pickVenue(venue === 'Alle' ? '' : venue)"
            >
              <span>{{ venue }}</span>
            </button>
          </div>

          <div v-else-if="drawerStep === 'liner'" class="drawer-options">
            <button
              v-for="liner in linerOptions"
              :key="liner"
              type="button"
              class="drawer-option-btn"
              :class="{ selected: selectedLiner === (liner === 'Alle' ? '' : liner) }"
              @click="pickLiner(liner === 'Alle' ? '' : liner)"
            >
              <span>{{ liner }}</span>
            </button>
          </div>

          <div v-else-if="drawerStep === 'rating'" class="drawer-options">
            <button
              v-for="opt in ratingOptions"
              :key="opt.value"
              type="button"
              class="drawer-option-btn"
              :class="{ selected: minRating === opt.value }"
              @click="pickRating(opt.value)"
            >
              <span>{{ opt.label }}</span>
            </button>
          </div>

          <div class="drawer-footer">
            <button
              v-if="activeFilterCount > 0"
              type="button"
              class="drawer-reset-btn"
              @click="resetFilters"
            >
              Zurücksetzen
            </button>
            <button type="button" class="drawer-apply-btn" @click="closeDrawer">
              {{ filteredReviews.length }} Bewertungen anzeigen
            </button>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'

interface Props {
  limit?: number
  compact?: boolean
  reviewsRoute?: string
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  compact: false,
  reviewsRoute: '/subpages/reviews'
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

type DrawerStep = 'menu' | 'category' | 'city' | 'venue' | 'liner' | 'rating'

const selectedCategory = ref<string>('')
const selectedCity = ref<string>('')
const selectedVenue = ref<string>('')
const selectedLiner = ref<string>('')
const minRating = ref<number>(0)
const onlyVerified = ref<boolean>(false)
const sortBy = ref<'popular' | 'rating-desc' | 'newest'>('popular')

const drawerOpen = ref<boolean>(false)
const drawerStep = ref<DrawerStep>('menu')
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

const categoryOptions = ['Alle', 'Konzerte', 'Festivals', 'Show']
const cityOptions = computed(() => [
  'Alle',
  ...Array.from(new Set(allReviews.value.map((r) => r.city)))
])
const venueOptions = computed(() => [
  'Alle',
  ...Array.from(new Set(allReviews.value.map((r) => r.venue)))
])
const linerOptions = computed(() => [
  'Alle',
  ...Array.from(new Set(allReviews.value.map((r) => r.liner)))
])
const ratingOptions = [
  { label: 'Alle Bewertungen', value: 0 },
  { label: 'Ab 4.8 / 5.0', value: 4.8 },
  { label: 'Ab 4.9 / 5.0', value: 4.9 },
  { label: 'Nur 5.0 / 5.0', value: 5.0 }
]

const activeFilterCount = computed(() => {
  let count = 0
  if (selectedCategory.value) count++
  if (selectedCity.value) count++
  if (selectedVenue.value) count++
  if (selectedLiner.value) count++
  if (minRating.value > 0) count++
  if (onlyVerified.value) count++
  return count
})

const drawerTitle = computed(() => {
  switch (drawerStep.value) {
    case 'category':
      return 'Kategorie'
    case 'city':
      return 'Stadt'
    case 'venue':
      return 'Veranstaltungsort'
    case 'liner':
      return 'Liner'
    case 'rating':
      return 'Bewertung'
    default:
      return 'Filter'
  }
})

const filteredReviews = computed(() => {
  const list = allReviews.value.filter((r) => {
    if (selectedCategory.value && r.category !== selectedCategory.value) return false
    if (selectedCity.value && r.city !== selectedCity.value) return false
    if (selectedVenue.value && r.venue !== selectedVenue.value) return false
    if (selectedLiner.value && r.liner !== selectedLiner.value) return false
    if (minRating.value > 0 && r.rating < minRating.value) return false
    if (onlyVerified.value && !r.verified) return false
    return true
  })

  if (sortBy.value === 'rating-desc') {
    return [...list].sort((a, b) => b.rating - a.rating)
  }
  if (sortBy.value === 'newest') {
    return [...list].sort((a, b) => b.id - a.id)
  }
  return list
})

const visibleReviews = computed(() =>
  filteredReviews.value.slice(0, visibleLimit.value)
)

const remainingCount = computed(() =>
  Math.max(0, filteredReviews.value.length - visibleLimit.value)
)

function openFilterDrawer(step: DrawerStep) {
  drawerStep.value = step
  drawerOpen.value = true
}

function closeDrawer() {
  drawerOpen.value = false
  drawerStep.value = 'menu'
  visibleLimit.value = props.limit
}

function pickCategory(val: string) {
  selectedCategory.value = val
  drawerStep.value = 'menu'
}

function pickCity(val: string) {
  selectedCity.value = val
  drawerStep.value = 'menu'
}

function pickVenue(val: string) {
  selectedVenue.value = val
  drawerStep.value = 'menu'
}

function pickLiner(val: string) {
  selectedLiner.value = val
  drawerStep.value = 'menu'
}

function pickRating(val: number) {
  minRating.value = val
  drawerStep.value = 'menu'
}

function resetFilters() {
  selectedCategory.value = ''
  selectedCity.value = ''
  selectedVenue.value = ''
  selectedLiner.value = ''
  minRating.value = 0
  onlyVerified.value = false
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
  gap: 32px;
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
  gap: 12px;
}

.filter-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.filter-main-btn,
.quick-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border: 1.5px solid var(--border-subtle);
  border-radius: 999px;
  padding: 9px 16px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.filter-main-btn:hover,
.quick-filter-btn:hover {
  border-color: var(--accent-purple-deep, #7c3aed);
}

.filter-main-btn.has-active,
.quick-filter-btn.active {
  border-color: var(--accent-purple-deep, #7c3aed);
  background-color: var(--avatar-mk-bg, #ede9fe);
  color: var(--accent-purple-deep, #5b21b6);
}

.filter-count-pill {
  background-color: var(--accent-purple-deep, #5b21b6);
  color: #ffffff;
  font-size: 11px;
  font-weight: 700;
  padding: 2px 7px;
  border-radius: 999px;
}

.toolbar-right {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}

.sort-control {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background-color: var(--bg-surface);
  border: 1.5px solid var(--border-subtle);
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 14px;
}

.sort-label {
  color: var(--text-muted);
  font-weight: 500;
}

.sort-select {
  border: none;
  background: transparent;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  outline: none;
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
  font-weight: 700;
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
  text-decoration: none;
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

.filter-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.35);
  display: flex;
  justify-content: flex-end;
  z-index: 999;
}

.filter-drawer {
  width: 100%;
  max-width: 420px;
  height: 100%;
  background-color: var(--bg-surface, #ffffff);
  color: var(--text-primary, #111827);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.drawer-header {
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-subtle, #e5e7eb);
}

.drawer-title {
  text-align: center;
  font-size: 16px;
  font-weight: 700;
}

.drawer-back-btn,
.drawer-close-btn {
  background: transparent;
  border: none;
  color: var(--text-primary);
  width: 36px;
  height: 36px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.drawer-list,
.drawer-options {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
}

.drawer-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 22px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border-subtle, #e5e7eb);
  color: var(--text-primary);
  text-align: left;
  cursor: pointer;
}

.drawer-row:hover {
  background-color: rgba(0, 0, 0, 0.03);
}

.drawer-row-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.drawer-row-label {
  font-size: 15px;
  font-weight: 600;
}

.drawer-row-value {
  font-size: 12px;
  color: var(--text-muted, #6b7280);
}

.drawer-checkbox {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.drawer-option-btn {
  width: 100%;
  padding: 16px 22px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border-subtle, #e5e7eb);
  text-align: left;
  font-size: 15px;
  color: var(--text-primary);
  cursor: pointer;
}

.drawer-option-btn.selected {
  font-weight: 700;
  background-color: var(--avatar-mk-bg, #ede9fe);
  color: var(--accent-purple-deep, #5b21b6);
}

.drawer-footer {
  padding: 16px 20px;
  border-top: 1px solid var(--border-subtle, #e5e7eb);
  display: flex;
  gap: 10px;
}

.drawer-reset-btn {
  padding: 14px 16px;
  border-radius: 6px;
  border: 1px solid var(--text-primary);
  background: transparent;
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}

.drawer-apply-btn {
  flex: 1;
  padding: 14px 18px;
  border-radius: 6px;
  border: none;
  background-color: #111827;
  color: #ffffff;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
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