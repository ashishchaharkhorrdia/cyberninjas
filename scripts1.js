let currentSlide = 0;

const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function moveSlide(direction) {
    currentSlide += direction;

    if (currentSlide < 0) {
        currentSlide = totalSlides - 1; // Loop to the last slide
    } else if (currentSlide >= totalSlides) {
        currentSlide = 0; // Loop to the first slide
    }

    updateSlidePosition();
}

function updateSlidePosition() {
    const sliderWrapper = document.querySelector('.slider-wrapper');
    if (!sliderWrapper || slides.length === 0) return;
    const slideWidth = slides[0].offsetWidth;
    sliderWrapper.style.transform = `translateX(-${currentSlide * slideWidth}px)`;
}

// Optional: Auto-slide every 5 seconds
if (slides.length > 0) {
    setInterval(() => {
        moveSlide(1);
    }, 5000);
}

// Motivational Welcome Note
const motivationalQuotes = [
    "Believe you can and you're halfway there.",
    "The only way to do great work is to love what you do.",
    "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    "Don't watch the clock; do what it does. Keep going.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "It always seems impossible until it's done.",
    "Your limitation—it's only your imagination.",
    "Push yourself, because no one else is going to do it for you.",
    "Dream big and dare to fail.",
    "Hard work beats talent when talent doesn’t work hard.",
    "Great things never come from comfort zones.",
    "Small progress each day adds up to big results.",
    "Don’t stop until you’re proud.",
    "Doubt kills more dreams than failure ever will.",
    "Discipline is the bridge between goals and accomplishment."
];


function showMotivationalNote() {
    const quote = motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)];
    
    const note = document.createElement('div');
    note.classList.add('motivational-note');
    note.innerHTML = `
        <div class="note-content">
            <i class="fa-solid fa-quote-left"></i>
            <p>${quote}</p>
        </div>
        <button class="close-note" onclick="this.parentElement.remove()">&times;</button>
    `;
    
    document.body.appendChild(note);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (document.body.contains(note)) {
            note.remove();
        }
    }, 8000);
}

window.addEventListener('load', () => {
    // Hide loader
    const loader = document.querySelector('.loader-container');
    if (loader) {
        loader.style.display = 'none';
    }
    // Show motivational note
    showMotivationalNote();
});
