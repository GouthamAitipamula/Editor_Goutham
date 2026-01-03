// --- INTRO SEQUENCE ---
window.addEventListener('load', () => {
    // 1. Wait for the text animation to play (3000ms = 3 seconds)
    setTimeout(() => {
        const intro = document.getElementById('intro-screen');
        
        // 2. Add the class that fades it out
        intro.classList.add('fade-out-intro');
        
        // 3. Optional: Allow scroll again (if we locked it)
        document.body.style.overflow = 'auto';
        
    }, 2800); // Adjust this time to make it longer/shorter
});


console.log("Script loaded successfully!");

// 1. Get the modal elements
const modal = document.getElementById('film-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalRole = document.getElementById('modal-role');
const modalLink = document.getElementById('modal-link'); 
const closeBtn = document.querySelector('.close-btn');

// 2. Get all film cards
const cards = document.querySelectorAll('.film-card');

// Check if we found cards
if (cards.length === 0) {
    console.error("No film cards found! Check your class names.");
}

// 3. Add click event to every card
cards.forEach(card => {
    card.addEventListener('click', (e) => {
        try {
            // Find elements inside the clicked card
            const imgElement = card.querySelector('img');
            const titleElement = card.querySelector('h3');
            const roleElement = card.querySelector('.role-list');
            
            // Get the data safely
            const imgSource = imgElement ? imgElement.src : '';
            const titleText = titleElement ? titleElement.innerText : 'Unknown Title';
            const roleText = roleElement ? roleElement.innerText : 'Unknown Role';
            const videoLink = card.getAttribute('data-link');

            // Update Modal
            if (modalImg) modalImg.src = imgSource;
            if (modalTitle) modalTitle.innerText = titleText;
            if (modalRole) modalRole.innerText = roleText;
            
            // Update Link Logic
            if (modalLink) {
                if (videoLink && videoLink !== '#') {
                    modalLink.href = videoLink;
                    modalLink.style.pointerEvents = "auto"; 
                    modalLink.querySelector('.play-hint').style.display = 'block';
                } else {
                    modalLink.removeAttribute('href'); // Remove link if none exists
                    modalLink.style.pointerEvents = "none"; // Make unclickable
                    modalLink.querySelector('.play-hint').style.display = 'none'; // Hide play button
                }
            }

            // Show the modal
            if (modal) modal.classList.add('show');

        } catch (error) {
            console.error("Something went wrong when clicking:", error);
        }
    });
});

// 4. Close functionality
if (closeBtn) {
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });
}

// Close if user clicks outside the box
window.addEventListener('click', (e) => {
    if (e.target == modal) {
        modal.classList.remove('show');
    }
});

// --- SCROLL ANIMATION --- //
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show'); // Add class when visible
        }
    });
});

// Find all hidden elements and tell the observer to watch them
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));