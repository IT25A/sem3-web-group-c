<template>
  <section class="contact-page">
    <header class="hero">
      <span class="badge">BYEBYELINE · KONTAKT</span>
      <h1>Kontakt</h1>
      <p class="subtitle">
        Hast du eine Frage oder möchtest mit uns arbeiten? Hier erreichst du uns direkt.
      </p>
    </header>

    <div class="channels-grid">
      <article class="card">
        <span class="tag">Support</span>
        <h2>E-Mail-Kontakt</h2>
        <p>Bei Fragen zu deiner Buchung oder deinem Event. Antwort in der Regel innerhalb von 24 Std.</p>
        <a href="mailto:support@byebyeline.example" class="link-action">
          support@byebyeline.example →
        </a>
      </article>

      <article class="card">
        <span class="tag">Servicezeiten</span>
        <h2>Mo – So · 07–22 Uhr</h2>
        <p>Während dieser Zeiten sind wir online für laufende Events und Anfragen erreichbar.</p>
        <span class="meta">Online-Support</span>
      </article>

      <article class="card">
        <span class="tag">Hilfe</span>
        <h2>Schon in den FAQ?</h2>
        <p>Viele Antworten zu Zeitpaketen, Ablauf und der 48-Std.-Stornoregel findest du dort sofort.</p>
        <RouterLink to="/subpages/faq" class="link-action">
          Zu den FAQ →
        </RouterLink>
      </article>
    </div>

    <!-- Sección simple para trabajar con ustedes -->
    <section class="card career-simple">
      <div>
        <h2>Arbeite mit uns</h2>
        <p>
          Du möchtest flexibel als Liner arbeiten? Schreib uns einfach kurz per E-Mail mit deinem Namen und deiner Stadt.
        </p>
      </div>
      <a href="mailto:jobs@byebyeline.example?subject=Interesse%20als%20Liner" class="link-action career-link">
        jobs@byebyeline.example →
      </a>
    </section>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

<style scoped>
.contact-page {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.25rem 4rem;
  color: var(--text-primary);
}

.hero {
  margin-bottom: 2rem;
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

.contact-page h1 {
  font-size: 2.2rem;
  font-weight: 800;
  margin: 0 0 0.45rem;
}

.subtitle {
  color: var(--text-secondary);
  margin: 0;
  font-size: 1rem;
  max-width: 60ch;
}

.channels-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin-bottom: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.4rem;
  box-shadow: 5px 5px 0 var(--shadow-brutal);
}

.tag {
  align-self: flex-start;
  font-size: 0.72rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  border: 1.5px solid var(--shadow-brutal);
  background-color: var(--bg-card-muted);
  margin-bottom: 0.75rem;
}

.card h2 {
  font-size: 1.15rem;
  font-weight: 800;
  margin: 0 0 0.45rem;
}

.card p {
  margin: 0 0 1rem;
  color: var(--text-secondary);
  font-size: 0.92rem;
  line-height: 1.5;
}

.link-action,
.meta {
  margin-top: auto;
  font-size: 0.9rem;
  font-weight: 800;
}

.link-action {
  color: var(--accent-purple-deep);
  text-decoration: none;
}

.link-action:hover {
  text-decoration: underline;
}

.meta {
  color: var(--text-primary);
}

.career-simple {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  background-color: var(--bg-card-muted);
}

.career-simple p {
  margin-bottom: 0;
}

.career-link {
  margin-top: 0;
  white-space: nowrap;
}

@media (max-width: 820px) {
  .channels-grid {
    grid-template-columns: 1fr;
  }

  .career-simple {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>