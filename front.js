// ===============================
// IMAGE GALLERY SCRIPT
// ===============================

// Select all gallery cards and images
const cards = document.querySelectorAll(".card");
const images = document.querySelectorAll(".card img");
const buttons = document.querySelectorAll(".filter-buttons button");

// Lightbox Elements
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");

let currentIndex = 0;

// ===============================
// FILTER GALLERY
// ===============================

function filterGallery(category) {

    // Active Button
    buttons.forEach(btn => btn.classList.remove("active"));
    event.target.classList.add("active");

    cards.forEach(card => {

        if (category === "all") {

            card.style.display = "block";

        }

        else if (card.classList.contains(category)) {

            card.style.display = "block";

        }

        else {

            card.style.display = "none";

        }

    });

}

// ===============================
// OPEN LIGHTBOX
// ===============================

function openLightbox(index) {

    currentIndex = index;

    lightbox.style.display = "flex";

    lightboxImage.src = images[currentIndex].src;

}

// ===============================
// CLOSE LIGHTBOX
// ===============================

function closeLightbox() {

    lightbox.style.display = "none";

}

// ===============================
// NEXT / PREVIOUS
// ===============================

function changeSlide(step) {

    currentIndex += step;

    if (currentIndex >= images.length) {

        currentIndex = 0;

    }

    if (currentIndex < 0) {

        currentIndex = images.length - 1;

    }

    lightboxImage.src = images[currentIndex].src;

}

// ===============================
// KEYBOARD SUPPORT
// ===============================

document.addEventListener("keydown", function (e) {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {

            changeSlide(1);

        }

        if (e.key === "ArrowLeft") {

            changeSlide(-1);

        }

        if (e.key === "Escape") {

            closeLightbox();

        }

    }

});

// ===============================
// CLOSE WHEN CLICK OUTSIDE IMAGE
// ===============================

lightbox.addEventListener("click", function (e) {

    if (e.target === lightbox) {

        closeLightbox();

    }

});

// ===============================
// AUTO PLAY (Every 5 Seconds)
// ===============================

let autoSlide = setInterval(() => {

    if (lightbox.style.display === "flex") {

        changeSlide(1);

    }

}, 5000);

// ===============================
// PAUSE AUTO PLAY ON MOUSE OVER
// ===============================

lightboxImage.addEventListener("mouseenter", () => {

    clearInterval(autoSlide);

});

lightboxImage.addEventListener("mouseleave", () => {

    autoSlide = setInterval(() => {

        if (lightbox.style.display === "flex") {

            changeSlide(1);

        }

    }, 5000);

});

// ===============================
// IMAGE LOADING ANIMATION
// ===============================

images.forEach(img => {

    img.onload = () => {

        img.style.opacity = "1";

        img.style.transform = "scale(1)";

    };

});

// ===============================
// CONSOLE MESSAGE
// ===============================

console.log("✅ Responsive Photo Gallery Loaded Successfully!");