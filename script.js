
/* ==================================
   BINUTHI LOVE SURPRISE WEBSITE
================================== */


/* Background Music */

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

function toggleMusic() {

    if (isPlaying) {

        music.pause();

        musicBtn.innerHTML = "♫ Play Music";

        isPlaying = false;

    } else {

        music.play().then(() => {

            musicBtn.innerHTML = "♫ Pause Music";

            isPlaying = true;

        }).catch(() => {

            alert("Please check your music.mp3 file!");

        });

    }

}


/* Load 29 Photos Automatically */

const gallery = document.getElementById("photoGallery");

for (let i = 1; i <= 29; i++) {

    const card = document.createElement("div");

    card.className = "photo-card";

    card.innerHTML = `
        <img
            src="image/photo${i}.jpg"
            alt="Our Memory ${i}"
            loading="lazy"
            onerror="this.parentElement.style.display='none'"
        >

        <p>Memory ${i} ❤️</p>
    `;

    gallery.appendChild(card);

}


/* Floating Hearts */

function createHearts(amount = 1) {

    const container = document.getElementById("hearts-container");

    const heartTypes = [
        "❤️",
        "💕",
        "💗",
        "💖",
        "💜"
    ];

    for (let i = 0; i < amount; i++) {

        const heart = document.createElement("div");

        heart.className = "floating-heart";

        heart.innerHTML =
            heartTypes[Math.floor(Math.random() * heartTypes.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        heart.style.animationDuration =
            (5 + Math.random() * 5) + "s";

        container.appendChild(heart);

        setTimeout(() => {

            heart.remove();

        }, 10000);

    }

}


/* Continuous Floating Hearts */

setInterval(() => {

    createHearts(2);

}, 900);


/* Open Love Surprise */

function showLove() {

    document.getElementById("message").scrollIntoView({
        behavior: "smooth"
    });

    createHearts(25);

}


/* Final Surprise */

function finalSurprise() {

    const message = document.getElementById("finalMessage");

    message.innerHTML = "I LOVE YOU, BINUTHI! ❤️";

    createHearts(60);

    if (!isPlaying) {

        toggleMusic();

    }

}
