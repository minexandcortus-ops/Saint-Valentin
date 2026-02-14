document.addEventListener('DOMContentLoaded', () => {
    const eggWrapper = document.getElementById('egg-wrapper');
    const dinoWrapper = document.getElementById('dino-wrapper');
    const cracksGroup = document.getElementById('cracks');
    const crack1 = document.querySelector('.crack-1');
    const crack2 = document.querySelector('.crack-2');
    const crack3 = document.querySelector('.crack-3');
    const mainText = document.getElementById('main-text');
    const instruction = document.querySelector('.instruction');
    const proposalUi = document.getElementById('proposal-ui');
    const finalMessage = document.getElementById('final-message');
    const yesBtn = document.getElementById('yesBtn');

    let clicks = 0;
    const hatchThreshold = 8;

    eggWrapper.addEventListener('click', () => {
        clicks++;

        // Remove existing shake classes to re-trigger reflow/animation
        eggWrapper.classList.remove('shake-small', 'shake-hard');
        void eggWrapper.offsetWidth; // Trigger reflow

        if (clicks < 3) {
            eggWrapper.classList.add('shake-small');
        } else if (clicks < hatchThreshold) {
            eggWrapper.classList.add('shake-hard');
        }

        // Show cracks progressively
        cracksGroup.style.opacity = 1;
        if (clicks === 2) crack1.style.display = 'block';
        if (clicks === 4) crack2.style.display = 'block';
        if (clicks === 6) crack3.style.display = 'block';

        // Hatching Moment
        if (clicks >= hatchThreshold) {
            hatchEgg();
        }
    });

    function hatchEgg() {
        // 1. Explosion visuals
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#fffbe0', '#e0e0e0'] // Egg shell colors
        });

        // 2. Hide Egg, Show Dino
        eggWrapper.classList.add('egg-broken-hide');
        setTimeout(() => {
            eggWrapper.style.display = 'none';
        }, 500);

        dinoWrapper.classList.remove('hidden');
        // Small delay for the pop effect
        setTimeout(() => {
            dinoWrapper.classList.add('popped');
        }, 100);

        // 3. Change Text
        mainText.style.opacity = 0;
        instruction.style.opacity = 0;

        setTimeout(() => {
            mainText.innerHTML = "Veux-tu être ma Valentine ?";
            mainText.style.opacity = 1;
            instruction.style.display = 'none';
        }, 600);

        // Continuous confetti immediately
        const duration = 5 * 1000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());

        // Create floating hearts
        setInterval(() => {
            const heart = document.createElement('div');
            heart.classList.add('bg-heart');
            heart.innerHTML = '❤️';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 4) + 's';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            document.body.appendChild(heart);

            // Clean up
            setTimeout(() => {
                heart.remove();
            }, 8000);
        }, 300);
    }
});
