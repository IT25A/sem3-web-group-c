<template>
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"
                  aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"
                  aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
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
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" stroke-width="2"
                  stroke-linecap="round" stroke-linejoin="round"
                  aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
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

<style scoped>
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

/* --- RESPONSIVE DESIGN --- */
@media (max-width: 960px) {
  .liners-grid {
    grid-template-columns: 1fr;
  }

  .liners-headline {
    font-size: 34px;
  }
}

</style>
