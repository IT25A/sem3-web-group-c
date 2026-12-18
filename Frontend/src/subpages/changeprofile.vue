<template>
  <section class="change-page" aria-labelledby="cp-title">
    <div class="cp-top-bar">
      <button type="button" class="back-btn" @click="goBack">
        ← Zurück zu Mein Konto
      </button>
    </div>

    <div class="cp-card">
      <header class="cp-head">
        <p class="cp-kicker">Kontoeinstellungen</p>
        <h1 id="cp-title">Profil bearbeiten</h1>
        <p class="cp-sub">
          Aktualisiere deine persönlichen Angaben oder verwalte dein Konto.
        </p>
      </header>

      <form class="cp-form" @submit.prevent="handleUpdateProfile">
        <div class="form-group">
          <label for="name">Name</label>
          <input id="name" v-model="form.name" type="text" required />
        </div>

        <div class="form-group">
          <label for="email">E-Mail-Adresse</label>
          <input id="email" v-model="form.email" type="email" required />
        </div>

        <div class="form-group">
          <label for="city">Stadt</label>
          <input id="city" v-model="form.city" type="text" required />
        </div>


        <p v-if="statusMessage" class="status-msg">{{ statusMessage }}</p>
        <p v-if="errorMessage" class="error-msg">{{ errorMessage }}</p>

        <div class="cp-actions">
          <button type="submit" class="save-btn" :disabled="isLoading">
            {{ isLoading ? "Speichert..." : "Änderungen speichern" }}
          </button>

          <button type="button" class="delete-btn" @click="handleDeleteProfile">
            Konto endgültig löschen
          </button>
        </div>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/authStore";

const router = useRouter();
const authStore = useAuthStore();

const form = ref({
  name: authStore.currentUser?.name || "",
  email: authStore.currentUser?.email || "",
  city: authStore.currentUser?.city || "",
});

const statusMessage = ref("");
const errorMessage = ref("");
const isLoading = ref(false);

const getUserUrl = () =>
  `http://localhost:3000/api/users/${authStore.currentUser?.id}`;

function getAuthHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  const authHeader =
    authStore.authHeader || localStorage.getItem("bbl_auth_header");
  if (authHeader) {
    headers.Authorization = authHeader;
  }
  return headers;
}

// 1. READ: Aktuelle Profildaten beim Laden aus dem Backend holen
onMounted(async () => {
  if (!authStore.currentUser) return;

  try {
    const res = await fetch(getUserUrl(), {
      headers: getAuthHeaders(),
    });

    if (res.ok) {
      const data = await res.json();
      const user = data.user || data;
      form.value = {
        name: user.name || "",
        email: user.email || "",
        city: user.city || "",
      };
      authStore.currentUser = { ...authStore.currentUser, ...user };
    }
  } catch (err) {
    console.error("Fehler beim Laden des Profils:", err);
  }
});

// 2. UPDATE: Änderungen speichern
const handleUpdateProfile = async () => {
  errorMessage.value = "";
  statusMessage.value = "";
  isLoading.value = true;

  try {
    const res = await fetch(getUserUrl(), {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(form.value),
    });

    const data = await res.json();

    if (!res.ok) {
      errorMessage.value =
        data.error || "Änderungen konnten nicht gespeichert werden.";
      return;
    }

    const updatedUser = data.user || {
      ...authStore.currentUser,
      ...form.value,
    };
    authStore.currentUser = updatedUser;
    statusMessage.value = "Änderungen gespeichert! Du wirst zurückgeleitet...";

    setTimeout(() => {
      router.push("/subpages/myprofile");
    }, 900);
  } catch (err) {
    errorMessage.value = "Server nicht erreichbar.";
  } finally {
    isLoading.value = false;
  }
};

// 3. DELETE: Konto löschen
const handleDeleteProfile = async () => {
  const confirmed = window.confirm(
    "Möchtest du dein Konto wirklich unwiderruflich löschen?",
  );
  if (!confirmed) return;

  errorMessage.value = "";

  try {
    const res = await fetch(getUserUrl(), {
      method: "DELETE",
      headers: getAuthHeaders(),
    });

    if (!res.ok) {
      const data = await res.json();
      errorMessage.value = data.error || "Konto konnte nicht gelöscht werden.";
      return;
    }

    authStore.logout();
    router.push("/subpages/home");
  } catch (err) {
    errorMessage.value = "Server nicht erreichbar.";
  }
};

const goBack = () => {
  router.push("/subpages/myprofile");
};
</script>

<style scoped>
.change-page {
  max-width: 720px;
  margin: 0 auto;
  padding: 2.5rem 1.25rem 4rem;
  color: var(--text-primary);
}

.cp-top-bar {
  margin-bottom: 1.25rem;
}

.back-btn {
  background: var(--bg-surface);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 999px;
  padding: 0.55rem 1.15rem;
  font: inherit;
  font-weight: 700;
  box-shadow: 3px 3px 0 var(--shadow-brutal);
  cursor: pointer;
}

.back-btn:hover {
  background: var(--bg-navbar-hover);
}

.cp-card {
  background: var(--bg-surface);
  border: 2px solid var(--shadow-brutal);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 6px 6px 0 var(--shadow-brutal);
}

.cp-kicker {
  margin: 0 0 0.4rem;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--text-secondary);
}

.cp-head h1 {
  margin: 0 0 0.4rem;
  font-size: clamp(1.8rem, 4vw, 2.5rem);
  line-height: 1.1;
}

.cp-sub {
  margin: 0 0 1.75rem;
  color: var(--text-secondary);
}

.cp-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.form-group label {
  font-weight: 700;
  font-size: 0.95rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  box-sizing: border-box;
  background: var(--bg-page);
  color: var(--text-primary);
  border: 2px solid var(--shadow-brutal);
  border-radius: 12px;
  padding: 0.85rem 1rem;
  font: inherit;
  transition: box-shadow 0.15s ease, transform 0.15s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  box-shadow: 4px 4px 0 var(--accent-purple-deep);
  transform: translate(-2px, -2px);
}

.status-msg {
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--card-green);
  color: var(--text-primary);
  font-weight: 700;
}

.error-msg {
  margin: 0;
  padding: 0.75rem 1rem;
  border-radius: 12px;
  border: 2px solid var(--shadow-brutal);
  background: var(--card-peach);
  color: var(--text-primary);
  font-weight: 700;
}

.cp-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 0.75rem;
  padding-top: 1.25rem;
  border-top: 2px solid var(--border-subtle);
}

.save-btn,
.delete-btn {
  font: inherit;
  font-weight: 700;
  padding: 12px 24px;
  border: 2px solid var(--shadow-brutal);
  border-radius: 9999px;
  box-shadow: 4px 4px 0 var(--shadow-brutal);
  cursor: pointer;
  transition: transform 0.1s ease, box-shadow 0.1s ease;
}

.save-btn {
  background: var(--icon-lime);
  color: var(--avatar-ink);
}

.delete-btn {
  background: var(--card-peach);
  color: var(--avatar-ink);
}

.save-btn:active,
.delete-btn:active {
  box-shadow: 0 0 0 var(--shadow-brutal);
  transform: translate(4px, 4px);
}
</style>
