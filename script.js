document.addEventListener('DOMContentLoaded', () => {
    const heart = document.getElementById('heart');
    const letterContainer = document.getElementById('letter-container');

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let vx = (Math.random() - 0.5) * 30; // Velocidad horizontal
    let vy = (Math.random() - 0.5) * 30; // Velocidad vertical
    const speed = 100; // Aumenta para más dificultad

    function animate() {
        const container = document.body;
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;
        const heartWidth = heart.offsetWidth;
        const heartHeight = heart.offsetHeight;

        // Mover el corazón
        x += vx;
        y += vy;

        // Rebotar en los bordes
        if (x + heartWidth > containerWidth || x < 0) {
            vx *= -1;
            x += vx; // Asegurarse de que no se quede atascado
        }
        if (y + heartHeight > containerHeight || y < 0) {
            vy *= -1;
            y += vy; // Asegurarse de que no se quede atascado
        }

        // Añadir un poco de aleatoriedad al movimiento para que no sea predecible
        if (Math.random() > 0.95) {
            vx += (Math.random() - 0.5) * speed;
            vy += (Math.random() - 0.5) * speed;

            // Limitar la velocidad máxima
            vx = Math.max(-15, Math.min(15, vx));
            vy = Math.max(-15, Math.min(15, vy));
        }

        heart.style.left = `${x}px`;
        heart.style.top = `${y}px`;

        requestAnimationFrame(animate);
    }

    // Muestra la carta cuando se hace clic en el corazón
    heart.addEventListener('click', () => {
        letterContainer.style.display = 'flex';
    });

    // Opcional: Oculta la carta si se hace clic fuera de ella
    letterContainer.addEventListener('click', (e) => {
        if (e.target === letterContainer) {
            letterContainer.style.display = 'none';
        }
    });

    // Iniciar la animación
    animate();
});
