/* jQuery animate({ scrollTop }) 대체 */

let frameId = null;

const swing = (p) => 0.5 - Math.cos(p * Math.PI) / 2;

export function offsetTop(el) {
    return el.getBoundingClientRect().top + window.scrollY;
}

export function stopScroll() {
    if (frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
    }
}

export function animateScroll(to, duration = 400, onDone) {
    stopScroll();

    const from = window.scrollY;
    const start = performance.now();

    const step = (now) => {
        const p = Math.min((now - start) / duration, 1);
        window.scrollTo(0, from + (to - from) * swing(p));

        if (p < 1) {
            frameId = requestAnimationFrame(step);
        } else {
            frameId = null;
            onDone?.();
        }
    };

    frameId = requestAnimationFrame(step);
}
