<template>
  <main class="login-page">
    <div class="login-card">
      <div class="login-header">
        <span class="login-badge">Willkommen zurück</span>
        <h1>Einloggen</h1>
      </div>

      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">E-Mail-Adresse</label>
          <input id="email" v-model="email" type="email" placeholder="name@beispiel.de" required />
        </div>

        <div class="form-group">
          <div class="label-row">
            <label for="password">Passwort</label>
          </div>
          <input id="password" v-model="password" type="password" placeholder="••••••••" required />
        </div>

        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <button type="submit" class="submit-btn" :disabled="isLoading">
          {{ isLoading ? 'Wird angemeldet...' : 'Jetzt anmelden' }}
        </button>
      </form>

      <div class="login-footer">
        <p>
          Noch kein Konto?
          <RouterLink to="/subpages/registration" class="registration-link">Jetzt registrieren</RouterLink>
        </p>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';

const LOGIN_URL = 'http://localhost:3000/api/auth/login'; // <-- Ggf. an eure Backend-Route anpassen

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const email = ref('');
const password = ref('');
const errorMessage = ref('');
const isLoading = ref(false);

const handleLogin = async () => {
  errorMessage.value = '';
  isLoading.value = true;

  try {
    const response = await fetch(LOGIN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: email.value.trim(),
        password: password.value
      })
    });

    const data = await response.json();

    if (!response.ok) {
      errorMessage.value = data.error || data.message || 'E-Mail oder Passwort falsch.';
      return;
    }

    // Falls euer Backend { user: {...} } oder direkt das User-Objekt zurückgibt:
    const userProfile = data.user || data;

    // Speichert User + Basic-Auth-Header automatisch im Pinia-Store & localStorage
    authStore.setSession(userProfile, email.value.trim(), password.value);

    const redirectTo = (route.query.redirect as string) || '/subpages/myprofile';
router.push(redirectTo);

  } catch (err) {
    errorMessage.value = 'Server nicht erreichbar. Läuft das Backend auf Port 3000?';
  } finally {
    isLoading.value = false;
  }
};
</script>

<style scoped>
.login-page {
  background-color: var(--bg-page);
  color: var(--text-primary);
  min-height: calc(100vh - 80px);
  padding: 3rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.login-card {
  width: 100%;
  max-width: 460px;
  background-color: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 24px;
  padding: 2.5rem 2.25rem;
  box-shadow: 8px 8px 0px var(--shadow-brutal);
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.login-header {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.login-badge {
  display: inline-block;
  background-color: var(--icon-lime);
  color: var(--avatar-ink);
  font-size: 0.78rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  padding: 0.35rem 0.9rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
}

.login-header h1 {
  font-size: 2.1rem;
  font-weight: 800;
  line-height: 1.1;
  color: var(--text-primary);
  margin: 0;
}

.login-header p {
  font-size: 0.98rem;
  line-height: 1.5;
  color: var(--text-secondary);
  margin: 0;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.label-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.form-group label {
  font-size: 0.92rem;
  font-weight: 700;
  color: var(--text-primary);
}

.forgot-link {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--accent-purple-deep);
  text-decoration: none;
}

.forgot-link:hover {
  text-decoration: underline;
}

.form-group input {
  width: 100%;
  box-sizing: border-box;
  background-color: var(--bg-page);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  padding: 0.85rem 1rem;
  font-size: 1rem;
  transition: box-shadow 0.15s ease, transform 0.15s ease;
}

.form-group input:focus {
  outline: none;
  box-shadow: 4px 4px 0px var(--accent-purple-deep);
  transform: translate(-2px, -2px);
}

.error-msg {
  background-color: var(--icon-peach);
  color: var(--avatar-ink);
  border: 2px solid var(--shadow-brutal);
  border-radius: 10px;
  padding: 0.65rem 0.9rem;
  font-size: 0.9rem;
  font-weight: 700;
  margin: 0;
}

.submit-btn {
  margin-top: 0.5rem;
  width: 100%;
  background-color: var(--accent-purple-deep);
  color: var(--text-on-dark);
  font-size: 1.05rem;
  font-weight: 800;
  padding: 0.95rem 1.5rem;
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  box-shadow: 4px 4px 0px var(--shadow-brutal);
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.submit-btn:hover {
  background-color: var(--accent-purple);
}

.submit-btn:active {
  box-shadow: 0px 0px 0px var(--shadow-brutal);
  transform: translate(4px, 4px);
}

.login-footer {
  text-align: center;
  padding-top: 1.25rem;
  border-top: 2px solid var(--border-subtle);
}

.login-footer p {
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin: 0;
}

.register-link {
  color: var(--accent-purple-deep);
  font-weight: 800;
  text-decoration: none;
  margin-left: 0.25rem;
}

.register-link:hover {
  text-decoration: underline;
}

@media (max-width: 480px) {
  .login-card {
    padding: 2rem 1.5rem;
  }
}
</style>
