
document.addEventListener("DOMContentLoaded", () => {

    // Background Music
    const bgMusic = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    window.toggleMusic = function () {
        if (!bgMusic) return;

        if (bgMusic.paused) {
            bgMusic.play()
                .then(() => {
                    if (musicBtn) musicBtn.textContent = "⏸ Pause Music";
                })
                .catch(error => console.log("Music error:", error));
        } else {
            bgMusic.pause();
            if (musicBtn) musicBtn.textContent = "🎵 Play Music";
        }
    };

    // Load 29 Photos
    const gallery = document.getElementById("gallery");

    if (gallery) {
        for (let i = 1; i <= 29; i++) {
            const img = document.createElement("img");

            img.src = `image/photo${i}.jpg`;
            img.alt = `Dushta Suri Memory ${i}`;
            img.loading = "lazy";

            img.onerror = function () {
                this.parentElement.remove();
            };

            const card = document.createElement("div");
            card.className = "photo-card";
            card.appendChild(img);

            gallery.appendChild(card);
        }
    }

    // Floating Hearts
    function createHeart() {
        const heart = document.createElement("div");

        heart.innerHTML = "❤️";
        heart.className = "floating-heart";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (3 + Math.random() * 4) + "s";

        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 7000);
    }

    setInterval(createHeart, 500);

    // Love Message
    window.showLove = function () {
        alert(
            "I LOVE YOU DUSHTA SURI ❤️\n\n" +
            "You are my favourite person.\n" +
            "Thank you for being part of my life. 💗"
        );
    };

    // Final Surprise
    window.finalSurprise = function () {
        const finalMessage = document.getElementById("finalMessage");

        if (finalMessage) {
            finalMessage.innerHTML =
                "I LOVE YOU, DUSHTA SURI! ❤️<br>" +
                "You are a beautiful part of my life. 💗";
        }
    };

});
