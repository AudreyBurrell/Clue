export function launchConfetti(count = 120) {
    const colors = [
        "#ff4d4d", "#4dff4d", "#4d4dff",
        "#ffff4d", "#ff4dff", "#4dffff"
    ];

    for (let i = 0; i < count; i++) {
        const confetti = document.createElement("div");
        confetti.classList.add("confetti");

        // random styling
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDuration =
            3 + Math.random() * 2 + "s";
        confetti.style.width = 6 + Math.random() * 6 + "px";
        confetti.style.height = 10 + Math.random() * 8 + "px";

        document.body.appendChild(confetti);

        // cleanup
        setTimeout(() => confetti.remove(), 6000);
    }
}