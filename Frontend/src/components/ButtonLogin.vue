<template>
    <button class="login-btn" @click="LoginClick">
        <slot />
    </button>
</template>

<script setup lang="ts">
import "@/assets/main.css";
import { useRouter } from 'vue-router';

const router = useRouter()
const LoginClick = () => {
    router.push({
        path: "/subpages/login"
    })
}
// Reaktive Variablen oder Logik hier einfügen
</script>

<style scoped>
.login-btn {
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
.login-btn:active {
    box-shadow: 0px 0px 0px var(--shadow-brutal);
    transform: translate(4px, 4px);
}
</style>