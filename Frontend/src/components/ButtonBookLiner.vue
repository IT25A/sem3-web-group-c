<template>
  <button class="liner-btn" @click="bookingClick">
    <slot />
  </button>
</template>

<script setup lang="ts">
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const props = defineProps<{
  to?: string;
}>();

const router = useRouter();
const authStore = useAuthStore();

const bookingClick = () => {
  const targetRoute = props.to || '/subpages/bookliner'; // Wohin es nach dem Login gehen soll

  if (authStore.currentUser) {
    // Schon eingeloggt -> direkt zur Buchen-Seite
    router.push(targetRoute);
  } else {
    // Nicht eingeloggt -> zum Login, aber das Ziel merken!
    router.push({
      path: '/subpages/login',
      query: { redirect: targetRoute }
    });
  }
};
</script>

<style scoped>
.liner-btn {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  font-weight: 700;
  font-family: sans-serif;
  padding: 12px 24px;
  border: 2px solid var(--shadow-brutal);
  border-radius: 9999px;
  /* Macht die Form pillenartig */

  box-shadow: 4px 4px 0px var(--shadow-brutal);

  cursor: pointer;
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease;
}

/* Klick-Effekt: Der Button drückt sich nach unten */
.liner-btn:active {
  box-shadow: 0px 0px 0px var(--shadow-brutal);
  transform: translate(4px, 4px);
}
</style>
