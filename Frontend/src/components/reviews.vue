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
            <span>{{ selectedCategory || "Kategorie" }}</span>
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
            <span>{{ selectedCity || "Stadt" }}</span>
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
            <span>{{ selectedLiner || "Liner" }}</span>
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
            <span>{{
              minRating > 0 ? `Ab ${minRating.toFixed(1)}` : "Bewertung"
            }}</span>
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
            @click="handleOpenReviewForm"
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
            <span
              class="review-rating"
              :aria-label="`${review.rating} von 5 Punkten`"
            >
              <span class="review-score">{{ review.rating.toFixed(1) }}</span> /
              5.0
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
              <path
                d="M10 11H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.21-1.79 4-4 4v-2c1.1 0 2-.9 2-2v-3zm9 0h-4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v7c0 2.21-1.79 4-4 4v-2c1.1 0 2-.9 2-2v-3z"
              />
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
          <span
            >Weitere Bewertungen laden ({{ remainingCount }} verbleibend)</span
          >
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

      <!-- Popup / Modal: Bewertung schreiben -->
      <div
        v-if="reviewModalOpen"
        class="modal-backdrop"
        @click.self="closeReviewModal"
      >
        <div
          class="review-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
        >
          <div class="modal-header">
            <h2 id="review-modal-title" class="modal-title">
              Bewertung schreiben
            </h2>
            <button
              type="button"
              class="drawer-close-btn"
              aria-label="Schließen"
              @click="closeReviewModal"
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

          <form class="review-form" @submit.prevent="submitReview">
            <div class="form-row">
              <label class="form-field">
                <span>Booking-ID</span>
                <input
                  v-model.number="form.booking_id"
                  type="number"
                  min="1"
                  required
                />
              </label>

              <label class="form-field">
                <span>Liner</span>
                <select v-model.number="form.reviewee_id">
                  <option
                    v-for="liner in linerUsers"
                    :key="liner.id"
                    :value="liner.id"
                  >
                    {{ liner.name }}
                  </option>
                </select>
              </label>
            </div>

            <div class="form-field">
              <span>Bewertung (1–5)</span>
              <div
                class="rating-pills"
                role="group"
                aria-label="Bewertung von 1 bis 5"
              >
                <button
                  v-for="score in [1, 2, 3, 4, 5]"
                  :key="score"
                  type="button"
                  class="rating-pill"
                  :class="{ active: form.rating === score }"
                  @click="form.rating = score"
                >
                  {{ score }}
                </button>
              </div>
            </div>

            <label class="form-field">
              <span>Deine Erfahrung</span>
              <textarea
                v-model.trim="form.comment"
                rows="4"
                required
                placeholder="Wie lief das Anstehen und die Platzübergabe?"
              />
            </label>

            <p v-if="submitError" class="form-error">{{ submitError }}</p>
            <p v-if="submitSuccess" class="form-success">{{ submitSuccess }}</p>

            <div class="modal-actions">
              <button
                type="button"
                class="drawer-reset-btn"
                @click="closeReviewModal"
              >
                Abbrechen
              </button>
              <button
                type="submit"
                class="drawer-apply-btn"
                :disabled="submitting"
              >
                {{ submitting ? "Wird gesendet..." : "Bewertung absenden" }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Filter-Drawer -->
      <div v-if="drawerOpen" class="filter-backdrop" @click.self="closeDrawer">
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
            <button
              type="button"
              class="drawer-row"
              @click="drawerStep = 'category'"
            >
              <span class="drawer-row-main">
                <span class="drawer-row-label">Kategorie</span>
                <span class="drawer-row-value">{{
                  selectedCategory || "Alle"
                }}</span>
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

            <button
              type="button"
              class="drawer-row"
              @click="drawerStep = 'city'"
            >
              <span class="drawer-row-main">
                <span class="drawer-row-label">Stadt</span>
                <span class="drawer-row-value">{{
                  selectedCity || "Alle Städte"
                }}</span>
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

            <button
              type="button"
              class="drawer-row"
              @click="drawerStep = 'venue'"
            >
              <span class="drawer-row-main">
                <span class="drawer-row-label">Veranstaltungsort</span>
                <span class="drawer-row-value">{{
                  selectedVenue || "Alle Orte"
                }}</span>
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

            <button
              type="button"
              class="drawer-row"
              @click="drawerStep = 'liner'"
            >
              <span class="drawer-row-main">
                <span class="drawer-row-label">Liner</span>
                <span class="drawer-row-value">{{
                  selectedLiner || "Alle Liner"
                }}</span>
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

            <button
              type="button"
              class="drawer-row"
              @click="drawerStep = 'rating'"
            >
              <span class="drawer-row-main">
                <span class="drawer-row-label">Bewertung</span>
                <span class="drawer-row-value">
                  {{
                    minRating > 0
                      ? `Ab ${minRating.toFixed(1)} / 5.0`
                      : "Alle Werte"
                  }}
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
              <input
                v-model="onlyVerified"
                type="checkbox"
                class="drawer-checkbox"
              />
            </label>
          </div>

          <div v-else-if="drawerStep === 'category'" class="drawer-options">
            <button
              v-for="cat in categoryOptions"
              :key="cat"
              type="button"
              class="drawer-option-btn"
              :class="{
                selected: selectedCategory === (cat === 'Alle' ? '' : cat),
              }"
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
              :class="{
                selected: selectedCity === (city === 'Alle' ? '' : city),
              }"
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
              :class="{
                selected: selectedVenue === (venue === 'Alle' ? '' : venue),
              }"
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
              :class="{
                selected: selectedLiner === (liner === 'Alle' ? '' : liner),
              }"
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
            <button
              type="button"
              class="drawer-apply-btn"
              @click="closeDrawer"
            >
              {{ filteredReviews.length }} Bewertungen anzeigen
            </button>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from "vue";
import { RouterLink } from "vue-router";

interface Props {
  limit?: number;
  compact?: boolean;
  reviewsRoute?: string;
}

const props = withDefaults(defineProps<Props>(), {
  limit: 6,
  compact: false,
  reviewsRoute: "/subpages/reviews",
});

const emit = defineEmits<{
  (e: "open-review-form"): void;
}>();

interface ReviewItem {
  id: number;
  author: string;
  initials: string;
  city: string;
  category: "Konzerte" | "Festivals" | "Show" | string;
  venue: string;
  liner: string;
  rating: number;
  verified: boolean;
  comment: string;
}

type DrawerStep = "menu" | "category" | "city" | "venue" | "liner" | "rating";

const API_BASE = "http://localhost:3000";

const linerUsers = [
  { id: 1, name: "Aylin S." },
  { id: 2, name: "Mila K." },
  { id: 3, name: "Jonas R." },
];

const selectedCategory = ref<string>("");
const selectedCity = ref<string>("");
const selectedVenue = ref<string>("");
const selectedLiner = ref<string>("");
const minRating = ref<number>(0);
const onlyVerified = ref<boolean>(false);
const sortBy = ref<"popular" | "rating-desc" | "newest">("popular");

const drawerOpen = ref<boolean>(false);
const drawerStep = ref<DrawerStep>("menu");
const visibleLimit = ref<number>(props.limit);

const reviewModalOpen = ref<boolean>(false);
const submitting = ref<boolean>(false);
const submitError = ref<string>("");
const submitSuccess = ref<string>("");

const form = ref({
  booking_id: 1,
  reviewee_id: 1,
  rating: 5,
  comment: "",
});

watch(
  () => props.limit,
  (newLimit) => {
    visibleLimit.value = newLimit;
  },
);

const allReviews = ref<ReviewItem[]>([]);

async function loadReviews(): Promise<void> {
  try {
    const res = await fetch(`${API_BASE}/api/reviews`);
    if (!res.ok) return;
    const rows = await res.json();
    allReviews.value = rows.map((row: any) => ({
      ...row,
      rating: Number(row.rating),
      verified: true,
    }));
  } catch (err) {
    console.error("Reviews konnten nicht geladen werden:", err);
  }
}

onMounted(() => {
  void loadReviews();
});

const categoryOptions = ["Alle", "Konzerte", "Festivals", "Show"];
const cityOptions = computed(() => [
  "Alle",
  ...Array.from(new Set(allReviews.value.map((r) => r.city).filter(Boolean))),
]);
const venueOptions = computed(() => [
  "Alle",
  ...Array.from(new Set(allReviews.value.map((r) => r.venue).filter(Boolean))),
]);
const linerOptions = computed(() => [
  "Alle",
  ...Array.from(new Set(allReviews.value.map((r) => r.liner).filter(Boolean))),
]);
const ratingOptions = [
  { label: "Alle Bewertungen", value: 0 },
  { label: "Ab 1.0 / 5.0", value: 1.0 },
  { label: "Ab 2.0 / 5.0", value: 2.0 },
  { label: "Ab 3.0 / 5.0", value: 3.0 },
  { label: "Ab 4.0 / 5.0", value: 4.0 },
  { label: "Nur 5.0 / 5.0", value: 5.0 },
];

const activeFilterCount = computed(() => {
  let count = 0;
  if (selectedCategory.value) count++;
  if (selectedCity.value) count++;
  if (selectedVenue.value) count++;
  if (selectedLiner.value) count++;
  if (minRating.value > 0) count++;
  if (onlyVerified.value) count++;
  return count;
});

const drawerTitle = computed(() => {
  switch (drawerStep.value) {
    case "category":
      return "Kategorie";
    case "city":
      return "Stadt";
    case "venue":
      return "Veranstaltungsort";
    case "liner":
      return "Liner";
    case "rating":
      return "Bewertung";
    default:
      return "Filter";
  }
});

const filteredReviews = computed(() => {
  const list = allReviews.value.filter((r) => {
    if (selectedCategory.value && r.category !== selectedCategory.value)
      return false;
    if (selectedCity.value && r.city !== selectedCity.value) return false;
    if (selectedVenue.value && r.venue !== selectedVenue.value) return false;
    if (selectedLiner.value && r.liner !== selectedLiner.value) return false;
    if (minRating.value > 0 && r.rating < minRating.value) return false;
    if (onlyVerified.value && !r.verified) return false;
    return true;
  });

  if (sortBy.value === "rating-desc") {
    return [...list].sort((a, b) => b.rating - a.rating);
  }
  if (sortBy.value === "newest") {
    return [...list].sort((a, b) => b.id - a.id);
  }
  return list;
});

const visibleReviews = computed(() =>
  filteredReviews.value.slice(0, visibleLimit.value),
);

const remainingCount = computed(() =>
  Math.max(0, filteredReviews.value.length - visibleLimit.value),
);

function handleOpenReviewForm() {
  submitError.value = "";
  submitSuccess.value = "";
  reviewModalOpen.value = true;
  emit("open-review-form");
}

function closeReviewModal() {
  reviewModalOpen.value = false;
}

async function submitReview() {
  submitting.value = true;
  submitError.value = "";
  submitSuccess.value = "";

  const authHeader = localStorage.getItem("bbl_auth_header") || "";
  if (!authHeader) {
    submitError.value =
      "Bitte zuerst einloggen (Basic Auth), um eine Bewertung zu senden.";
    submitting.value = false;
    return;
  }

  try {
    const res = await fetch(`${API_BASE}/api/reviews`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
      body: JSON.stringify({
        booking_id: Number(form.value.booking_id),
        reviewee_id: Number(form.value.reviewee_id),
        rating: Number(form.value.rating),
        comment: form.value.comment,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      submitError.value =
        errData.error ||
        (res.status === 401
          ? "Authentifizierung fehlgeschlagen (Basic Auth)."
          : "Bewertung konnte nicht gespeichert werden.");
      return;
    }

    await loadReviews();
    submitSuccess.value = "Danke! Deine Bewertung wurde gespeichert.";
    form.value.comment = "";
    setTimeout(() => {
      closeReviewModal();
    }, 700);
  } catch {
    submitError.value = "Netzwerkfehler beim Senden der Bewertung.";
  } finally {
    submitting.value = false;
  }
}

function openFilterDrawer(step: DrawerStep) {
  drawerStep.value = step;
  drawerOpen.value = true;
}

function closeDrawer() {
  drawerOpen.value = false;
  drawerStep.value = "menu";
  visibleLimit.value = props.limit;
}

function pickCategory(val: string) {
  selectedCategory.value = val;
  drawerStep.value = "menu";
}

function pickCity(val: string) {
  selectedCity.value = val;
  drawerStep.value = "menu";
}

function pickVenue(val: string) {
  selectedVenue.value = val;
  drawerStep.value = "menu";
}

function pickLiner(val: string) {
  selectedLiner.value = val;
  drawerStep.value = "menu";
}

function pickRating(val: number) {
  minRating.value = val;
  drawerStep.value = "menu";
}

function resetFilters() {
  selectedCategory.value = "";
  selectedCity.value = "";
  selectedVenue.value = "";
  selectedLiner.value = "";
  minRating.value = 0;
  onlyVerified.value = false;
  visibleLimit.value = props.limit;
}

function loadMore() {
  visibleLimit.value += 3;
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

.reviews-headline {
  font-size: 44px;
  font-weight: 800;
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
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 9px 16px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.filter-main-btn:hover,
.quick-filter-btn:hover {
  background-color: var(--bg-pill);
}

.filter-main-btn.has-active,
.quick-filter-btn.active {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  box-shadow: 2px 2px 0 var(--shadow-brutal);
}

.filter-count-pill {
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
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
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 8px 16px;
  font-size: 14px;
}

.sort-label {
  color: var(--text-muted);
  font-weight: 600;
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
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 8px 18px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--shadow-brutal);
}

.write-review-btn:hover {
  background-color: var(--accent-purple);
}

.reviews-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  width: 100%;
}

.review-card {
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 24px;
  padding: 26px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  text-align: left;
  box-shadow: 5px 5px 0 var(--shadow-brutal);
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.review-card.accent-0 {
  box-shadow: 5px 5px 0 var(--accent-purple-deep);
}

.review-card.accent-1 {
  box-shadow: 5px 5px 0 var(--icon-lime);
}

.review-card.accent-2 {
  box-shadow: 5px 5px 0 var(--card-peach);
}

.review-card:hover {
  transform: translateY(-4px);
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
  border: 1.5px solid var(--shadow-brutal);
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
  color: var(--accent-purple-deep);
  opacity: 0.45;
}

.accent-1 .quote-svg {
  color: var(--accent-green-dot);
  opacity: 0.65;
}

.accent-2 .quote-svg {
  color: var(--avatar-jr-bg);
  opacity: 0.85;
}

.review-quote p {
  font-size: 15px;
  font-weight: 500;
  line-height: 1.55;
  margin: 0;
}

.review-author-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 16px;
  border-top: 1.5px solid var(--border-subtle);
}

.author-avatar {
  width: 42px;
  height: 42px;
  border-radius: 999px;
  border: 2px solid var(--shadow-brutal);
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
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.load-more-btn:hover {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  transform: translateY(-2px);
}

.modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(17, 17, 21, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  z-index: 1000;
}

.review-modal {
  width: 100%;
  max-width: 560px;
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 24px;
  padding: 24px;
  box-shadow: 7px 7px 0 var(--shadow-brutal);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.modal-title {
  margin: 0;
  font-size: 22px;
  font-weight: 800;
}

.review-form {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  font-weight: 700;
}

.form-field input,
.form-field select,
.form-field textarea {
  padding: 10px 12px;
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  background-color: var(--bg-card-muted);
  color: var(--text-primary);
  font-size: 14px;
}

.rating-pills {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}

.rating-pill {
  padding: 9px 0;
  border: 2px solid var(--shadow-brutal);
  border-radius: 10px;
  background-color: var(--bg-card-muted);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
}

.rating-pill.active {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  box-shadow: 2px 2px 0 var(--shadow-brutal);
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}

.form-error {
  margin: 0;
  color: #b91c1c;
  font-size: 13px;
  font-weight: 700;
}

.form-success {
  margin: 0;
  color: var(--badge-verified-text);
  font-size: 13px;
  font-weight: 700;
}

.filter-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(17, 17, 21, 0.45);
  display: flex;
  justify-content: flex-end;
  z-index: 999;
}

.filter-drawer {
  width: 100%;
  max-width: 420px;
  height: 100%;
  background-color: var(--bg-surface);
  color: var(--text-primary);
  border-left: 2px solid var(--shadow-brutal);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.drawer-header {
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1.5px solid var(--border-subtle);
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
  border-bottom: 1px solid var(--border-subtle);
  color: var(--text-primary);
  text-align: left;
  cursor: pointer;
}

.drawer-row:hover {
  background-color: var(--bg-card-muted);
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
  color: var(--text-muted);
}

.drawer-checkbox {
  width: 18px;
  height: 18px;
  accent-color: var(--accent-purple-deep);
  cursor: pointer;
}

.drawer-option-btn {
  width: 100%;
  padding: 16px 22px;
  background: transparent;
  border: none;
  border-bottom: 1px solid var(--border-subtle);
  text-align: left;
  font-size: 15px;
  color: var(--text-primary);
  cursor: pointer;
}

.drawer-option-btn.selected {
  font-weight: 700;
  background-color: var(--bg-pill);
  color: var(--accent-purple-deep);
}

.drawer-footer {
  padding: 16px 20px;
  border-top: 1.5px solid var(--border-subtle);
  display: flex;
  gap: 10px;
}

.drawer-reset-btn {
  padding: 14px 16px;
  border-radius: 999px;
  border: 2px solid var(--shadow-brutal);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
}

.drawer-apply-btn {
  flex: 1;
  padding: 14px 18px;
  border-radius: 999px;
  border: 2px solid var(--shadow-brutal);
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--shadow-brutal);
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

@media (max-width: 640px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
</style>