import { ref } from 'vue';
import { defineStore } from 'pinia';

export const themeChangeStore = defineStore('theme', () => {
    const isDark = ref(false)
    let initialized = false;

    const applyTheme = (darkMode: boolean) => {
        isDark.value = darkMode;
        if (darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    }

    const toggleTheme = () => {
        const newTheme = !isDark.value;
        applyTheme(newTheme);

        const systemIsDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

        if (newTheme === systemIsDark) {
            // Entspricht wieder dem OS -> Override aufheben!
            localStorage.removeItem('theme');
        } else {
            // Weicht bewusst vom OS ab -> Override merken
            localStorage.setItem('theme', newTheme ? 'dark' : 'light');
        }
    }

    const initializeTheme = () => {
        if (initialized) return;
        initialized = true;

        const savedTheme = localStorage.getItem('theme');
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

        if (savedTheme === 'dark' || savedTheme === 'light') {
            applyTheme(savedTheme === 'dark');
        } else {
            applyTheme(systemPrefersDark.matches);
        }

        systemPrefersDark.addEventListener('change', (e) => {
            if (!localStorage.getItem('theme')) {
                applyTheme(e.matches);
            }
        })
    }

    return {
        isDark,
        toggleTheme,
        initializeTheme
    }
});
