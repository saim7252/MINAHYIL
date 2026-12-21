
function celebrate() {
    const emojis = ["❤️", "💖", "💕", "🌸", "✨", "🎉", "💗"];

    for (let i = 0; i < 50; i++) {
        const particle = document.createElement("div");

        particle.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        particle.style.position = "fixed";
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.top = "-30px";
        particle.style.fontSize = (20 + Math.random() * 25) + "px";
        particle.style.zIndex = "9999";
        particle.style.pointerEvents = "none";

        document.body.appendChild(particle);

        const duration = 3 + Math.random() * 3;

        particle.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                { transform: `translateY(110vh) rotate(360deg)`, opacity: 0 }
            ],
            {
                duration: duration * 1000,
                easing: "linear"
            }
        );

        setTimeout(() => {
            particle.remove();
        }, duration * 1000);
    }
}

function playMusic() {
    const music = document.getElementById("birthdayMusic");

    music.play().catch(() => {
        alert("Please check your birthday.mp3 music file.");
    });
}

function pauseMusic() {
    const music = document.getElementById("birthdayMusic");
    music.pause();
}
