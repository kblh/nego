// Čekání na načtení DOM
document.addEventListener('DOMContentLoaded', () => {
    const video = document.getElementById('video');
    const errorMessage = document.getElementById('error-message');
    
    // Funkce pro zobrazení chyby
    function showError(message) {
        errorMessage.classList.remove('hidden');
        if (message) {
            errorMessage.querySelector('p').textContent = message;
        }
    }
    
    // Funkce pro skrytí chyby
    function hideError() {
        errorMessage.classList.add('hidden');
    }
    
    // Funkce pro získání přístupu ke kameře
    async function initCamera() {
        try {
            // Constraints pro zadní kameru
            const constraints = {
                video: {
                    facingMode: 'environment'
                }
            };
            
            // Získání streamu z kamery
            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            
            // Připojení streamu k video elementu
            video.srcObject = stream;
            
            // Skrytí chybové zprávy při úspěchu
            hideError();
            
            // Event listener pro případné chyby při přehrávání
            video.onerror = () => {
                showError('Chyba při zobrazování videa.');
            };
            
        } catch (error) {
            console.error('Chyba při přístupu ke kameře:', error);
            
            // Různé chybové zprávy podle typu chyby
            let errorText = 'Nepodařilo se získat přístup ke kameře.';
            
            if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
                errorText = 'Přístup ke kameře byl zamítnut. Povolte prosím přístup v nastavení prohlížeče.';
            } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
                errorText = 'Kamera nebyla nalezena. Zkontrolujte, zda je kamerové zařízení připojeno.';
            } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
                errorText = 'Kamera je již používána jinou aplikací.';
            } else if (error.name === 'OverconstrainedError' || error.name === 'ConstraintNotSatisfiedError') {
                errorText = 'Požadované nastavení kamery není podporováno.';
            }
            
            showError(errorText);
        }
    }
    
    // Funkce pro uvolnění streamu
    function stopCamera() {
        if (video.srcObject) {
            const tracks = video.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            video.srcObject = null;
        }
    }
    
    // Inicializace kamery
    initCamera();
    
    // Cleanup při opuštění stránky
    window.addEventListener('beforeunload', () => {
        stopCamera();
    });
    
    // Cleanup při skrytí stránky (pro mobilní zařízení)
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            // Volitelné: zastavit kameru při skrytí stránky
            // stopCamera();
        } else {
            // Obnovit kameru při zobrazení stránky
            if (!video.srcObject) {
                initCamera();
            }
        }
    });
});

// Registrace Service Worker pro PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./service-worker.js')
            .then(registration => {
                console.log('Service Worker registrován:', registration.scope);
            })
            .catch(error => {
                console.log('Service Worker registrace selhala:', error);
            });
    });
}

