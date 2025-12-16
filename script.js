// DODAJ OVO U SCRIPT SEKCIJU NAKON INICIJALIZACIJE

// Popravlja touch events - sprečava immediate activation
document.addEventListener('DOMContentLoaded', function() {
    // Zamjenjuje touchstart sa touchend za bolje korisničko iskustvo
    const touchElements = document.querySelectorAll('.option, .tf-btn, button, .icon-btn, .question-item');
    
    touchElements.forEach(element => {
        // Ukloni postojeći touchstart event listener ako postoji
        element.removeEventListener('touchstart', handleTouchStart);
        
        // Dodaj touchend event listener
        element.addEventListener('touchend', function(e) {
            // Sprečava double firing sa click eventom
            e.preventDefault();
            
            // Emulira click event
            this.click();
        }, { passive: false });
    });
    
    // Funkcija za handle touch start
    function handleTouchStart(e) {
        // Dodaje visual feedback
        this.classList.add('touch-active');
        
        // Uklanja class nakon animacije
        setTimeout(() => {
            this.classList.remove('touch-active');
        }, 300);
    }
    
    // Dodaj CSS class za touch feedback
    const style = document.createElement('style');
    style.textContent = `
        .touch-active {
            transform: scale(0.95);
            opacity: 0.9;
            transition: transform 0.1s ease, opacity 0.1s ease;
        }
        
        /* Bolji feedback za odabir opcija */
        .option.selected, .tf-btn.selected {
            box-shadow: 0 0 0 3px rgba(52, 152, 219, 0.3);
        }
        
        /* Sprečava text selection na tap */
        * {
            -webkit-user-select: none;
            -moz-user-select: none;
            -ms-user-select: none;
            user-select: none;
        }
        
        /* Dozvoljava selection samo u pitanjima */
        .question-text {
            -webkit-user-select: text;
            -moz-user-select: text;
            -ms-user-select: text;
            user-select: text;
        }
    `;
    document.head.appendChild(style);
    
    // Sprečava context menu na dugom pritisku
    document.addEventListener('contextmenu', function(e) {
        if (e.target.classList.contains('option') || 
            e.target.classList.contains('tf-btn') || 
            e.target.tagName === 'BUTTON') {
            e.preventDefault();
        }
    });
});