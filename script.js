const main = document.querySelector('main');
const sections = Array.from(document.querySelectorAll('main section'));
let currentTranslateY = 0;
let isAnimating = false;

function updateTransform() {
    main.style.transform = `translateY(${currentTranslateY}px)`;
}

function slideToSection(index) {
    if (isAnimating || index < 0 || index >= sections.length) return;
    isAnimating = true;
    const targetY = -index * window.innerHeight;
    const duration = 600; // ms
    const startY = currentTranslateY;
    const startTime = performance.now();

    function animate(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeInOut = progress < 0.5 ? 2 * progress * progress : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        currentTranslateY = startY + (targetY - startY) * easeInOut;
        updateTransform();
        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            isAnimating = false;
        }
    }
    requestAnimationFrame(animate);
}

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        const targetId = link.getAttribute('href').slice(1);
        const targetIndex = sections.findIndex(section => section.id === targetId);
        if (targetIndex !== -1) {
            slideToSection(targetIndex);
        }
    });
});

main.addEventListener('wheel', event => {
    if (isAnimating) return;
    event.preventDefault();

    const delta = event.deltaY;
    const currentIndex = Math.round(-currentTranslateY / window.innerHeight);
    const nextIndex = delta > 0
        ? Math.min(sections.length - 1, currentIndex + 1)
        : Math.max(0, currentIndex - 1);

    if (nextIndex !== currentIndex) {
        slideToSection(nextIndex);
    }
}, { passive: false });