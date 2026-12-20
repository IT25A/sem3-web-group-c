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
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
}

.hero {
  margin-bottom: 2rem;
}

.badge {
  display: inline-block;
  margin: 0 0 0.5rem;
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

.contact-page h1 {
  margin: 0 0 0.5rem;
  font-size: clamp(2rem, 5vw, 3rem);
  line-height: 1.1;
}

.subtitle {
  margin: 0;
  max-width: 60ch;
  color: var(--text-secondary);
  font-size: 1rem;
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
  padding: 1.25rem;
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
}

.tag {
  align-self: flex-start;
  margin-bottom: 0.75rem;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  border: 1.5px solid var(--border-subtle);
  background: var(--bg-card-muted);
  color: var(--text-primary);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.card h2 {
  margin: 0 0 0.45rem;
  font-size: 1.2rem;
}

.card p {
  margin: 0 0 1rem;
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.55;
}

.link-action,
.meta {
  margin-top: auto;
  font-size: 0.92rem;
  font-weight: 700;
}

.link-action {
  color: var(--accent-purple-deep);
  text-decoration: none;
}

[data-theme="dark"] .link-action {
  color: var(--icon-lime);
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
  background: var(--bg-card-muted);
}

.career-simple p {
  margin-bottom: 0;
}

.career-link {
  margin-top: 0;
  white-space: nowrap;
}

:is(.link-action):focus-visible {
  outline: 3px solid var(--accent-purple);
  outline-offset: 3px;
  border-radius: 4px;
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