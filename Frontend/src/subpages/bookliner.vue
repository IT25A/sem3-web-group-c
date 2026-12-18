<template>
  <section class="liner-buchen">
    <span class="badge">BYEBYELINE · BUCHUNG</span>
    <h1>Liner buchen</h1>
    <p class="subtitle">
      Wähle dein Event und das passende Zeitpaket. Kostenlose Stornierung bis 48
      Std. vorher.
    </p>

    <div class="layout">
      <!-- Schritt 1: Auswahl von Event, Startzeit, Liner, Paket & Zusatzoptionen -->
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

      <!-- Schritt 2: Zusammenfassung + Zahlungsmethode -->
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

      <!-- Schritt 3: Bestätigung -->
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

      <!-- Rechte Spalte -->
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

// Zusatzoptionen (nur Frontend, abgestimmt auf services_options.vue)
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
// Lädt parallel verfügbare Events und Liner vom Backend und setzt initiale Standardauswahlen.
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
  } catch (err) {
    bookingError.value = "Events oder Liner konnten nicht geladen werden.";
  }
}

onMounted(() => {
  void loadBookingOptions();
});
// Liest den Basic-Auth-Header aus dem Auth-Store oder alternativ aus dem localStorage aus.
function getAuthHeader() {
  return authStore.authHeader || localStorage.getItem("bbl_auth_header") || "";
}
// Validiert Login und Auswahl, sendet die neue Buchung per POST an die API und verwaltet Lade- sowie Fehlerstatus.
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
  } catch (err) {
    bookingError.value = "Netzwerkfehler beim Speichern der Buchung.";
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.liner-buchen {
  max-width: 1050px;
  margin: 0 auto;
  padding: 2rem 1.25rem 4rem;
}

.badge {
  display: inline-block;
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.1em;
  padding: 0.35rem 0.85rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

.liner-buchen h1 {
  font-size: 2.1rem;
  font-weight: 800;
  margin: 0 0 0.45rem;
}

.subtitle {
  color: var(--text-secondary);
  margin: 0 0 2rem;
  font-size: 1rem;
}

.layout {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 1.75rem;
  align-items: start;
}

.card {
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.5rem;
  box-shadow: 5px 5px 0 var(--shadow-brutal);
}

.card h2 {
  font-size: 1.15rem;
  font-weight: 800;
  margin: 1.5rem 0 0.85rem;
}

.card h2:first-child {
  margin-top: 0;
}

.step-tag {
  display: inline-block;
  background-color: var(--bg-pill);
  color: var(--accent-purple-deep);
  border: 1.5px solid var(--shadow-brutal);
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.7rem;
  margin-bottom: 0.6rem;
}

.step-tag.success {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
}

.confirm-lead {
  color: var(--text-secondary);
  font-size: 0.96rem;
  line-height: 1.55;
  margin: 0 0 1.1rem;
}

.review-list {
  background-color: var(--bg-card-muted);
  border: 1.5px solid var(--border-subtle);
  border-radius: 12px;
  padding: 1rem;
  font-size: 0.94rem;
  color: var(--text-secondary);
}

.review-list p {
  margin: 0.4rem 0;
}

.review-list strong {
  color: var(--text-primary);
}

.payment-box {
  margin-top: 1.15rem;
}

.payment-options {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
}

.pay-pill {
  padding: 0.55rem 1rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  background-color: var(--bg-card-muted);
  color: var(--text-primary);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
}

.pay-pill:hover {
  background-color: var(--bg-pill);
}

.pay-pill.active {
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  box-shadow: 2px 2px 0 var(--shadow-brutal);
}

.payment-hint {
  font-size: 0.8rem;
  color: var(--text-muted);
  margin: 0.55rem 0 0;
}

.error-note {
  color: #b91c1c;
  font-size: 0.9rem;
  font-weight: 700;
  margin: 1rem 0 0;
}

.confirm-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.25rem;
}

.btn-secondary {
  padding: 0.75rem 1.15rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  background-color: var(--bg-card-muted);
  color: var(--text-primary);
  font-size: 0.92rem;
  font-weight: 700;
  cursor: pointer;
}

.btn-secondary:hover {
  background-color: var(--bg-pill);
}

.field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin-bottom: 1rem;
  font-size: 0.92rem;
  font-weight: 700;
}

.field input,
.field select {
  padding: 0.7rem 0.85rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 10px;
  background-color: var(--bg-card-muted);
  color: var(--text-primary);
  font-size: 0.95rem;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--accent-purple-deep);
  box-shadow: 3px 3px 0 var(--accent-purple-deep);
}

.packages-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
}

.pkg-option {
  text-align: left;
  padding: 0.9rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  background-color: var(--bg-card-muted);
  color: var(--text-primary);
  cursor: pointer;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  transition: transform 0.15s ease;
}

.pkg-option:hover {
  transform: translateY(-2px);
  background-color: var(--bg-pill);
}

.pkg-option.active {
  background-color: var(--card-purple);
  box-shadow: 3px 3px 0 var(--shadow-brutal);
}

.pkg-top {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 0.4rem;
  font-size: 0.95rem;
}

.pkg-price {
  font-weight: 800;
  color: var(--accent-purple-deep);
  white-space: nowrap;
}

.pkg-duration {
  font-size: 0.82rem;
  color: var(--text-secondary);
}

.services {
  margin-top: 1.5rem;
}

.label {
  font-weight: 700;
  font-size: 0.92rem;
  margin: 0 0 0.65rem;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.7rem 0.85rem;
  margin-bottom: 0.55rem;
  border: 1.5px solid var(--border-subtle);
  border-radius: 10px;
  background-color: var(--bg-card-muted);
  cursor: pointer;
}

.check-item input[type="checkbox"] {
  accent-color: var(--accent-purple-deep);
  width: 16px;
  height: 16px;
}

.check-item strong {
  margin-left: auto;
  color: var(--accent-purple-deep);
}

.summary {
  background-color: var(--bg-card-muted);
  position: sticky;
  top: 84px;
}

.details {
  border-top: 1.5px solid var(--border-subtle);
  padding-top: 0.75rem;
  margin-top: 0.75rem;
  font-size: 0.92rem;
  color: var(--text-secondary);
}

.details p {
  margin: 0.3rem 0;
}

.details strong {
  color: var(--text-primary);
}

.placeholder {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0.45rem 0;
}

.total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 2px solid var(--shadow-brutal);
  margin-top: 1rem;
  padding-top: 0.85rem;
  font-size: 1.1rem;
  font-weight: 800;
}

.cancel-note {
  font-size: 0.82rem;
  color: var(--text-secondary);
  margin: 0.6rem 0 0;
}

.btn {
  width: 100%;
  margin-top: 1.1rem;
  padding: 0.85rem 1rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  font-size: 0.98rem;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.btn:hover:not(:disabled) {
  background-color: var(--accent-purple);
}

.btn:active:not(:disabled) {
  transform: translate(3px, 3px);
  box-shadow: 1px 1px 0 var(--shadow-brutal);
}

.btn:disabled {
  background-color: var(--bg-navbar);
  color: var(--text-muted);
  box-shadow: none;
  cursor: not-allowed;
}

.unsure-box {
  margin-top: 1.75rem;
  padding: 1.1rem 1.35rem;
  background-color: var(--bg-card-muted);
  border: 2px solid var(--shadow-brutal);
  border-radius: 16px;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.unsure-box p {
  margin: 0;
  font-size: 0.94rem;
  color: var(--text-secondary);
}

.unsure-link {
  font-weight: 800;
  font-size: 0.92rem;
  color: var(--accent-purple-deep);
  text-decoration: none;
  white-space: nowrap;
}

.unsure-link:hover {
  text-decoration: underline;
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
