<template>
  <section class="liner-buchen">
    <span class="badge">BYEBYELINE · BUCHUNG</span>
    <h1>Liner buchen</h1>
    <p class="subtitle">
      Wähle dein Event und das passende Zeitpaket. Kostenlose Stornierung bis 48
      Std. vorher.
    </p>

    <div class="layout">
      <div v-if="!isReviewing && !isConfirmed" class="card">
        <h2>1. Event & Startzeit</h2>

        <label class="field">
          <span>Event</span>
          <select v-model="selectedEventId">
            <option disabled value="">Event auswählen...</option>
            <option v-for="event in events" :key="event.id" :value="event.id">
              {{ event.artist }} – {{ event.venue }} ({{
                event.dateLabel || event.event_date
              }})
            </option>
          </select>
        </label>

        <label class="field">
          <span>Gewünschte Startzeit</span>
          <input type="time" v-model="arrivalTime" />
        </label>

        <label class="field">
          <span>Liner auswählen</span>
          <select v-model="selectedLinerId">
            <option disabled value="">Liner auswählen...</option>
            <option v-for="liner in liners" :key="liner.id" :value="liner.id">
              {{ liner.name }}
            </option>
          </select>
        </label>

        <h2>2. Zeitpaket wählen</h2>
        <div class="packages-grid">
          <button
            v-for="pkg in packages"
            :key="pkg.id"
            type="button"
            class="pkg-option"
            :class="{ active: selectedPackageId === pkg.id }"
            @click="selectedPackageId = pkg.id"
          >
            <div class="pkg-top">
              <strong>{{ pkg.name }}</strong>
              <span class="pkg-price"
                >{{ pkg.price.toFixed(2).replace(".", ",") }} €</span
              >
            </div>
            <span class="pkg-duration">{{ pkg.duration }}</span>
          </button>
        </div>

        <div class="services">
          <p class="label">Zusatzoptionen (optional)</p>
          <label
            v-for="service in services"
            :key="service.id"
            class="check-item"
          >
            <input
              type="checkbox"
              :value="service.id"
              v-model="selectedServiceIds"
            />
            <span>{{ service.name }}</span>
            <strong>+{{ service.price.toFixed(2).replace(".", ",") }} €</strong>
          </label>
        </div>
      </div>

      <div v-else-if="isReviewing && !isConfirmed" class="card confirm-box">
        <span class="step-tag">ZAHLUNG & ABSCHLUSS</span>
        <h2>Fast fertig</h2>
        <p class="confirm-lead">
          Prüfe kurz deine Auswahl und wähle eine Zahlungsart aus.
        </p>

        <div class="review-list">
          <p>
            <strong>Event:</strong> {{ selectedEvent?.artist }} –
            {{ selectedEvent?.venue }} ({{
              selectedEvent?.dateLabel || selectedEvent?.event_date
            }})
          </p>
          <p v-if="selectedLiner">
            <strong>Liner:</strong> {{ selectedLiner.name }}
          </p>
          <p><strong>Startzeit:</strong> {{ arrivalTime }} Uhr</p>
          <p>
            <strong>Paket:</strong> {{ selectedPackage?.name }} –
            {{ selectedPackage?.duration }} ({{
              selectedPackage?.price.toFixed(2).replace(".", ",")
            }}
            €)
          </p>
          <p v-if="selectedServices.length">
            <strong>Zusatzoptionen:</strong>
            {{
              selectedServices
                .map(
                  (s) =>
                    `${s.name} (+${s.price.toFixed(2).replace(".", ",")} €)`,
                )
                .join(", ")
            }}
          </p>
          <p>
            <strong>Gesamt:</strong>
            {{ totalPrice.toFixed(2).replace(".", ",") }} € (inkl. MwSt.)
          </p>
        </div>

        <div class="payment-box">
          <p class="label">Zahlungsart</p>
          <div class="payment-options">
            <button
              v-for="method in paymentMethods"
              :key="method.id"
              type="button"
              class="pay-pill"
              :class="{ active: selectedPaymentId === method.id }"
              @click="selectedPaymentId = method.id"
            >
              {{ method.label }}
            </button>
          </div>
          <p class="payment-hint">
            Hinweis: Zahlungsabwicklung erfolgt im Frontend-Entwurf ohne echte
            Abbuchung.
          </p>
        </div>

        <p v-if="bookingError" class="error-note">{{ bookingError }}</p>

        <div class="confirm-actions">
          <button
            type="button"
            class="btn"
            :disabled="isSubmitting"
            @click="confirmBooking"
          >
            {{ isSubmitting ? "Wird gespeichert..." : "Jetzt buchen" }}
          </button>
          <button
            type="button"
            class="btn-secondary"
            @click="isReviewing = false"
          >
            Zurück
          </button>
        </div>
      </div>

      <div v-else class="card success-box">
        <span class="step-tag success">ERLEDIGT</span>
        <h2>Buchung erfasst</h2>
        <p class="confirm-lead">
          Deine Auswahl für
          <strong
            >{{ selectedEvent?.artist }} – {{ selectedEvent?.venue }}</strong
          >
          am
          <strong>{{
            selectedEvent?.dateLabel || selectedEvent?.event_date
          }}</strong>
          ab <strong>{{ arrivalTime }} Uhr</strong> ist vorgemerkt.
        </p>

        <div class="review-list">
          <p>
            <strong>Paket:</strong> {{ selectedPackage?.name }} ({{
              selectedPackage?.duration
            }})
          </p>
          <p v-if="selectedServices.length">
            <strong>Zusatzoptionen:</strong>
            {{ selectedServices.map((s) => s.name).join(", ") }}
          </p>
          <p><strong>Zahlungsart:</strong> {{ selectedPayment?.label }}</p>
          <p>
            <strong>Gesamt:</strong>
            {{ totalPrice.toFixed(2).replace(".", ",") }} € (inkl. MwSt.)
          </p>
          <p><strong>Storno:</strong> Kostenlos bis 48 Std. vorher</p>
        </div>

        <button type="button" class="btn-secondary" @click="resetBookingFlow">
          Neue Buchung
        </button>
      </div>

      <aside class="card summary">
        <h2>Deine Auswahl</h2>

        <div v-if="selectedEvent" class="details">
          <p>
            <strong>Event:</strong> {{ selectedEvent.artist }} –
            {{ selectedEvent.venue }}
          </p>
          <p v-if="selectedLiner">
            <strong>Liner:</strong> {{ selectedLiner.name }}
          </p>
          <p>
            <strong>Datum:</strong>
            {{ selectedEvent.dateLabel || selectedEvent.event_date }}
          </p>
          <p><strong>Startzeit:</strong> {{ arrivalTime }} Uhr</p>
        </div>
        <p v-else class="placeholder">Noch kein Event ausgewählt.</p>

        <div v-if="selectedPackage" class="details">
          <p><strong>Paket:</strong> {{ selectedPackage.name }}</p>
          <p><strong>Rahmen:</strong> {{ selectedPackage.duration }}</p>
          <p>
            <strong>Paketpreis:</strong>
            {{ selectedPackage.price.toFixed(2).replace(".", ",") }} €
          </p>
        </div>
        <p v-else class="placeholder">Noch kein Paket gewählt.</p>

        <div v-if="selectedServices.length" class="details">
          <p v-for="s in selectedServices" :key="s.id">
            + {{ s.name }} ({{ s.price.toFixed(2).replace(".", ",") }} €)
          </p>
        </div>

        <div class="total">
          <span>Gesamt (inkl. MwSt.)</span>
          <strong>{{ totalPrice.toFixed(2).replace(".", ",") }} €</strong>
        </div>

        <p class="cancel-note">Kostenlose Stornierung bis 48 Std. vorher.</p>

        <button
          v-if="!isReviewing && !isConfirmed"
          type="button"
          class="btn"
          :disabled="!canContinue"
          @click="goToReview"
        >
          Weiter zur Buchung
        </button>
      </aside>
    </div>

    <div class="unsure-box">
      <p>
        Unsicher, welches Paket zu dir passt? Schau dir die genauen Vorteile auf
        unserer Services-Seite an.
      </p>
      <RouterLink to="/subpages/services" class="unsure-link">
        Mehr zu unseren Services →
      </RouterLink>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { RouterLink } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const authStore = useAuthStore();
const API_BASE_URL = "http://localhost:3000";

const events = ref([]);
const liners = ref([]);
const selectedEventId = ref("");
const selectedLinerId = ref("");
const arrivalTime = ref("10:00");
const isSubmitting = ref(false);
const bookingError = ref("");

// Optional add-ons aligned with services_options.vue
const services = ref([
  { id: "updates", name: "Live Updates", price: 4.9 },
  { id: "rain", name: "Regenschutz", price: 7.0 },
  { id: "powerbank", name: "Powerbank", price: 8.0 },
  { id: "snackbox", name: "Snack Box", price: 14.9 },
]);
const selectedServiceIds = ref([]);

const packages = ref([
  {
    id: "quick-spot",
    name: "Quick Spot",
    duration: "Bis zu 2 Stunden",
    price: 19.9,
  },
  {
    id: "fan-pass",
    name: "Fan-Pass",
    duration: "Bis zu 5 Stunden",
    price: 39.9,
  },
  {
    id: "first-row-pro",
    name: "First-Row Pro",
    duration: "Bis zu 9 Stunden",
    price: 69.9,
  },
]);

const paymentMethods = ref([
  { id: "card", label: "Karte" },
  { id: "paypal", label: "PayPal" },
  { id: "klarna", label: "Klarna / Sofort" },
]);

const selectedPackageId = ref("fan-pass");
const selectedPaymentId = ref("card");
const isReviewing = ref(false);
const isConfirmed = ref(false);

const selectedEvent = computed(
  () => events.value.find((e) => e.id === selectedEventId.value) || null,
);

const selectedLiner = computed(
  () => liners.value.find((l) => l.id === selectedLinerId.value) || null,
);

const selectedPackage = computed(
  () => packages.value.find((p) => p.id === selectedPackageId.value) || null,
);

const selectedServices = computed(() =>
  services.value.filter((s) => selectedServiceIds.value.includes(s.id)),
);

const selectedPayment = computed(
  () =>
    paymentMethods.value.find((m) => m.id === selectedPaymentId.value) ||
    paymentMethods.value[0],
);

const servicesTotal = computed(() =>
  selectedServices.value.reduce((sum, s) => sum + (s.price || 0), 0),
);

const totalPrice = computed(() => {
  const pkgCost = selectedPackage.value ? selectedPackage.value.price || 0 : 0;
  return pkgCost + servicesTotal.value;
});

const canContinue = computed(() =>
  Boolean(selectedEvent.value && selectedPackage.value),
);

const goToReview = () => {
  if (!canContinue.value) return;
  bookingError.value = "";
  isReviewing.value = true;
  isConfirmed.value = false;
};

const resetBookingFlow = () => {
  selectedServiceIds.value = [];
  bookingError.value = "";
  isReviewing.value = false;
  isConfirmed.value = false;
};

// Loads available events and liners in parallel and sets default selections
async function loadBookingOptions() {
  try {
    const [eventsRes, linersRes] = await Promise.all([
      fetch(`${API_BASE_URL}/api/events?limit=50`),
      fetch(`${API_BASE_URL}/api/users?role=liner`),
    ]);

    if (eventsRes.ok) {
      const eventsPayload = await eventsRes.json();
      events.value = Array.isArray(eventsPayload)
        ? eventsPayload
        : eventsPayload.data || [];
      if (events.value.length && !selectedEventId.value) {
        selectedEventId.value = events.value[0].id;
      }
    }

    if (linersRes.ok) {
      const linersData = await linersRes.json();
      liners.value = Array.isArray(linersData) ? linersData : [];
      if (liners.value.length && !selectedLinerId.value) {
        selectedLinerId.value = liners.value[0].id;
      }
    }
  } catch {
    bookingError.value = "Events oder Liner konnten nicht geladen werden.";
  }
}

onMounted(() => {
  void loadBookingOptions();
});

// Reads Basic Auth header from Pinia store or localStorage fallback
function getAuthHeader() {
  return authStore.authHeader || localStorage.getItem("bbl_auth_header") || "";
}

// Validates auth and selection, then submits the booking via POST
const confirmBooking = async () => {
  if (!selectedEvent.value || !selectedPackage.value) return;

  const authHeader = getAuthHeader();
  if (!authHeader) {
    bookingError.value =
      "Bitte zuerst einloggen, um eine Buchung abzuschicken.";
    return;
  }

  isSubmitting.value = true;
  bookingError.value = "";

  const extrasText = selectedServices.value.length
    ? ` | Zusatzoptionen: ${selectedServices.value.map((s) => s.name).join(", ")}`
    : "";

  try {
    const res = await fetch(`${API_BASE_URL}/api/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: authHeader,
      },
      body: JSON.stringify({
        event_id: selectedEvent.value.id,
        waiter_id: selectedLinerId.value ? Number(selectedLinerId.value) : null,
        title: `${selectedEvent.value.artist} – ${selectedEvent.value.venue}`,
        description: `Paket: ${selectedPackage.value.name} (${selectedPackage.value.duration})${extrasText}`,
        city: selectedEvent.value.city,
        category: selectedEvent.value.genre || "Event",
        date: selectedEvent.value.event_date,
        start_time: arrivalTime.value,
        duration_hours: 3,
        offered_price: Number(totalPrice.value.toFixed(2)),
      }),
    });

    const data = await res.json();
    if (!res.ok) {
      bookingError.value = data.error || "Buchung fehlgeschlagen.";
      return;
    }

    isConfirmed.value = true;
  } catch {
    bookingError.value = "Netzwerkfehler beim Speichern der Buchung.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.liner-buchen {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
}

.badge {
  display: inline-block;
  margin: 0 0 0.45rem;
  padding: 0.22rem 0.75rem;
  border-radius: 999px;
  border: 2px solid var(--shadow-brutal);
  background: var(--icon-lime);
  color: var(--avatar-ink);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.liner-buchen h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(2rem, 5vw, 3rem);
  font-weight: 700;
  line-height: 1.1;
}

.subtitle {
  margin: 0 0 1.75rem;
  max-width: 68ch;
  color: var(--text-secondary);
}

.layout {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 1.25rem;
  align-items: start;
}

.card {
  padding: 1.25rem;
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.card h2 {
  margin: 1.35rem 0 0.75rem;
  font-size: 1.25rem;
  font-weight: 700;
}

.card h2:first-child {
  margin-top: 0;
}

.step-tag {
  display: inline-block;
  margin-bottom: 0.55rem;
  padding: 0.18rem 0.75rem;
  border-radius: 999px;
  border: 1.5px solid var(--shadow-brutal);
  background: var(--card-purple);
  color: var(--text-primary);
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.step-tag.success {
  background: var(--card-green);
}

.confirm-lead {
  margin: 0 0 1rem;
  color: var(--text-secondary);
  line-height: 1.55;
}

.review-list {
  padding: 1rem;
  border-radius: 14px;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-card-muted);
  color: var(--text-secondary);
  font-size: 0.94rem;
}

.review-list p {
  margin: 0.35rem 0;
}

.review-list strong {
  color: var(--text-primary);
  font-weight: 700;
}

.payment-box {
  margin-top: 1.1rem;
}

.payment-options {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pay-pill {
  min-height: 40px;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  border: 2px solid var(--border-subtle);
  background: var(--bg-surface);
  color: var(--text-primary);
  font: inherit;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
}

.pay-pill:hover {
  background: var(--bg-navbar-hover);
}

.pay-pill.active {
  background: var(--text-primary);
  color: var(--bg-page);
  border-color: var(--text-primary);
}

.payment-hint {
  margin: 0.55rem 0 0;
  color: var(--text-muted);
  font-size: 0.82rem;
}

.error-note {
  margin: 1rem 0 0;
  padding: 0.65rem 0.9rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--card-peach);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 600;
}

.confirm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.15rem;
}

.confirm-actions .btn {
  flex: 1 1 200px;
  width: auto;
  margin-top: 0;
}

.btn-secondary {
  min-height: 44px;
  padding: 0.55rem 1.1rem;
  border-radius: 12px;
  border: 2px solid var(--border-subtle);
  background: transparent;
  color: var(--text-primary);
  font: inherit;
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
}

.btn-secondary:hover {
  background: var(--bg-navbar-hover);
}

.success-box .btn-secondary {
  margin-top: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  margin-bottom: 0.95rem;
  font-size: 0.92rem;
  font-weight: 600;
}

.field input,
.field select {
  padding: 0.7rem 0.85rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--bg-page);
  color: var(--text-primary);
  font: inherit;
  font-size: 0.95rem;
}

.field input:focus-visible,
.field select:focus-visible,
:is(.btn, .btn-secondary, .pay-pill, .pkg-option):focus-visible {
  outline: 3px solid var(--accent-purple);
  outline-offset: 2px;
}

.packages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.pkg-option {
  padding: 0.9rem;
  border-radius: 14px;
  border: 2px solid var(--shadow-brutal);
  background: var(--bg-surface);
  color: var(--text-primary);
  font: inherit;
  text-align: left;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.pkg-option:hover {
  background: var(--bg-card-muted);
}

.pkg-option.active {
  background: var(--card-purple);
  box-shadow: 3px 3px 0 var(--shadow-brutal);
}

.pkg-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.4rem;
  font-size: 0.95rem;
}

.pkg-top strong,
.pkg-price {
  font-weight: 700;
}

.pkg-duration {
  color: var(--text-secondary);
  font-size: 0.82rem;
}

.services {
  margin-top: 1.35rem;
}

.label {
  margin: 0 0 0.6rem;
  font-size: 0.92rem;
  font-weight: 700;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.7rem 0.85rem;
  margin-bottom: 0.55rem;
  border-radius: 12px;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-card-muted);
  cursor: pointer;
}

.check-item input[type="checkbox"] {
  accent-color: var(--accent-purple);
  width: 16px;
  height: 16px;
}

.check-item strong {
  margin-left: auto;
  font-weight: 700;
}

.summary {
  background: var(--bg-card-muted);
  position: sticky;
  top: 84px;
}

.details {
  border-top: 1.5px solid var(--border-subtle);
  padding-top: 0.7rem;
  margin-top: 0.7rem;
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.details p {
  margin: 0.25rem 0;
}

.details strong {
  color: var(--text-primary);
  font-weight: 700;
}

.placeholder {
  margin: 0.45rem 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 0.8rem;
  border-top: 2px solid var(--shadow-brutal);
  font-size: 1.1rem;
  font-weight: 700;
}

.cancel-note {
  margin: 0.55rem 0 0;
  color: var(--text-secondary);
  font-size: 0.82rem;
}

.btn {
  width: 100%;
  min-height: 44px;
  margin-top: 1rem;
  padding: 0.65rem 1.1rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  font: inherit;
  font-size: 0.95rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--shadow-brutal);
}

.btn:hover:not(:disabled) {
  background: var(--bg-navbar-hover);
  color: var(--text-primary);
}

.btn:disabled {
  background: var(--bg-surface);
  color: var(--text-muted);
  border-color: var(--border-subtle);
  box-shadow: none;
  cursor: not-allowed;
}

.unsure-box {
  margin-top: 1.5rem;
  padding: 1.1rem 1.25rem;
  border-radius: 18px;
  border: 2px solid var(--shadow-brutal);
  background: var(--bg-surface);
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.unsure-box p {
  margin: 0;
  color: var(--text-secondary);
  font-size: 0.94rem;
}

.unsure-link {
  color: var(--text-primary);
  font-size: 0.92rem;
  font-weight: 700;
  text-decoration: underline;
  white-space: nowrap;
}

@media (max-width: 860px) {
  .layout,
  .packages-grid {
    grid-template-columns: 1fr;
  }

  .summary {
    position: static;
  }
}
</style>