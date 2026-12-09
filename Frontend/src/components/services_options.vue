<template>
  <section id="services-options" class="services-options" :class="{ 'is-compact': compact }">
    <div class="services-container">
      <!-- Encabezado (se adapta si es compact o completo) -->
      <div class="options-header">
        <span class="badge-options">MEHR ALS NUR ANSTEHEN</span>
        <h2 class="options-title">Alles für die perfekte Queue.</h2>
        <p v-if="!compact" class="options-subtitle">
          Bestelle Essen, Regenschutz oder eine Powerbank direkt dazu. Dein
          Queue-Pro nimmt alles vor Ort entgegen.
        </p>
      </div>

      <!-- Grid de tarjetas (en compact muestra solo hasta `limit`, por defecto 4 en una fila o 2x2) -->
      <div class="services-grid">
        <article
          v-for="item in visibleOptions"
          :key="item.id"
          class="service-card"
        >
          <div class="service-card-top">
            <div class="service-icon-box" :class="item.iconClass">
              <!-- Live Updates -->
              <svg
                v-if="item.id === 'updates'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>

              <!-- Regenschutz -->
              <svg
                v-else-if="item.id === 'rain'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7" />
              </svg>

              <!-- Powerbank -->
              <svg
                v-else-if="item.id === 'powerbank'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <rect x="2" y="7" width="16" height="10" rx="2" ry="2" />
                <line x1="22" y1="11" x2="22" y2="13" />
                <polyline points="11 10 9 12 12 12 10 14" />
              </svg>

              <!-- Snack Box -->
              <svg
                v-else
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
                <path d="M7 2v20" />
                <path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
              </svg>
            </div>

            <span class="service-price">{{ item.price }}</span>
          </div>

          <div class="service-card-body">
            <h3 class="service-title">{{ item.title }}</h3>
            <p class="service-desc">{{ item.description }}</p>
          </div>

          <span v-if="!compact" class="service-tag">{{ item.tag }}</span>
        </article>
      </div>

      <!-- Pie de sección: En compact muestra botón hacia Services; en completo muestra el banner morado -->
      <div v-if="compact" class="compact-more-wrapper">
        <RouterLink :to="servicesRoute" class="compact-more-btn">
          <span>Alle Services & Extras ansehen</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </RouterLink>
      </div>

      <div v-else class="options-footer-box">
        <div class="options-footer-text">
          <h3>Extras direkt zur Buchung hinzufügen?</h3>
          <p>Wähle deine gewünschten Add-ons und dein Queue-Pro kümmert sich um den Rest.</p>
        </div>
        <button type="button" class="services-cta-btn" @click="$emit('configure-service')">
          Service zusammenstellen
        </button>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  compact?: boolean
  limit?: number
  servicesRoute?: string
}

const props = withDefaults(defineProps<Props>(), {
  compact: false,
  limit: 4,
  servicesRoute: '/subpages/services#services-options'
})

defineEmits<{
  (e: 'configure-service'): void
}>()

const allOptions = [
  {
    id: 'updates',
    title: 'Live Updates',
    price: '4,90 €',
    description: 'Foto- und Statusupdates alle 60 Minuten bis zur Platzübergabe.',
    tag: 'EINMALIG',
    iconClass: 'icon-green'
  },
  {
    id: 'rain',
    title: 'Regenschutz',
    price: '7,00 €',
    description: 'Regenponcho und wasserdichte Sitzunterlage für wechselhaftes Wetter.',
    tag: 'PRO SET',
    iconClass: 'icon-purple'
  },
  {
    id: 'powerbank',
    title: 'Powerbank',
    price: '8,00 €',
    description: 'Voll geladene Leih-Powerbank inklusive Rückgabe nach der Übergabe.',
    tag: 'EINMALIG',
    iconClass: 'icon-peach'
  },
  {
    id: 'snackbox',
    title: 'Snack Box',
    price: '14,90 €',
    description: 'Wasser, Obst und zwei Snacks direkt an deinen Platz in der Schlange.',
    tag: 'PRO BOX',
    iconClass: 'icon-lime'
  }
]

const visibleOptions = computed(() =>
  props.compact ? allOptions.slice(0, props.limit) : allOptions
)
</script>

<style scoped>
.services-options {
  background-color: var(--color-background);
  color: var(--color-text);
  padding: 2rem 1.5rem 5rem;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.services-options.is-compact {
  padding: 3.5rem 1.5rem;
}

.services-container {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 2.5rem;
}

.is-compact .services-container {
  gap: 2rem;
}

/* ENCABEZADO */
.options-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.85rem;
}

.badge-options {
  display: inline-block;
  background-color: #e3ff54;
  color: #000000;
  font-size: 0.82rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding: 0.42rem 1rem;
  border: 2px solid var(--color-border-hover);
  border-radius: 999px;
}

.options-title {
  font-size: clamp(1.9rem, 4vw, 2.75rem);
  font-weight: 800;
  line-height: 1.15;
  color: var(--color-heading);
  margin: 0;
}

.options-subtitle {
  color: var(--color-text);
  font-size: 1.02rem;
  line-height: 1.65;
  max-width: 58ch;
  margin: 0;
}

/* GRID DE TARJETAS */
.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
}

/* En modo compact, las 4 tarjetas van en fila horizontal más compacta */
.is-compact .services-grid {
  grid-template-columns: repeat(4, 1fr);
  gap: 1.15rem;
}

.service-card {
  background-color: var(--color-background-soft);
  border: 2px solid var(--color-border-hover);
  border-radius: 20px;
  padding: 1.85rem;
  box-shadow: 5px 5px 0px var(--color-border-hover);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.is-compact .service-card {
  padding: 1.35rem;
  gap: 0.85rem;
  border-radius: 18px;
}

.service-card:hover {
  transform: translateY(-3px);
  box-shadow: 7px 7px 0px #5f36b0;
}

.service-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.service-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  border: 2px solid var(--color-border-hover);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.is-compact .service-icon-box {
  width: 38px;
  height: 38px;
  border-radius: 10px;
}

.icon-green {
  background-color: #d7fbe8;
  color: #0b5d3b;
}

.icon-purple {
  background-color: #f3eeff;
  color: #5f36b0;
}

.icon-peach {
  background-color: #ffe8d6;
  color: #9a3412;
}

.icon-lime {
  background-color: #e3ff54;
  color: #000000;
}

.service-price {
  font-size: 1.15rem;
  font-weight: 900;
  color: #000000;
  background-color: #e3ff54;
  border: 2px solid var(--color-border-hover);
  border-radius: 10px;
  padding: 0.3rem 0.75rem;
}

.is-compact .service-price {
  font-size: 1rem;
  padding: 0.22rem 0.6rem;
}

.service-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.service-title {
  font-size: 1.3rem;
  font-weight: 800;
  line-height: 1.25;
  color: var(--color-heading);
  margin: 0;
}

.is-compact .service-title {
  font-size: 1.12rem;
}

.service-desc {
  color: var(--color-text);
  font-size: 0.96rem;
  line-height: 1.6;
  margin: 0;
}

.is-compact .service-desc {
  font-size: 0.88rem;
  line-height: 1.5;
}

.service-tag {
  margin-top: auto;
  align-self: flex-start;
  background-color: #f3eeff;
  color: #5f36b0;
  border: 1.5px solid var(--color-border-hover);
  font-size: 0.74rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.25rem 0.72rem;
  border-radius: 999px;
}

/* BOTÓN DE "VER MÁS" EN MODO COMPACT (Igual a .load-more-btn en Reviews) */
.compact-more-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 0.25rem;
}

.compact-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  background-color: var(--color-background-soft);
  color: var(--color-heading);
  border: 2px solid var(--color-border-hover);
  border-radius: 999px;
  padding: 0.75rem 1.5rem;
  font-size: 0.92rem;
  font-weight: 800;
  box-shadow: 4px 4px 0px var(--color-border-hover);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.compact-more-btn:hover {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0px #5f36b0;
}

/* CAJA INFERIOR EN MODO COMPLETO */
.options-footer-box {
  background-color: #5f36b0;
  color: #ffffff;
  border: 2px solid var(--color-border-hover);
  border-radius: 20px;
  padding: 1.75rem 2rem;
  box-shadow: 6px 6px 0px var(--color-border-hover);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
}

.options-footer-text h3 {
  font-size: 1.25rem;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 0.3rem;
}

.options-footer-text p {
  font-size: 0.96rem;
  color: rgba(255, 255, 255, 0.92);
  margin: 0;
}

.services-cta-btn {
  flex-shrink: 0;
  background-color: #e3ff54;
  color: #000000;
  font-weight: 800;
  font-size: 0.98rem;
  padding: 0.9rem 1.65rem;
  border-radius: 12px;
  border: 2px solid var(--color-border-hover);
  box-shadow: 4px 4px 0px var(--color-border-hover);
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.services-cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 6px 6px 0px var(--color-border-hover);
}

/* RESPONSIVE */
@media (max-width: 960px) {
  .is-compact .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 860px) {
  .services-grid {
    grid-template-columns: 1fr;
  }

  .options-footer-box {
    flex-direction: column;
    align-items: flex-start;
    padding: 1.5rem;
  }
}

@media (max-width: 560px) {
  .is-compact .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>