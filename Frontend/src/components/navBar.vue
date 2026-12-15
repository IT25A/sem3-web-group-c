<template>
  <div class="page-container">
    <nav class="navbar">
      <div class="navibar-left">
        <ul class="nav-Left">
          <li><router-link to="/subpages/home">Home</router-link></li>
          <li><router-link to="/subpages/aboutus">Über uns</router-link></li>
          <li><router-link to="/subpages/services">Services</router-link></li>
          <li><router-link to="/subpages/reviews">Reviews</router-link></li>
          <li><router-link to="/subpages/contact">Kontakt</router-link></li>
          <li><router-link to="/subpages/jobs">Jobs</router-link></li>
          <li><router-link to="/subpages/faq">FAQ</router-link></li>
        </ul>
      </div>

      <div class="navibar-right">
        <ul class="nav-Right">
          <li>
            <ButtonBookLiner to="/subpages/myprofile"
              >Liner buchen</ButtonBookLiner
            >
          </li>
          <li>
            <ButtonLogin>Login</ButtonLogin>
          </li>
          <li>
            <button
              type="button"
              class="theme-toggle"
              @click="themeChange.toggleTheme"
              :aria-label="
                isDark ? 'Zu Light Mode wechseln' : 'Zu Dark Mode wechseln'
              "
              :title="isDark ? 'Light Mode aktivieren' : 'Dark Mode aktivieren'"
            >
              <!-- Grafiken vom System holen-->
              <!-- Sonne (wird im Dark-Mode angezeigt) -->
              <svg
                v-if="isDark"
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path
                  d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
                />
              </svg>

              <!-- Mond (wird im Light-Mode angezeigt) -->
              <svg
                v-else
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />

                <!-- Alternativ: Grafiken hinterlegen:
                <img v-if="isDark" src="@/assets/sonne.svg" alt="Light Mode" class="theme-icon" />
      <img v-else src="@/assets/mond.svg" alt="Dark Mode" class="theme-icon" /> 
                -->
              </svg>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  </div>
</template>

<script setup lang="ts">
import ButtonBookLiner from "./ButtonBookLiner.vue";
import ButtonLogin from "./ButtonLogin.vue";
import { storeToRefs } from "pinia";
import { themeChangeStore } from "@/stores/themeStore.ts";

const themeChange = themeChangeStore();
const { isDark } = storeToRefs(themeChange);

// Reaktive Variablen oder Logik hier einfügen
</script>

<style scoped>
/* Horizontale Navigationbar */
.navbar {
  width: 100%;
  box-sizing: border-box;
  background-color: var(--bg-navbar);
  padding: 10px 24px;
  display: flex;
  align-items: center;
  position: fixed;
  top: 0;
  z-index: 1000;
}

.navibar-right {
  margin-left: auto;
}

.navbar ul {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.navbar li {
  margin: 0;
  padding: 0;
}

.navbar li a {
  display: block;
  padding: 10px 14px;
  color: var(--text-navbar);
  text-decoration: none;
  font-weight: 500;
  border-radius: 6px;
  transition:
    background-color 0.2s ease,
    color 0.2s ease;
}

.navbar li a:hover {
  background-color: var(--bg-navbar-hover);
  color: var(--text-navbar-hover);
}

.navibar-left,
.navibar-right {
  display: flex;
  align-items: center;
  gap: 1.5rem;
}

.theme-toggle {
  background-color: var(--btn-primary-bg);
  color: var(--btn-primary-text);
  border: 2px solid var(--shadow-brutal);
  border-radius: 9999px;
  padding: 12px 24px;

  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-shadow: 4px 4px 0px var(--shadow-brutal);

  cursor: pointer;
  transition:
    transform 0.1s ease,
    box-shadow 0.1s ease,
    opacity 0.2s ease;
}

.theme-toggle:hover {
  opacity: 0.9;
  transform: translate(-1px, -1px);
  box-shadow: 3px 3px 0px var(--shadow-brutal);
}

.theme-toggle:active {
  transform: translate(1px, 1px);
  box-shadow: 1px 1px 0px var(--shadow-brutal);
}

/* Falls du eigene <img>-Dateien statt Inline-SVG nutzt: 
.theme-icon {
  width: 18px;
  height: 18px;
  display: block;
}*/

[data-theme="dark"] .theme-icon {
  filter: invert(1);
}
</style>
