<template>
  <section class="meine-seite" aria-labelledby="about-title">
    <header class="ms-head">
      <p class="ms-kicker">Über ByeByeLine</p>
      <h1 id="about-title">Warten war gestern!</h1>
      <p class="ms-sub">
        Warum wertvolle Zeit in Warteschlangen verbringen, wenn man sie auch
        anders nutzen kann? ByeByeLine übernimmt das Warten für dich, damit du
        dich auf das konzentrieren kannst, was wirklich zählt: dein nächstes
        Event.
      </p>
    </header>

    <ul class="ms-list">
      <li>
        <article class="ms-card">
          <div class="ms-date tone-purple">
            <strong>01</strong>
            <span>Team</span>
          </div>
          <div class="ms-main">
            <h2>Wer wir sind</h2>
            <p class="ms-venue">
              ByeByeLine ist ein Unternehmen, das einen Warteservice für Konzerte
              und Events anbietet. Wir bringen Menschen zusammen, die ihre Zeit
              sinnvoll nutzen möchten, und ein Team von Jobbern, das sich um das
              Anstehen kümmert. Unser Ziel ist es, unseren Kunden einen
              zuverlässigen und unkomplizierten Service zu bieten.
            </p>
          </div>
        </article>
      </li>

      <li>
        <article class="ms-card">
          <div class="ms-date tone-green">
            <strong>02</strong>
            <span>Ziel</span>
          </div>
          <div class="ms-main">
            <h2>Unsere Mission</h2>
            <p class="ms-venue">
              Wir glauben, dass jeder seine Freizeit so verbringen sollte, wie er
              möchte. Deshalb übernehmen wir das Anstehen und schaffen
              gleichzeitig flexible Arbeitsmöglichkeiten für Menschen, die Teil
              unseres Teams werden möchten.
            </p>
          </div>
        </article>
      </li>
    </ul>
  </section>

  <section class="ms-reviews" aria-labelledby="why-title">
    <header class="ms-reviews-head">
      <p class="ms-kicker">Vorteile</p>
      <h2 id="why-title">Warum wir?</h2>
      <p class="ms-sub">
        Verlässliche Menschen, klare Abläufe und faire Bedingungen für beide
        Seiten.
      </p>
    </header>

    <ul class="ms-list">
      <li v-for="item in whyItems" :key="item.id">
        <article class="ms-card">
          <div class="ms-date" :class="`tone-${item.tone}`">
            <strong>0{{ item.id }}</strong>
            <span>Fokus</span>
          </div>
          <div class="ms-main">
            <h2>{{ item.title }}</h2>
            <p class="ms-venue">{{ item.text }}</p>
          </div>
          <div class="ms-side">
            <span class="ms-status" :class="`tone-${item.tone}`">
              {{ item.badge }}
            </span>
          </div>
        </article>
      </li>
    </ul>

    <article class="ms-card about-community">
      <div class="ms-main">
        <p class="ms-kicker">Community</p>
        <h2>Werde Teil unserer Community</h2>
        <p class="ms-venue">
          Du möchtest Teil unseres Teams werden? Wir freuen uns auf motivierte
          Menschen, die unseren Kunden das Warten abnehmen möchten. Oder
          möchtest du einfach mehr Zeit für dein nächstes Event haben? Dann buche
          unseren Service!
        </p>
      </div>
    </article>
  </section>
</template>

<script setup lang="ts">
interface WhyItem {
  id: number;
  badge: string;
  title: string;
  text: string;
  tone: "green" | "purple" | "peach";
}

const whyItems: WhyItem[] = [
  {
    id: 1,
    badge: "Geprüft",
    title: "Ein zuverlässiges Team",
    text: "Unsere Jobber werden sorgfältig ausgewählt und verifiziert.",
    tone: "green",
  },
  {
    id: 2,
    badge: "Bewertungen",
    title: "Transparenz",
    text: "Bewertungen helfen unseren Kunden, sich ein Bild von unserem Service zu machen.",
    tone: "purple",
  },
  {
    id: 3,
    badge: "Geschützt",
    title: "Sichere Bezahlung",
    text: "Die Zahlungsabwicklung erfolgt sicher und transparent.",
    tone: "peach",
  },
  {
    id: 4,
    badge: "48 Std.",
    title: "Flexibilität",
    text: "Wir bieten eine unkomplizierte Buchung und eine Stornierungsmöglichkeit innerhalb von 48 Stunden.",
    tone: "green",
  },
];
</script>

<style scoped>
.meine-seite {
  max-width: 1000px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 2rem;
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

.ms-status {
  display: inline-block;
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

.about-community {
  margin-top: 1.5rem;
  grid-template-columns: 1fr;
  background: var(--bg-dark-box);
  color: var(--text-on-dark);
}

.about-community .ms-kicker,
.about-community .ms-venue {
  color: var(--text-on-dark);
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
}
</style>