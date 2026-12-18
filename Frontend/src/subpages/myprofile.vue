<template>
  <button class="logout-btn" type="button" @click="handleLogout">
    Ausloggen
  </button>

  <section class="meine-seite" aria-labelledby="ms-title">
    <header class="ms-head">
      <p class="ms-kicker">Mein Konto</p>
      <h1 id="ms-title">Meine Seite</h1>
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
              <span v-else class="ms-meta"
                >Stornierfrist (&lt; 48 Std) abgelaufen</span
              >
            </template>
          </div>
        </article>
      </li>
    </ul>

    <p v-if="!visibleBookings.length" class="ms-empty">
      Keine Buchungen in dieser Ansicht.
    </p>
  </section>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = useRouter();
const authStore = useAuthStore();

const handleLogout = () => {
  authStore.logout(); // Löscht User & Auth-Header im Store + localStorage
  router.push("/subpages/home"); // Leitet zur Login-Seite weiter
};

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

const API_BASE_URL = "http://localhost:3000";

const API_ENDPOINTS = {
  bookings: "/api/bookings",
  cancelBooking: (id: number) => `/api/bookings/${id}`,
};

const API_PARAMS = {
  limit: 50,
  userId: null as number | string | null,
};

// Stornierfrist in Stunden vor dem Event (`eventDate`)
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

//Baut die vollständige API-URL für den Buchungsabruf zusammen.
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
// Liefert den Authorization-Header für Basic Auth aus dem Auth-Store oder Fallback-weise aus dem localStorage.
function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {};
  const authHeader =
    authStore.authHeader || localStorage.getItem("bbl_auth_header");
  if (authHeader) {
    headers.Authorization = authHeader;
  }
  return headers;
}
//Wandelt einen Statuswert aus der API in den internen BookingStatus ("gebucht", "erledigt" oder "storniert") um.
function mapApiStatus(rawStatus: unknown): BookingStatus {
  const value = String(rawStatus ?? "");
  if (value === "completed" || value === "erledigt") return "erledigt";
  if (value === "cancelled" || value === "storniert") return "storniert";
  return "gebucht";
}
//Normalisiert ein rohes Buchungsobjekt aus dem Backend in das Frontend-Format BookingEntry und markiert vergangene Buchungen als erledigt.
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
//lädt die Buchungen aus Backend
async function loadBookingsFromApi(): Promise<void> {
  try {
    const res = await fetch(buildBookingsUrl(), {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      throw new Error(`Fehler beim Laden (${res.status})`);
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
    console.error("Fehler beim Laden der Buchungen:", err);
    bookings.value = [];
  }
}

onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now();
  }, 60_000);
  void loadBookingsFromApi();
});

onUnmounted(() => {
  if (timer) clearInterval(timer);
});
// Zählt, wie viele Buchungen aktuell den übergebenen Status besitzen.
const count = (status: BookingStatus) =>
  bookings.value.filter((b) => b.status === status).length;
// Berechnet reaktiv die Gesamtsumme aller aktuell als "gebucht" markierten Buchungen.
const securedAmount = computed(() =>
  bookings.value
    .filter((b) => b.status === "gebucht")
    .reduce((sum, b) => sum + b.price, 0),
);
// Filtert die Buchungen nach dem aktiven Tab und sortiert sie chronologisch nach Event-Datum.
const visibleBookings = computed(() =>
  bookings.value
    .filter((b) => b.status === activeFilter.value)
    .sort(
      (a, b) =>
        new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime(),
    ),
);
// Berechnet die verbleibenden vollen Stunden bis zum Event-Start (mindestens 0).
const hoursUntilEvent = (b: BookingEntry) =>
  Math.max(0, Math.floor((new Date(b.eventDate).getTime() - now.value) / 36e5));
// Prüft, ob für eine Buchung noch genügend Zeit bis zum Event verbleibt, um die Stornierfrist einzuhalten.
const canCancel = (b: BookingEntry) =>
  hoursUntilEvent(b) >= CANCEL_WINDOW_HOURS;

const euro = new Intl.NumberFormat("de-DE", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

// Formatiert ein ISO-Datum als zweistellige Tageszahl im deutschen Format.
const day = (iso: string) =>
  new Date(iso).toLocaleDateString("de-DE", { day: "2-digit" });

// Formatiert ein ISO-Datum als abgekürzten deutschen Monatsnamen ohne Punkt.
const month = (iso: string) =>
  new Date(iso)
    .toLocaleDateString("de-DE", { month: "short" })
    .replace(".", "");
// Formatiert ein ISO-Datum als ausgeschriebenes deutsches Datum inklusive Uhrzeit.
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
// Sendet eine DELETE-Anfrage zum Stornieren einer Buchung ans Backend und aktualisiert bei Erfolg Status und Bestätigungsdialog.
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
</script>

<style scoped>
.meine-seite {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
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

.ms-tab:hover {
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

.ms-btn:hover {
  background: var(--bg-navbar-hover);
  color: var(--text-primary);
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

.logout-btn {
  position: absolute;
  top: 5.5rem;
  right: 1.5rem;

  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  font-weight: 700;
  font-family: sans-serif;
  padding: 12px 24px;
  border: 2px solid var(--shadow-brutal);
  border-radius: 9999px;
  /* Macht die Form pillenartig */

  box-shadow: 4px 4px 0px var(--shadow-brutal);

  cursor: pointer;
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease;
}

/* Klick-Effekt: Der Button drückt sich nach unten */
.logout-btn:active {
  box-shadow: 0px 0px 0px var(--shadow-brutal);
  transform: translate(4px, 4px);
}
</style>
