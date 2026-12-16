import { ref, watch } from 'vue';
import { defineStore } from 'pinia';

export interface UserProfile {
    id: number;
    name: string;
    email: string;
    initials: string;
    city: string;
    rating: number;
    hourly_rate: number;
}

// Hilfsfunktion damit setSession bei Passwörtern mit Umlaut oder Sonderzeichen nicht abstürzt
function encodeBase64Utf8(value: string): string {
    const bytes = new TextEncoder().encode(value);
    let binary = '';
    for (const byte of bytes) {
        binary += String.fromCharCode(byte);
    }
    return btoa(binary);
}

export const useAuthStore = defineStore('auth', () => {
    // 1. Beim Laden vorhandene Daten aus dem localStorage holen
    const savedUser = localStorage.getItem('bbl_user');
    const savedAuth = localStorage.getItem('bbl_auth_header');

    const currentUser = ref<UserProfile | null>(
        savedUser ? JSON.parse(savedUser) : null
    );
    const authHeader = ref<string>(savedAuth || '');

    // 2. Änderungen automatisch mit dem localStorage synchronisieren
    watch(
        currentUser,
        (newUser) => {
            if (newUser) {
                localStorage.setItem('bbl_user', JSON.stringify(newUser));
            } else {
                localStorage.removeItem('bbl_user');
            }
        },
        { deep: true }
    );

    watch(authHeader, (newHeader) => {
        if (newHeader) {
            localStorage.setItem('bbl_auth_header', newHeader);
        } else {
            localStorage.removeItem('bbl_auth_header');
        }
    });

    // 3. Aktionen für Login & Logout
    function setSession(user: UserProfile, email: string, password: string) {
        currentUser.value = user;
        // Erzeugt aus "aylin@example.de:demo1234" den Base64-String für Basic Auth
        authHeader.value = 'Basic ' + encodeBase64Utf8(`${email}:${password}`);
    }

    function logout() {
        currentUser.value = null;
        authHeader.value = '';
    }

    return {
        currentUser,
        authHeader,
        setSession,
        logout
    };
});