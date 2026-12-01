<template>
  <!-- 1. HERO SECTION -->
  <section class="hero-section">
    <div class="page-container">
      <div class="left">
        <button class="cta-button">PLATZ SICHERN. ZEIT GENIESSEN!</button>
        <h1 class="headline">
          DU FEIERST, <br />
          <span class="highlight">WIR STEHEN AN</span>
        </h1>
        <p class="hero-description">
          Buche verifizierte Queue-Pros für dein nächstes Konzert. Dein Platz
          wartet schon auf dich – Snacks, Updates und gute Sicht inklusive
        </p>
        <div class="btnhook">
          <buttonBookLiner>
            <span>Liner buchen</span>
          </buttonBookLiner>
          <buttonBookLiner>
            <span>Wie es funktioniert</span>
          </buttonBookLiner>
        </div>
        <div class="sellpoint">
          <p>⏳ 48h stornierbar</p>
          <p class="gap">✅ Verifizierte Liner</p>
          <p>🔒 Sicher bezahlt</p>
        </div>
      </div>

      <div class="right">
        <h2 class="TheWeeknd">The Weeknd</h2>
        <h3 class="countdown-title">Countdown bis Einlass</h3>
        <countdown />
        <buttonBookLiner>
          <span>SERVICE BUCHEN</span>
        </buttonBookLiner>
      </div>
    </div>
  </section>

  <!-- 2. WIE ES FUNKTIONIERT SECTION -->
  <section class="howitworks-section">
    <div class="page-container">
      <div class="how-it-works-text">
        <p class="subtitle">Wie es funktioniert</p>
        <h2 class="section-headline">
          DREI SCHRITTE <br />
          <span class="highlight">NULL WARTEZEITEN</span>
        </h2>
        <p class="description">
          Vom Event bis zur Platzübergabe: transparent, sicher und jederzeit
          nachvollziehbar.
        </p>
        <div class="steps-container">
          <div class="step">
            <div class="step-number">1</div>
            <div class="step-text">
              <h3>Event wählen</h3>
              <p>Aus Ticketmaster.</p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">2</div>
            <div class="step-text">
              <h3>Liner buchen und bezahlen</h3>
              <p>
                Kreditkarte oder Stripe. Das Geld hält der Zahlungsanbieter.
              </p>
            </div>
          </div>
          <div class="step">
            <div class="step-number">3</div>
            <div class="step-text">
              <h3>Liner erledigt, Geld freigegeben</h3>
              <p>Erst dann bekommt der Liner sein Geld.</p>
            </div>
          </div>
        </div>
      </div>

      <div class="how-it-works-image">
        <img
          src="@/assets/concert.png"
          alt="Ein belebtes Konzert"
          class="concert-image"
        />
      </div>
    </div>
  </section>

  <!-- 3. EVENT FEED SECTION -->
  <section class="event-feed-section">
    <div class="feed-container">
      <div class="feed-header">
        <div class="header-left">
          <p class="live-feed-subtitle">LIVE EVENT FEED</p>
          <h2 class="feed-headline">Was steht an?</h2>
        </div>
        <div class="header-right">
          <div class="feed-badge">
            <span class="green-dot"></span>
            Ticketmaster Event Feed
          </div>
        </div>
      </div>

      <div class="cards-container">
        <!-- Karte 1 -->
        <div class="event-card bg-green">
          <div class="provider-badge">TICKETMASTER</div>
          <div class="card-content">
            <p class="venue">ARENA BERLIN</p>
            <h3 class="artist">Beispiel-Band</h3>
            <p class="date">19. Nov.</p>
          </div>
          <button class="book-btn">Liner buchen</button>
          <div class="watermark">01</div>
        </div>

        <!-- Karte 2 -->
        <div class="event-card bg-purple">
          <div class="provider-badge">TICKETMASTER</div>
          <div class="card-content">
            <p class="venue">HALLE HAMBURG</p>
            <h3 class="artist">DJ Beispiel</h3>
            <p class="date">28. Nov.</p>
          </div>
          <button class="book-btn">Liner buchen</button>
          <div class="watermark">02</div>
        </div>

        <!-- Karte 3 -->
        <div class="event-card bg-peach">
          <div class="provider-badge">TICKETMASTER</div>
          <div class="card-content">
            <p class="venue">OLYMPIASTADION BERLIN</p>
            <h3 class="artist">Sängerin Beispiel</h3>
            <p class="date">06. Dez.</p>
          </div>
          <button class="book-btn">Liner buchen</button>
          <div class="watermark">03</div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. SERVICES SECTION -->
  <section class="services-section">
    <div class="services-container">
      <div class="services-left">
        <p class="services-subtitle">MEHR ALS NUR ANSTEHEN</p>
        <h2 class="services-headline">
          Alles für die<br />
          perfekte<br />
          Queue.
        </h2>
        <p class="services-description">
          Bestelle Essen, Regenschutz oder eine Powerbank direkt dazu. Dein
          Queue-Pro nimmt alles vor Ort entgegen.
        </p>
        <button class="services-cta-btn">Service zusammenstellen</button>
      </div>

      <div class="services-grid">
        <!-- Karte 1: Live Updates -->
        <div class="service-card">
          <div class="service-card-top">
            <div class="service-icon-box icon-green">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <polyline points="9 12 11 14 15 10"></polyline>
              </svg>
            </div>
            <span class="service-price">4,90 €</span>
          </div>
          <div class="service-card-body">
            <h3 class="service-title">Live Updates</h3>
            <p class="service-desc">
              Foto- und Statusupdates alle 60 Minuten bis zur Platzübergabe.
            </p>
          </div>
          <span class="service-tag">EINMALIG</span>
        </div>

        <!-- Karte 2: Regenschutz -->
        <div class="service-card">
          <div class="service-card-top">
            <div class="service-icon-box icon-purple">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <span class="service-price">7,00 €</span>
          </div>
          <div class="service-card-body">
            <h3 class="service-title">Regenschutz</h3>
            <p class="service-desc">
              Regenponcho und wasserdichte Sitzunterlage für wechselhaftes
              Wetter.
            </p>
          </div>
          <span class="service-tag">PRO SET</span>
        </div>

        <!-- Karte 3: Powerbank -->
        <div class="service-card">
          <div class="service-card-top">
            <div class="service-icon-box icon-peach">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
            </div>
            <span class="service-price">8,00 €</span>
          </div>
          <div class="service-card-body">
            <h3 class="service-title">Powerbank</h3>
            <p class="service-desc">
              Voll geladene Leih-Powerbank inklusive Rückgabe nach der Übergabe.
            </p>
          </div>
          <span class="service-tag">EINMALIG</span>
        </div>

        <!-- Karte 4: Snack Box -->
        <div class="service-card">
          <div class="service-card-top">
            <div class="service-icon-box icon-lime">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path>
                <path d="M7 2v20"></path>
                <path
                  d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"
                ></path>
              </svg>
            </div>
            <span class="service-price">14,90 €</span>
          </div>
          <div class="service-card-body">
            <h3 class="service-title">Snack Box</h3>
            <p class="service-desc">
              Wasser, Obst und zwei Snacks direkt an deinen Platz in der
              Schlange.
            </p>
          </div>
          <span class="service-tag">PRO BOX</span>
        </div>
      </div>
    </div>
  </section>

  <!-- 5. GEPRÜFT & BEWERTET / LINER SECTION -->
  <section class="verified-liners-section">
    <div class="liners-container">
      <div class="liners-header">
        <p class="liners-subtitle">GEPRÜFT &amp; BEWERTET</p>
        <h2 class="liners-headline">Dein Platz ist in guten Händen.</h2>
      </div>

      <div class="liners-grid">
        <!-- Karte 1: Aylin S. -->
        <article class="liner-card">
          <div class="liner-card-top">
            <div class="liner-avatar avatar-as">AS</div>
            <span class="verified-badge">✓ Verifiziert</span>
          </div>

          <div class="liner-identity">
            <h3 class="liner-name">Aylin S.</h3>
            <div class="liner-meta">
              <span class="liner-city">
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
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  ></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Köln
              </span>
              <span class="liner-rating">
                <span class="star" aria-hidden="true">★</span>
                <strong>5.0</strong>
              </span>
            </div>
          </div>

          <p class="liner-bio">
            Ruhig, organisiert und mit Powerbank, Decke und guter Laune für
            lange Warteschlangen gerüstet.
          </p>

          <div class="liner-card-footer">
            <span class="liner-jobs">76 Jobs</span>
            <span class="liner-rate">19,00 €/Std.</span>
          </div>
        </article>

        <!-- Karte 2: Mila K. -->
        <article class="liner-card">
          <div class="liner-card-top">
            <div class="liner-avatar avatar-mk">MK</div>
            <span class="verified-badge">✓ Verifiziert</span>
          </div>

          <div class="liner-identity">
            <h3 class="liner-name">Mila K.</h3>
            <div class="liner-meta">
              <span class="liner-city">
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
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  ></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Berlin
              </span>
              <span class="liner-rating">
                <span class="star" aria-hidden="true">★</span>
                <strong>4.9</strong>
              </span>
            </div>
          </div>

          <p class="liner-bio">
            Konzertfan, wetterfest und immer pünktlich. Hält dich per
            Live-Update auf dem Laufenden.
          </p>

          <div class="liner-card-footer">
            <span class="liner-jobs">128 Jobs</span>
            <span class="liner-rate">18,00 €/Std.</span>
          </div>
        </article>

        <!-- Karte 3: Jonas R. -->
        <article class="liner-card">
          <div class="liner-card-top">
            <div class="liner-avatar avatar-jr">JR</div>
            <span class="verified-badge">✓ Verifiziert</span>
          </div>

          <div class="liner-identity">
            <h3 class="liner-name">Jonas R.</h3>
            <div class="liner-meta">
              <span class="liner-city">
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
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  ></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                Hamburg
              </span>
              <span class="liner-rating">
                <span class="star" aria-hidden="true">★</span>
                <strong>4.8</strong>
              </span>
            </div>
          </div>

          <p class="liner-bio">
            Festival-erfahren und zuverlässig. Kennt die großen Venues im Norden
            wie seine Westentasche.
          </p>

          <div class="liner-card-footer">
            <span class="liner-jobs">94 Jobs</span>
            <span class="liner-rate">17,00 €/Std.</span>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import "@/assets/main.css";
import buttonBookLiner from "@/components/button_bookLiner.vue";
import countdown from "@/components/countdown.vue";
</script>

<style scoped>
/* --- HERO SECTION & GRUND-LAYOUT --- */
.hero-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 40px 20px;
}

.page-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  gap: 60px;
}

.left,
.right {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  flex: 1;
  gap: 20px;
}

.left {
  text-align: left;
  max-width: 500px;
  gap: 24px;
}

.left p,
.left h1,
.left h2 {
  margin: 0;
  padding: 0;
}

.hero-description {
  color: var(--text-secondary);
}

.right {
  align-items: center;
  text-align: center;
  gap: 16px;
  border: 3px solid var(--accent-purple);
  border-radius: 20px;
  padding: 24px;
  background-color: var(--bg-dark-box);
}

.btnhook {
  display: flex;
  flex-direction: row;
  gap: 20px;
  margin-top: 20px;
}

.cta-button {
  background-color: var(--bg-pill);
  font-weight: bold;
  color: var(--text-primary);
  padding: 12px 24px;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  margin-bottom: 16px;
}

.countdown-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--text-on-dark);
  margin: 0;
}

h1,
h2,
h3 {
  font-weight: bold;
}

.headline {
  font-size: 32px;
  margin-bottom: 16px;
  color: var(--text-primary);
  font-family: "Playfair Display", serif;
}

.highlight {
  color: var(--accent-purple);
  font-weight: bold;
}

span {
  font-weight: bold;
}

.TheWeeknd {
  font-size: 50px;
  color: var(--text-on-dark);
}

.sellpoint {
  display: grid;
  grid-template-columns: auto auto;
  column-gap: 32px;
  row-gap: 16px;
  align-items: center;
  margin-top: 8px;
}

.sellpoint p {
  font-size: 14px;
  color: var(--text-primary);
}

.gap {
  margin-left: 50px;
}

/* --- WIE ES FUNKTIONIERT SECTION --- */
.howitworks-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 40px 20px;
}

.how-it-works-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  flex: 1;
  max-width: 500px;
  gap: 16px;
}

.how-it-works-image {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  flex: 1;
  margin-bottom: 0;
}

.subtitle {
  font-size: 16px;
  font-weight: bold;
  color: var(--text-primary);
  margin: 0;
}

.section-headline {
  font-size: 32px;
  color: var(--text-primary);
  margin-top: 0;
  font-family: "Playfair Display", serif;
}

.description {
  margin: 0;
  padding: 0;
  color: var(--text-secondary);
}

.concert-image {
  width: 100%;
  max-width: 500px;
  height: auto;
  border-radius: 20px;
  object-fit: cover;
  box-shadow: 6px 6px 0px var(--shadow-brutal);
}

.steps-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-top: 16px;
  width: 100%;
}

.step {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  gap: 16px;
}

.step-number {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  font-size: 18px;
  font-weight: bold;
  border-radius: 50%;
  flex-shrink: 0;
}

.step-text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.step-text h3 {
  margin: 0;
  font-size: 16px;
  color: var(--text-primary);
}

.step-text p {
  margin: 0;
  font-size: 14px;
  color: var(--text-secondary);
}

/* --- EVENT FEED SECTION --- */
.event-feed-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 60px 20px;
}

.feed-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  gap: 40px;
}

.feed-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  width: 100%;
}

.header-left {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.live-feed-subtitle {
  font-size: 12px;
  font-weight: 800;
  color: var(--accent-purple-deep);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 0;
}

.feed-headline {
  font-size: 48px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  font-family: "Playfair Display", serif;
  line-height: 1;
}

.feed-badge {
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: var(--bg-surface);
  padding: 10px 16px;
  border-radius: 30px;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
}

.green-dot {
  width: 10px;
  height: 10px;
  background-color: var(--accent-green-dot);
  border-radius: 50%;
  display: inline-block;
}

.cards-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  width: 100%;
}

.event-card {
  position: relative;
  border-radius: 24px;
  padding: 32px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  min-height: 280px;
}

.bg-green {
  background-color: var(--card-green);
}

.bg-purple {
  background-color: var(--card-purple);
}

.bg-peach {
  background-color: var(--card-peach);
}

.provider-badge {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  padding: 6px 16px;
  border-radius: 20px;
  align-self: flex-start;
  letter-spacing: 0.5px;
  margin-bottom: 32px;
}

.card-content {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 32px;
}

.venue {
  font-size: 14px;
  font-weight: 800;
  color: var(--text-secondary);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.artist {
  font-size: 32px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.1;
}

.date {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
}

.book-btn {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border: none;
  border-radius: 12px;
  padding: 14px 24px;
  font-size: 15px;
  font-weight: 600;
  align-self: flex-start;
  cursor: pointer;
  margin-top: auto;
  z-index: 2;
  transition: opacity 0.2s ease;
}

.book-btn:hover {
  opacity: 0.85;
}

.watermark {
  position: absolute;
  bottom: -15px;
  right: 15px;
  font-size: 130px;
  font-weight: 900;
  color: rgba(0, 0, 0, 0.08);
  line-height: 1;
  z-index: 1;
  pointer-events: none;
}

/* --- SERVICES SECTION --- */
.services-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 60px 20px;
}

.services-container {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
  max-width: 1200px;
  gap: 48px;
}

.services-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  flex: 0 0 380px;
  gap: 20px;
}

.services-subtitle {
  font-size: 12px;
  font-weight: 800;
  color: var(--accent-purple-deep);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 0;
}

.services-headline {
  font-size: 48px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.05;
}

.services-description {
  font-size: 16px;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
}

.services-cta-btn {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border: none;
  border-radius: 999px;
  padding: 16px 28px;
  font-size: 15px;
  font-weight: 700;
  cursor: pointer;
  margin-top: 8px;
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.services-cta-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  flex: 1;
  width: 100%;
}

.service-card {
  background-color: var(--bg-card-muted);
  border: 1px solid var(--border-subtle);
  border-radius: 20px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 20px;
  text-align: left;
}

.service-card-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.service-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: #111111;
  flex-shrink: 0;
}

.icon-green {
  background-color: var(--icon-green);
}

.icon-purple {
  background-color: var(--icon-purple);
}

.icon-peach {
  background-color: var(--icon-peach);
}

.icon-lime {
  background-color: var(--icon-lime);
}

.service-price {
  font-size: 18px;
  font-weight: 800;
  color: var(--text-primary);
}

.service-card-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.service-title {
  font-size: 20px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
}

.service-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.45;
  margin: 0;
}

.service-tag {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.8px;
}

/* --- GEPRÜFT & BEWERTET / LINER SECTION --- */
.verified-liners-section {
  display: flex;
  justify-content: center;
  width: 100%;
  padding: 64px 20px;
}

.liners-container {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 1200px;
  gap: 40px;
}

.liners-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
}

.liners-subtitle {
  font-size: 12px;
  font-weight: 800;
  color: var(--accent-purple-deep);
  text-transform: uppercase;
  letter-spacing: 1.5px;
  margin: 0;
}

.liners-headline {
  font-size: 44px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.1;
}

.liners-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  width: 100%;
}

.liner-card {
  background-color: var(--bg-surface);
  border: 1px solid var(--border-subtle);
  border-radius: 24px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  text-align: left;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.03);
}

.liner-card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.liner-avatar {
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 16px;
  font-weight: 800;
  color: var(--avatar-ink);
  flex-shrink: 0;
}

.avatar-as {
  background-color: var(--avatar-as-bg);
}

.avatar-mk {
  background-color: var(--avatar-mk-bg);
}

.avatar-jr {
  background-color: var(--avatar-jr-bg);
}

.verified-badge {
  background-color: var(--badge-verified-bg);
  color: var(--badge-verified-text);
  font-size: 12px;
  font-weight: 700;
  padding: 6px 12px;
  border-radius: 999px;
  white-space: nowrap;
}

.liner-identity {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.liner-name {
  font-size: 22px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0;
}

.liner-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: var(--text-muted);
}

.liner-city {
  display: inline-flex;
  align-items: center;
  gap: 5px;
}

.liner-rating {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--text-primary);
}

.star {
  color: var(--badge-star);
}

.liner-bio {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.55;
  margin: 0;
  flex: 1;
}

.liner-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 18px;
  border-top: 1px solid var(--border-subtle);
}

.liner-jobs {
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 600;
}

.liner-rate {
  font-size: 15px;
  font-weight: 800;
  color: var(--text-primary);
}

/* --- RESPONSIVE DESIGN (HANDY & TABLET) --- */
@media (max-width: 1000px) {
  .cards-container {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 960px) {
  .services-container {
    flex-direction: column;
    align-items: stretch;
  }

  .services-left {
    flex: none;
    max-width: 100%;
  }

  .liners-grid {
    grid-template-columns: 1fr;
  }

  .liners-headline {
    font-size: 34px;
  }
}

@media (max-width: 800px) {
  .page-container {
    flex-direction: column;
    align-items: center;
  }

  .how-it-works-text,
  .how-it-works-image {
    width: 100%;
    align-items: flex-start;
    text-align: left;
    justify-content: center;
  }

  .step {
    text-align: left;
  }
}

@media (max-width: 700px) {
  .feed-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .cards-container {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .services-grid {
    grid-template-columns: 1fr;
  }

  .services-headline {
    font-size: 38px;
  }
}
</style>
