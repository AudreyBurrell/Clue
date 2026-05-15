let paused = false;
let pauseRevolvers = [];

export function setPaused(value) {
    paused = value;
    if (!paused) {
        pauseRevolvers.forEach(resolve => resolve());
        pauseRevolvers = [];
    }
}

export function isPaused() {
    return paused;
}

export async function sleep(ms) {
    let elapsed = 0;
    const interval = 50;

    while (elapsed < ms) {
        if (paused) {
            await new Promise(resolve => pauseRevolvers.push(resolve));
        }

        await new Promise(resolve => setTimeout(resolve, interval));
        elapsed += interval;
    }
}