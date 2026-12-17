<template>
    <button class="change-btn" @click="buttonClick">
        <slot />
    </button>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const props = defineProps<{
    to?: string;
}>();

const router = useRouter();

const buttonClick = () => {
    if (props.to) {
        router.push({ path: props.to });
    }
};
</script>

<style scoped>
.change-btn {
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
.change-btn:active {
    box-shadow: 0px 0px 0px var(--shadow-brutal);
    transform: translate(4px, 4px);
}
</style>
