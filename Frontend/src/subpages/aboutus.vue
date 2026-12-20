<template>
  <div class="page-container">
    <div class="aboutus-header">
      <h1>Über BYEBYELINE</h1>
      <p class="slogan">Warten war gestern!</p>
      <p class="header-content">Warum wertvolle Zeit in Warteschlangen verbringen, wenn man sie auch anders nutzen kann?
        BYEBYELINE übernimmt das Warten für dich, damit du dich auf das konzentrieren kannst, was wirklich zählt: dein
        nächstes Event.</p>
    </div>
    <div class="aboutus-content">
      <h2>Wer wir sind</h2>
      <p>BYEBYELINE ist ein Unternehmen, das einen Warteservice für Konzerte und Events anbietet. Wir bringen Menschen
        zusammen, die ihre Zeit sinnvoll nutzen möchten, und ein Team von Jobbern, das sich um das Anstehen kümmert.
        Unser Ziel ist es, unseren Kunden einen zuverlässigen und unkomplizierten Service zu bieten.</p>
    </div>
    <div class="aboutus-mission">
      <h2>Unsere Mission</h2>
      <p>Wir glauben, dass jeder seine Freizeit so verbringen sollte, wie er möchte. Deshalb übernehmen wir das Anstehen
        und schaffen gleichzeitig flexible Arbeitsmöglichkeiten für Menschen, die Teil unseres Teams werden möchten.</p>
    </div>
    <div class="aboutus-why">
      <h2>Warum wir?</h2>
      <div class="why-grid">
        <div class="why-item">
          <h3>Ein zuverlässiges Team</h3>
          <p>Unsere Jobber werden sorgfältig ausgewählt und verifiziert.</p>
        </div>
        <div class="why-item">
          <h3>Transparenz</h3>
          <p>Bewertungen helfen unseren Kunden, sich ein Bild von unserem Service zu machen.</p>
        </div>
        <div class="why-item">
          <h3>Sichere Bezahlung</h3>
          <p>Die Zahlungsabwicklung erfolgt sicher und transparent.</p>
        </div>
        <div class="why-item">
          <h3>Flexibilität</h3>
          <p>Wir bieten eine unkomplizierte Buchung und eine Stornierungsmöglichkeit innerhalb von 48 Stunden.</p>
        </div>
      </div>
    </div>
    <div class="aboutus-community">
      <h2>Werde Teil unserer Community</h2>
      <p>Du möchtest Teil unseres Teams werden? Wir freuen uns auf motivierte Menschen, die unseren Kunden das Warten
        abnehmen möchten. Oder möchtest du einfach mehr Zeit für dein nächstes Event haben? Dann buche unseren Service!
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
// Add reactive variables or logic here
</script>

<style scoped>
.page-container {
  min-height: calc(100vh - 68px);
  padding: 2.5rem 1.5rem 5rem;
  display: flex;
  flex-direction: column;
  gap: 3rem;
  background-color: var(--bg-page);
  color: var(--text-primary);
}

.aboutus-header,
.aboutus-content,
.aboutus-mission,
.aboutus-why,
.aboutus-community {
  width: 100%;
  max-width: 1040px;
  margin: 0 auto;
}

/* 1. HEADER */
.aboutus-header {
  text-align: center;
  padding-top: 0.5rem;
}

.aboutus-header h1 {
  display: inline-block;
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  border: 2px solid var(--shadow-brutal);
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  margin: 0 0 1.25rem;
}

.aboutus-header .slogan {
  font-size: clamp(2.2rem, 5vw, 3.6rem);
  font-weight: 800;
  line-height: 1.1;
  margin: 0 auto 1.25rem;
  max-width: 18ch;
  color: var(--text-primary);
}

.aboutus-header .header-content {
  max-width: 65ch;
  margin: 0 auto;
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--text-secondary);
}

/* 2. WER WIR SIND */
.aboutus-content {
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-left: 6px solid var(--accent-purple-deep);
  border-radius: 20px;
  padding: 2.25rem;
  box-shadow: 6px 6px 0 var(--shadow-brutal);
}

.aboutus-content h2 {
  font-size: 1.65rem;
  font-weight: 800;
  margin: 0 0 0.85rem;
  color: var(--text-primary);
}

.aboutus-content p {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 75ch;
  margin: 0;
}

/* 3. UNSERE MISSION */
.aboutus-mission {
  background-color: var(--bg-card-muted);
  border: 2px solid var(--shadow-brutal);
  border-left: 6px solid var(--icon-lime);
  border-radius: 20px;
  padding: 2.25rem;
  box-shadow: 6px 6px 0 var(--accent-purple-deep);
}

[data-theme="dark"] .aboutus-mission {
  box-shadow: 6px 6px 0 var(--shadow-brutal);
}

.aboutus-mission h2 {
  font-size: 1.65rem;
  font-weight: 800;
  margin: 0 0 0.85rem;
  color: var(--text-primary);
}

.aboutus-mission p {
  font-size: 1rem;
  line-height: 1.65;
  color: var(--text-secondary);
  max-width: 75ch;
  margin: 0;
}

/* 4. WARUM WIR? */
.aboutus-why h2 {
  font-size: 1.9rem;
  font-weight: 800;
  margin: 0 0 1.5rem;
  text-align: center;
  color: var(--text-primary);
}

.why-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

.why-item {
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 20px;
  padding: 1.85rem;
  box-shadow: 5px 5px 0 var(--accent-purple-deep);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

[data-theme="dark"] .why-item {
  box-shadow: 5px 5px 0 var(--shadow-brutal);
}

.why-item:hover {
  transform: translateY(-4px);
  box-shadow: 7px 7px 0 var(--icon-lime);
}

.why-item h3 {
  font-size: 1.15rem;
  font-weight: 800;
  margin: 0 0 0.6rem;
  color: var(--text-primary);
}

.why-item p {
  font-size: 0.96rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 0;
}

/* 5. COMMUNITY */
.aboutus-community {
  background-color: var(--bg-dark-box);
  color: var(--text-on-dark);
  border: 2px solid var(--shadow-brutal);
  border-radius: 24px;
  padding: 3rem 2rem;
  text-align: center;
  box-shadow: 8px 8px 0 var(--shadow-brutal);
}

.aboutus-community h2 {
  font-size: clamp(1.7rem, 3.5vw, 2.3rem);
  font-weight: 800;
  margin: 0 0 1rem;
  color: var(--text-on-dark);
}

.aboutus-community p {
  max-width: 65ch;
  margin: 0 auto;
  font-size: 1.05rem;
  line-height: 1.65;
  color: var(--text-on-dark);
}

/* RESPONSIVE */
@media (max-width: 860px) {
  .why-grid {
    grid-template-columns: 1fr;
  }

  .aboutus-content,
  .aboutus-mission,
  .aboutus-community {
    padding: 1.85rem 1.4rem;
  }
}
</style>