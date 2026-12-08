<template>
  <div class="page-container">
    <!-- Hier kommt der Inhalt der Seite hin -->
    <h1>Reviews</h1>
    <p>Was andere über uns denken.
      <br>
      P.S. negatives Feedback wird entfernt...
    </p>
  </div>
</template>

<script setup lang="ts">
import '@/assets/main.css'
import { ref, onMounted } from 'vue';
import { fetchReviewsForUser, createReview, type Review } from '@/services/reviewApi';
import { useAuthStore } from '@/stores/authStore';

const authStore = useAuthStore();
const reviews = ref<Review[]>([]);
const rating = ref<number>(5);
const comment = ref<string>('');
const errorMessage = ref<string>('');

// Beim Öffnen der Seite alle Reviews für Nutzer #2 (Mila) laden
onMounted(async () => {
  try {
    reviews.value = await fetchReviewsForUser(2);
  } catch (error) {
    errorMessage.value = 'Fehler beim Laden der Bewertungen.';
  }
});

// Beim Absenden des Formulars eine neue Bewertung schicken
async function handleReviewSubmit() {
  if (!authStore.authHeader) {
    errorMessage.value = 'Bitte logge dich zuerst ein.';
    return;
  }

  try {
    const created = await createReview(
      {
        booking_id: 2,
        reviewee_id: 2,
        rating: rating.value,
        comment: comment.value
      },
      authStore.authHeader
    );

    reviews.value.unshift(created);
    comment.value = '';
  } catch (error) {
    if (error instanceof Error) {
      errorMessage.value = error.message;
    }
  }
}
</script>

<style scoped>
/*für lokales css */
</style>