<template>
  <section id="services-options" class="services-options" :class="{ 'is-compact': compact }">
    <div class="services-container">
      <div class="options-header">
        <span class="badge-options">MEHR ALS NUR ANSTEHEN</span>
        <h2 class="options-title">Alles für die perfekte Queue.</h2>
        <p v-if="!compact" class="options-subtitle">
          Bestelle Essen, Regenschutz oder eine Powerbank direkt dazu. Dein
          Queue-Pro nimmt alles vor Ort entgegen.
        </p>
      </div>

      <div class="services-grid">
        <article v-for="item in visibleOptions" :key="item.id" class="service-card">
          <div class="service-card-top">
            <div class="service-icon-box" :class="item.iconClass">
              <svg v-if="item.id === 'updates'" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <polyline points="9 12 11 14 15 10" />
              </svg>

              <svg v-else-if="item.id === 'rain'" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M23 12a11.05 11.05 0 0 0-22 0zm-5 7a3 3 0 0 1-6 0v-7" />
              </svg>

              <svg v-else-if="item.id === 'powerbank'" width="20" height="20" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="7" width="16" height="10" rx="2" ry="2" />
                <line x1="22" y1="11" x2="22" y2="13" />
                <polyline points="11 10 9 12 12 12 10 14" />
              </svg>

              <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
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

      <div v-if="compact" class="compact-more-wrapper">
        <RouterLink :to="servicesRoute" class="compact-more-btn">
          <span>Alle Services & Extras ansehen</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
            stroke-linecap="round" stroke-linejoin="round">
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
        <ButtonBookLiner>Service zusammenstellen</ButtonBookLiner>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import ButtonBookLiner from "./ButtonBookLiner.vue"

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
  background: var(--bg-page);
  color: var(--text-primary);
  padding: 2.5rem 1.25rem 4rem;
}

.services-options.is-compact {
  padding: 2.5rem 1.25rem;
}

.services-container {
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
}

.is-compact .services-container {
  gap: 1.5rem;
}

.options-header {
  text-align: left;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
}

.badge-options {
  display: inline-block;
  background: var(--icon-lime);
  color: var(--avatar-ink);
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 0.22rem 0.75rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
}

.options-title {
  font-size: clamp(1.6rem, 3.5vw, 2.2rem);
  line-height: 1.15;
  color: var(--text-primary);
  margin: 0;
}

.options-subtitle {
  color: var(--text-secondary);
  font-size: 1rem;
  line-height: 1.55;
  max-width: 62ch;
  margin: 0;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.25rem;
}

.is-compact .services-grid {
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
}

.service-card {
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.25rem;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.is-compact .service-card {
  padding: 1.1rem;
  gap: 0.75rem;
}

.service-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.service-icon-box {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.is-compact .service-icon-box {
  width: 36px;
  height: 36px;
  border-radius: 10px;
}

.icon-green {
  background: var(--icon-green);
  color: var(--badge-verified-text);
}

.icon-purple {
  background: var(--icon-purple);
  color: var(--accent-purple-deep);
}

.icon-peach {
  background: var(--icon-peach);
  color: var(--avatar-ink);
}

.icon-lime {
  background: var(--icon-lime);
  color: var(--avatar-ink);
}

.service-price {
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--avatar-ink);
  background: var(--icon-lime);
  border: 2px solid var(--shadow-brutal);
  border-radius: 10px;
  padding: 0.25rem 0.65rem;
}

.is-compact .service-price {
  font-size: 0.95rem;
  padding: 0.2rem 0.55rem;
}

.service-card-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}

.service-title {
  font-size: 1.2rem;
  line-height: 1.25;
  color: var(--text-primary);
  margin: 0;
}

.is-compact .service-title {
  font-size: 1.08rem;
}

.service-desc {
  color: var(--text-secondary);
  font-size: 0.94rem;
  line-height: 1.55;
  margin: 0;
}

.is-compact .service-desc {
  font-size: 0.88rem;
  line-height: 1.45;
}

.service-tag {
  margin-top: auto;
  align-self: flex-start;
  background: var(--bg-card-muted);
  color: var(--text-primary);
  border: 1.5px solid var(--border-subtle);
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
}

.compact-more-wrapper {
  display: flex;
  justify-content: flex-start;
  margin-top: 0.25rem;
}

.compact-more-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  text-decoration: none;
  background: var(--bg-surface);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  padding: 0.65rem 1.25rem;
  font-size: 0.92rem;
  font-weight: 700;
  box-shadow: 3px 3px 0 var(--shadow-brutal);
}

.compact-more-btn:hover {
  background: var(--bg-navbar-hover);
}

.options-footer-box {
  background: var(--bg-dark-box);
  color: var(--text-on-dark);
  border: 2px solid var(--shadow-brutal);
  border-radius: 18px;
  padding: 1.5rem;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem;
}

.options-footer-text h3 {
  font-size: 1.2rem;
  line-height: 1.25;
  color: var(--text-on-dark);
  margin: 0 0 0.25rem;
}

.options-footer-text p {
  font-size: 0.95rem;
  color: var(--text-on-dark);
  opacity: 0.9;
  margin: 0;
}

.options-footer-box :deep(button),
.options-footer-box :deep(a) {
  flex-shrink: 0;
  background: var(--icon-lime);
  color: var(--avatar-ink);
  font-weight: 700;
  padding: 0.75rem 1.35rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  cursor: pointer;
}

:is(.compact-more-btn, .options-footer-box :deep(button), .options-footer-box :deep(a)):focus-visible {
  outline: 3px solid var(--accent-purple);
  outline-offset: 2px;
}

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
  }
}

@media (max-width: 560px) {
  .is-compact .services-grid {
    grid-template-columns: 1fr;
  }
}
</style>