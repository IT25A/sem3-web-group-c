const API_BASE_URL = 'http://localhost:3000/api';

export interface Review {
    id: number;
    booking_id: number;
    reviewer_id: number;
    reviewee_id: number;
    rating: number;
    comment: string;
    created_at: string;
    reviewer_name?: string;
    reviewer_initials?: string;
}

export interface NewReviewData {
    booking_id: number;
    reviewee_id: number;
    rating: number;
    comment: string;
}

/**
 * Lädt alle Bewertungen für einen bestimmten Liner aus dem Backend.
 * @param userId - Die ID des bewerteten Nutzers.
 * @returns Eine Liste der erhaltenen Bewertungen.
 */

export async function fetchReviewsForUser(userId: number): Promise<Review[]> {
    const response = await fetch(`${API_BASE_URL}/users/${userId}/reviews`);

    if (!response.ok) {
        throw new Error('Bewertungen konnten nicht geladen werden.');
    }

    return await response.json();
}

/**
 * Sendet eine neue Bewertung an das Backend (erfordert Basic Auth).
 * @param reviewData - Die Formulardaten der Bewertung.
 * @param basicAuthHeader - Der fertige Header-Wert ("Basic ...").
 * @returns Die neu gespeicherte Bewertung.
 */

export async function createReview(
    reviewData: NewReviewData,
    basicAuthHeader: string
): Promise<Review> {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Authorization: basicAuthHeader
        },
        body: JSON.stringify(reviewData)
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Bewertung konnte nicht gespeichert werden.');
    }

    return await response.json();
}