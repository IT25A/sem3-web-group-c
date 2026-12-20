<template>
  <div class="profile-actions">
    <button class="logout-btn" type="button" @click="handleLogout">
      Ausloggen
    </button>
    <button class="change-btn" type="button" @click="handleChange">
      Profil ändern
    </button>
  </div>

  <!-- Bookings Section -->
  <section class="meine-seite" aria-labelledby="ms-title">
    <header class="ms-head">
      <p class="ms-kicker">Mein Konto</p>
      <h1 id="ms-title">Hallo {{ authStore.currentUser?.name || "zurück" }}</h1>
      <p class="ms-sub">
        Deine Buchungen auf einen Blick: Event, dein Liner und das Datum.
      </p>
    </header>

    <dl class="ms-stats">
      <div>
        <dd>{{ count("gebucht") }}</dd>
        <dt>Anstehend</dt>
      </div>
      <div>
        <dd>{{ count("erledigt") }}</dd>
        <dt>Erledigt</dt>
      </div>
      <div>
        <dd>{{ euro.format(securedAmount) }}</dd>
        <dt>Beim Zahlungsanbieter gesichert</dt>
      </div>
    </dl>

    <div class="ms-tabs" role="group" aria-label="Buchungen filtern">
      <button
        v-for="f in filters"
        :key="f.key"
        type="button"
        class="ms-tab"
        :aria-pressed="activeFilter === f.key"
        @click="activeFilter = f.key"
      >
        {{ f.label }}
      </button>
    </div>

    <ul class="ms-list" aria-live="polite">
      <li v-for="b in visibleBookings" :key="b.id">
        <article class="ms-card">
          <div class="ms-date" :class="`tone-${STATUS[b.status].tone}`">
            <strong>{{ day(b.eventDate) }}</strong>
            <span>{{ month(b.eventDate) }}</span>
          </div>

          <div class="ms-main">
            <h2>{{ b.eventName }}</h2>
            <p class="ms-venue">{{ b.venue }}</p>
            <p class="ms-when">{{ longDate(b.eventDate) }}</p>

            <div class="ms-liner">
              <span
                class="ms-avatar"
                :class="`av-${b.liner.avatar}`"
                aria-hidden="true"
              >
                {{ b.liner.name[0] }}
              </span>
              <span>
                <strong>Dein Liner: {{ b.liner.name }}</strong>
                <span class="ms-meta">
                  <span v-if="b.liner.verified" class="ms-verified">
                    Verifiziert
                  </span>
                  <span class="ms-star">
                    <span aria-hidden="true">★</span>
                    {{ b.liner.rating.toFixed(1).replace(".", ",") }} von 5
                  </span>
                </span>
              </span>
            </div>

            <p class="ms-status" :class="`tone-${STATUS[b.status].tone}`">
              {{ STATUS[b.status].label }}
            </p>
          </div>

          <div class="ms-side">
            <strong class="ms-price">{{ euro.format(b.price) }}</strong>

            <template v-if="b.status === 'gebucht'">
              <template v-if="canCancel(b)">
                <button
                  v-if="confirmId !== b.id"
                  type="button"
                  class="ms-btn ghost"
                  @click="confirmId = b.id"
                >
                  Stornieren ({{ hoursUntilEvent(b) }} Std bis Event)
                </button>
                <div
                  v-else
                  class="ms-confirm"
                  role="alertdialog"
                  aria-label="Stornierung bestätigen"
                >
                  <p>Wirklich stornieren?</p>
                  <div>
                    <button
                      type="button"
                      class="ms-btn"
                      @click="cancelBooking(b)"
                    >
                      Ja, stornieren
                    </button>
                    <button
                      type="button"
                      class="ms-btn ghost"
                      @click="confirmId = null"
                    >
                      Nein
                    </button>
                  </div>
                </div>
              </template>
              <span v-else class="ms-meta">
                Stornierfrist (&lt; 48 Std) abgelaufen
              </span>
            </template>
          </div>
        </article>
      </li>
    </ul>

    <p v-if="!visibleBookings.length" class="ms-empty">
      Keine Buchungen in dieser Ansicht.
    </p>
  </section>

  <!-- Reviews Section (Connected to existing backend endpoints) -->
  <section class="ms-reviews" aria-labelledby="ms-reviews-title">
    <header class="ms-reviews-head">
      <p class="ms-kicker">Feedback</p>
      <h2 id="ms-reviews-title">Meine Bewertungen</h2>
      <p class="ms-sub">
        Bearbeite oder lösche deine geschriebenen Bewertungen direkt hier.
      </p>
    </header>

    <p v-if="reviewNotice" class="ms-review-notice" role="status">
      {{ reviewNotice }}
    </p>

    <ul v-if="myReviews.length" class="ms-list">
      <li v-for="rev in myReviews" :key="rev.id">
        <article class="ms-card">
          <div class="ms-date tone-purple">
            <strong>{{ rev.rating.toFixed(1).replace(".", ",") }}</strong>
            <span>Sterne</span>
          </div>

          <div class="ms-main">
            <h2>{{ rev.eventName }}</h2>
            <p class="ms-venue">{{ rev.venue }} · Liner: {{ rev.linerName }}</p>

            <!-- Inline edit form -->
            <div v-if="editingReviewId === rev.id" class="ms-review-edit">
              <div
                class="ms-rating-picker"
                role="group"
                aria-label="Bewertung ändern"
              >
                <button
                  v-for="score in [1, 2, 3, 4, 5]"
                  :key="score"
                  type="button"
                  class="ms-tab"
                  :aria-pressed="editRating === score"
                  :disabled="reviewSaving"
                  @click="editRating = score"
                >
                  {{ score }} ★
                </button>
              </div>

              <textarea
                v-model.trim="editComment"
                rows="3"
                class="ms-textarea"
                :disabled="reviewSaving"
                placeholder="Kommentar bearbeiten..."
              />

              <div class="ms-confirm-actions">
                <button
                  type="button"
                  class="ms-btn"
                  :disabled="reviewSaving"
                  @click="saveReviewEdit(rev.id)"
                >
                  {{ reviewSaving ? "Speichert..." : "Speichern" }}
                </button>
                <button
                  type="button"
                  class="ms-btn ghost"
                  :disabled="reviewSaving"
                  @click="cancelReviewEdit"
                >
                  Abbrechen
                </button>
              </div>
            </div>

            <p v-else class="ms-review-comment">„{{ rev.comment }}“</p>
          </div>

          <div class="ms-side">
            <template v-if="editingReviewId !== rev.id">
              <button
                type="button"
                class="ms-btn ghost"
                :disabled="reviewSaving"
                @click="startReviewEdit(rev)"
              >
                Bearbeiten
              </button>

              <!-- Two-click delete confirmation -->
              <button
                v-if="deleteConfirmId !== rev.id"
                type="button"
                class="ms-btn ghost ms-danger"
                :disabled="reviewSaving"
                @click="deleteConfirmId = rev.id"
              >
                Löschen
              </button>

              <div
                v-else
                class="ms-confirm"
                role="alertdialog"
                aria-label="Bewertung löschen bestätigen"
              >
                <p>Bewertung löschen?</p>
                <div>
                  <button
                    type="button"
                    class="ms-btn"
                    :disabled="reviewSaving"
                    @click="deleteReview(rev.id)"
                  >
                    {{ reviewSaving ? "Löscht..." : "Ja, löschen" }}
                  </button>
                  <button
                    type="button"
                    class="ms-btn ghost"
                    :disabled="reviewSaving"
                    @click="deleteConfirmId = null"
                  >
                    Nein
                  </button>
                </div>
              </div>
            </template>
          </div>
        </article>
      </li>
    </ul>

    <p v-else class="ms-empty">Du hast noch keine Bewertungen verfasst.</p>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = useRouter();
const authStore = useAuthStore();

// Clear user and Basic Auth header from Pinia/localStorage and redirect to home
const handleLogout = () => {
  authStore.logout();
  router.push("/subpages/home");
};

const handleChange = () => {
  router.push("/subpages/changeprofile");
};

// ============================================================================
// SHARED API CONFIG & AUTH
// ============================================================================

const API_BASE_URL = "http://localhost:3000";

const API_ENDPOINTS = {
  bookings: "/api/bookings",
  cancelBooking: (id: number) => `/api/bookings/${id}`,
  allReviews: "/api/reviews",
  updateReview: (id: number) => `/api/reviews/${id}`,
  deleteReview: (id: number) => `/api/reviews/${id}`,
};

const API_PARAMS = {
  limit: 50,
  userId: null as number | string | null,
};

// Returns Basic Auth header from Pinia store or localStorage fallback
function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {};
  const authHeader =
    authStore.authHeader || localStorage.getItem("bbl_auth_header");
  if (authHeader) {
    headers.Authorization = authHeader;
  }
  return headers;
}

// ============================================================================
// BOOKINGS
// ============================================================================

interface LinerInfo {
  id: number;
  name: string;
  rating: number;
  verified: boolean;
  avatar: "as" | "mk" | "jr" | string;
}

type BookingStatus = "gebucht" | "erledigt" | "storniert";

interface BookingEntry {
  id: number;
  eventName: string;
  venue: string;
  eventDate: string;
  bookedAt: string;
  price: number;
  status: BookingStatus;
  liner: LinerInfo;
}

// Cancellation deadline in hours before the event (`eventDate`)
const CANCEL_WINDOW_HOURS = 48;
const bookings = ref<BookingEntry[]>([]);
const filters: Array<{ key: BookingStatus; label: string }> = [
  { key: "gebucht", label: "Anstehend" },
  { key: "erledigt", label: "Erledigt" },
  { key: "storniert", label: "Storniert" },
];

const STATUS: Record<
  BookingStatus,
  { label: string; tone: "green" | "purple" | "peach" }
> = {
  gebucht: { label: "Bezahlt · Geld gesichert", tone: "green" },
  erledigt: { label: "Erledigt · Geld freigegeben", tone: "purple" },
  storniert: { label: "Storniert · Geld erstattet", tone: "peach" },
};

const activeFilter = ref<BookingStatus>("gebucht");
const confirmId = ref<number | null>(null);
const now = ref<number>(Date.now());
let timer: ReturnType<typeof setInterval> | undefined;

// Builds the full API URL for fetching bookings
function buildBookingsUrl(): string {
  const url = new URL(`${API_BASE_URL}${API_ENDPOINTS.bookings}`);
  url.searchParams.set("limit", String(API_PARAMS.limit));
  const currentUserId = authStore.currentUser?.id ?? API_PARAMS.userId;
  if (
    currentUserId !== null &&
    currentUserId !== undefined &&
    currentUserId !== ""
  ) {
    url.searchParams.set("userId", String(currentUserId));
  }

  return url.toString();
}

// Maps backend status string to internal BookingStatus
function mapApiStatus(rawStatus: unknown): BookingStatus {
  const value = String(rawStatus ?? "");
  if (value === "completed" || value === "erledigt") return "erledigt";
  if (value === "cancelled" || value === "storniert") return "storniert";
  return "gebucht";
}

// Normalizes a raw booking object from the API into BookingEntry
function mapBookingFromApi(raw: Record<string, unknown>): BookingEntry {
  const linerName = String(raw.waiter_name ?? raw.linerName ?? "Liner offen");
  const avatarKey =
    String(raw.liner_avatar ?? raw.linerAvatar ?? "") ||
    linerName
      .split(" ")
      .map((part) => part[0] ?? "")
      .join("")
      .toLowerCase()
      .slice(0, 2) ||
    "as";

  const eventName = String(
    raw.event_artist ?? raw.title ?? raw.eventName ?? "Event",
  );
  const venue = String(
    raw.event_venue ?? raw.city ?? raw.venue ?? "Location folgt",
  );
  const rawDate = String(
    raw.event_date ?? raw.date ?? new Date().toISOString(),
  );
  const eventDate =
    raw.start_time && !rawDate.includes("T")
      ? `${rawDate}T${String(raw.start_time)}:00`
      : rawDate;

  let status = mapApiStatus(raw.status);
  const eventTime = new Date(eventDate).getTime();
  if (
    status === "gebucht" &&
    !Number.isNaN(eventTime) &&
    eventTime < Date.now()
  ) {
    status = "erledigt";
  }

  return {
    id: Number(raw.id ?? 0),
    eventName,
    venue,
    eventDate,
    bookedAt: String(
      raw.bookedAt ?? raw.created_at ?? new Date().toISOString(),
    ),
    price: Number(raw.offered_price ?? raw.price ?? 0),
    status,
    liner: {
      id: Number(raw.waiter_id ?? raw.linerId ?? 0),
      name: linerName,
      rating: Number(raw.liner_rating ?? raw.linerRating ?? 5.0),
      verified: Boolean(raw.liner_verified ?? raw.waiter_name),
      avatar: avatarKey,
    },
  };
}

// Loads bookings from the backend
async function loadBookingsFromApi(): Promise<void> {
  try {
    const res = await fetch(buildBookingsUrl(), {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      throw new Error(`Error loading (${res.status})`);
    }

    const payload = await res.json();
    const list = Array.isArray(payload)
      ? payload
      : Array.isArray(payload.data)
        ? payload.data
        : [];

    bookings.value = list.map((item: Record<string, unknown>) =>
      mapBookingFromApi(item),
    );
  } catch (err) {
    console.error("Failed to load bookings:", err);
    bookings.value = [];
  }
}

// Counts how many bookings currently have the given status
const count = (status: BookingStatus) =>
  bookings.value.filter((b) => b.status === status).length;

// Computes total secured amount for all active "gebucht" bookings
const securedAmount = computed(() =>
  bookings.value
    .filter((b) => b.status === "gebucht")
    .reduce((sum, b) => sum + b.price, 0),
);

// Filters bookings by active tab and sorts chronologically by event date
const visibleBookings = computed(() =>
  bookings.value
    .filter((b) => b.status === activeFilter.value)
    .sort(
      (a, b) =>
        new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
    ),
);

// Calculates full hours remaining until the event starts (minimum 0)
const hoursUntilEvent = (b: BookingEntry) =>
  Math.max(0, Math.floor((new Date(b.eventDate).getTime() - now.value) / 36e5));

// Checks whether a booking is still within the free cancellation window
const canCancel = (b: BookingEntry) =>
  hoursUntilEvent(b) >= CANCEL_WINDOW_HOURS;

const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

// Formats an ISO date as a two-digit day number
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("de-DE", { day: "2-digit" });

// Formats an ISO date as a short German month abbreviation
const month = (iso: string) =>
  new Date(iso)
    .toLocaleDateString("de-DE", { month: "short" })
    .replace(".", "");

// Formats an ISO date as a full German date and time string
const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("de-DE", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }) +
  ", " +
  new Date(iso).toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  }) +
  " Uhr";

// Sends a DELETE request to cancel a booking and updates local state
async function cancelBooking(booking: BookingEntry): Promise<void> {
  const res = await fetch(
    `${API_BASE_URL}${API_ENDPOINTS.cancelBooking(booking.id)}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    },
  );
  if (!res.ok) {
    return;
  }

  booking.status = "storniert";
  confirmId.value = null;
}

// ============================================================================
// REVIEWS (Uses existing backend GET/PUT/DELETE without touching server.js)
// ============================================================================

interface ProfileReview {
  id: number;
  reviewerId: number | null;
  author: string;
  eventName: string;
  venue: string;
  linerName: string;
  rating: number;
  comment: string;
}

const myReviews = ref<ProfileReview[]>([]);
const editingReviewId = ref<number | null>(null);
const editRating = ref<number>(5);
const editComment = ref<string>("");
const deleteConfirmId = ref<number | null>(null);
const reviewNotice = ref<string>("");
const reviewSaving = ref<boolean>(false);

// Loads reviews from GET /api/reviews and filters to the logged-in user
async function loadMyReviews(): Promise<void> {
  const currentUserId = authStore.currentUser?.id;
  const currentUserName = (authStore.currentUser?.name ?? "")
    .trim()
    .toLowerCase();

  if (!currentUserId && !currentUserName) {
    myReviews.value = [];
    return;
  }

  try {
    const res = await fetch(`${API_BASE_URL}${API_ENDPOINTS.allReviews}`, {
      headers: getAuthHeaders(),
    });
    if (!res.ok) return;

    const rows = await res.json();
    const list = Array.isArray(rows) ? rows : [];

    const mapped: ProfileReview[] = list.map((raw: Record<string, unknown>) => ({
      id: Number(raw.id ?? 0),
      reviewerId:
        raw.reviewer_id !== undefined && raw.reviewer_id !== null
          ? Number(raw.reviewer_id)
          : null,
      author: String(raw.author ?? ""),
      eventName: String(raw.venue ?? "Event"),
      venue: String(raw.city ?? "Location"),
      linerName: String(raw.liner ?? "Liner"),
      rating: Number(raw.rating ?? 5),
      comment: String(raw.comment ?? ""),
    }));

    // Prefer reviewer_id if present; otherwise fall back to matching author name
    myReviews.value = mapped.filter((rev) => {
      if (currentUserId !== undefined && rev.reviewerId !== null) {
        return rev.reviewerId === Number(currentUserId);
      }
      return Boolean(
        currentUserName && rev.author.trim().toLowerCase() === currentUserName,
      );
    });
  } catch (err) {
    console.error("Failed to load user reviews:", err);
  }
}

// Opens inline edit mode with the review's current rating and comment
function startReviewEdit(rev: ProfileReview) {
  deleteConfirmId.value = null;
  reviewNotice.value = "";
  editingReviewId.value = rev.id;
  editRating.value = Math.round(rev.rating) || 5;
  editComment.value = rev.comment;
}

// Closes inline edit mode without saving
function cancelReviewEdit() {
  editingReviewId.value = null;
}

// Updates a review via PUT /api/reviews/:id (requires Basic Auth)
async function saveReviewEdit(id: number): Promise<void> {
  reviewSaving.value = true;
  reviewNotice.value = "";

  try {
    const res = await fetch(
      `${API_BASE_URL}${API_ENDPOINTS.updateReview(id)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({
          rating: Number(editRating.value),
          comment: editComment.value,
        }),
      },
    );

    if (res.status === 403) {
      reviewNotice.value = "Nur eigene Bewertungen können bearbeitet werden.";
      return;
    }

    if (!res.ok) {
      reviewNotice.value = "Bewertung konnte nicht aktualisiert werden.";
      return;
    }

    const target = myReviews.value.find((r) => r.id === id);
    if (target) {
      target.rating = Number(editRating.value);
      target.comment = editComment.value;
    }

    editingReviewId.value = null;
    reviewNotice.value = "Bewertung aktualisiert.";
  } catch {
    reviewNotice.value = "Netzwerkfehler beim Aktualisieren.";
  } finally {
    reviewSaving.value = false;
  }
}

// Deletes a review via DELETE /api/reviews/:id (requires Basic Auth)
async function deleteReview(id: number): Promise<void> {
  reviewSaving.value = true;
  reviewNotice.value = "";

  try {
    const res = await fetch(
      `${API_BASE_URL}${API_ENDPOINTS.deleteReview(id)}`,
      {
        method: "DELETE",
        headers: getAuthHeaders(),
      },
    );

    if (res.status === 403) {
      reviewNotice.value = "Nur eigene Bewertungen können gelöscht werden.";
      return;
    }

    if (!res.ok) {
      reviewNotice.value = "Bewertung konnte nicht gelöscht werden.";
      return;
    }

    myReviews.value = myReviews.value.filter((r) => r.id !== id);
    if (editingReviewId.value === id) editingReviewId.value = null;
    deleteConfirmId.value = null;
    reviewNotice.value = "Bewertung gelöscht.";
  } catch {
    reviewNotice.value = "Netzwerkfehler beim Löschen.";
  } finally {
    reviewSaving.value = false;
  }
}

// ============================================================================
// LIFECYCLE
// ============================================================================

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now();
  }, 60_000);
  void loadBookingsFromApi();
  void loadMyReviews();
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
</script>

<style scoped>
.meine-seite {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
}

.ms-reviews {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 1.25rem 4rem;
  color: var(--text-primary);
}

.ms-reviews-head h2 {
  margin: 0 0 0.4rem;
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
}

.ms-kicker {
  margin: 0 0 0.4rem;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
}

.ms-sub {
  margin: 0 0 1.75rem;
  color: var(--text-secondary);
}

.ms-stats {
  display: flex;
  flex-wrap: wrap;
  gap: 2rem;
  margin: 0 0 1.75rem;
}

.ms-stats div {
  display: flex;
  flex-direction: column-reverse;
}

.ms-stats dd {
  margin: 0;
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1;
}

.ms-stats dt {
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.ms-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.25rem;
}

.ms-tab {
  min-height: 44px;
  padding: 0.5rem 1.2rem;
  border-radius: 999px;
  border: 2px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-primary);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.ms-tab:hover:not(:disabled) {
  background: var(--bg-navbar-hover);
}

.ms-tab[aria-pressed="true"] {
  background: var(--text-primary);
  color: var(--bg-page);
  border-color: var(--text-primary);
}

.ms-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.25rem;
}

.ms-card {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: 1.25rem;
  align-items: start;
  padding: 1.25rem;
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.ms-date {
  min-width: 72px;
  padding: 0.7rem 0.5rem;
  border-radius: 14px;
  text-align: center;
  color: var(--text-primary);
}

.ms-date strong {
  display: block;
  font-size: 1.9rem;
  line-height: 1;
}

.ms-date span {
  text-transform: uppercase;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.05em;
}

.ms-main h2 {
  margin: 0;
  font-size: 1.35rem;
}

.ms-main p {
  margin: 0;
}

.ms-venue {
  color: var(--text-secondary);
}

.ms-when {
  color: var(--text-muted);
  font-size: 0.95rem;
}

.ms-liner {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.9rem;
}

.ms-avatar {
  flex: none;
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  border-radius: 50%;
  font-weight: 700;
  color: var(--avatar-ink);
}

.av-as {
  background: var(--avatar-as-bg);
}

.av-mk {
  background: var(--avatar-mk-bg);
}

.av-jr {
  background: var(--avatar-jr-bg);
}

.ms-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  color: var(--text-secondary);
  font-size: 0.9rem;
}

.ms-verified {
  padding: 0 0.6rem;
  border-radius: 999px;
  background: var(--badge-verified-bg);
  color: var(--badge-verified-text);
  font-weight: 700;
}

.ms-star span[aria-hidden] {
  color: var(--badge-star);
}

.ms-status {
  display: inline-block;
  margin-top: 0.9rem !important;
  padding: 0.15rem 0.85rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.95rem;
  color: var(--text-primary);
}

.tone-green {
  background: var(--card-green);
}

.tone-purple {
  background: var(--card-purple);
}

.tone-peach {
  background: var(--card-peach);
}

.ms-side {
  display: grid;
  gap: 0.6rem;
  justify-items: end;
  text-align: right;
}

.ms-price {
  font-size: 1.6rem;
  line-height: 1;
}

.ms-btn {
  min-height: 44px;
  padding: 0.5rem 1.1rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}

.ms-btn.ghost {
  background: transparent;
  color: var(--text-primary);
  border-color: var(--border-subtle);
}

.ms-btn.ms-danger {
  background: var(--card-peach);
  border-color: var(--shadow-brutal);
}

.ms-btn:hover:not(:disabled) {
  background: var(--bg-navbar-hover);
  color: var(--text-primary);
}

.ms-btn:disabled,
.ms-tab:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.ms-confirm p {
  margin: 0 0 0.4rem;
  font-weight: 700;
}

.ms-confirm div {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
}

.ms-review-notice {
  margin: 0 0 1rem;
  padding: 0.65rem 1rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  background: var(--card-green);
  font-weight: 700;
}

.ms-review-comment {
  margin-top: 0.75rem !important;
  color: var(--text-secondary);
}

.ms-review-edit {
  display: grid;
  gap: 0.75rem;
  margin-top: 0.85rem;
}

.ms-rating-picker,
.ms-confirm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.ms-textarea {
  width: 100%;
  box-sizing: border-box;
  padding: 0.7rem 0.85rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  background: var(--bg-page);
  color: var(--text-primary);
  font: inherit;
  resize: vertical;
}

.ms-empty {
  color: var(--text-secondary);
}

:is(.ms-tab, .ms-btn):focus-visible {
  outline: 3px solid var(--accent-purple);
  outline-offset: 3px;
}

@media (max-width: 700px) {
  .ms-card {
    grid-template-columns: auto 1fr;
  }

  .ms-side {
    grid-column: 1 / -1;
    justify-items: start;
    text-align: left;
  }

  .ms-confirm div {
    justify-content: flex-start;
  }
}

.profile-actions {
  position: absolute;
  top: 5.5rem;
  right: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  z-index: 10;
}

.logout-btn,
.change-btn {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  font-weight: 700;
  font-family: sans-serif;
  padding: 12px 24px;
  border: 2px solid var(--shadow-brutal);
  border-radius: 9999px;
  box-shadow: 4px 4px 0px var(--shadow-brutal);
  cursor: pointer;
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease;
}

.logout-btn:active,
.change-btn:active {
  box-shadow: 0px 0px 0px var(--shadow-brutal);
  transform: translate(4px, 4px);
}
</style>