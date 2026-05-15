export function chooseRandom(list) {
    if (!Array.isArray(list) || list.length === 0) {
        return null;
    }
    const index = Math.floor(Math.random() * list.length);
    return list[index];
}