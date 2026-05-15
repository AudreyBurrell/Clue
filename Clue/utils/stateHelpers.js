//helper functions that have to do with local storage

export function saveToLocalStorage(key, value) {
    let temp = JSON.stringify(value);
    localStorage.setItem(key, temp);
}

export function loadFromLocalStorage(key) {
    let data = localStorage.getItem(key);
    if(!data) {
        return null;
    }
    let parsedData = JSON.parse(data);
    return parsedData;
}