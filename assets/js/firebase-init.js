
        // Defer init until scripts load
        document.addEventListener('DOMContentLoaded', () => {
            // Firebase Config
            const firebaseConfig = {
                apiKey: "AIzaSyA1-7MYMKePNaVHH9SiLK0cQheXvdur_4U",
                authDomain: "celebritypacks-bb1e2.firebaseapp.com",
                projectId: "celebritypacks-bb1e2",
                storageBucket: "celebritypacks-bb1e2.firebasestorage.app",
                messagingSenderId: "1067889288732",
                appId: "1:1067889288732:web:ad19a5cdd0961c1dad61d9",
                measurementId: "G-8RWHZE4RMK"
            };

            // Initialize Firebase
            if (typeof firebase !== 'undefined') {
                firebase.initializeApp(firebaseConfig);
                window.auth = firebase.auth();
                window.db = firebase.firestore();

                // Initialize App Check (Security)
                if (firebase.appCheck) {
                    const appCheck = firebase.appCheck();
                    appCheck.activate(
                        '6LeLKEsaAAAAAI9TrJcNOhdHBZg5nWH2Dob9wdF6', // Public Site Key
                        true // Enable auto-refresh
                    );
                    console.log("🛡️ App Check Activated");
                }
            } else {
                console.error("Firebase SDK failed to load");
            }
        });
    