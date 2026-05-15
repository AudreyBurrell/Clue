import { loadFromLocalStorage } from "../utils/stateHelpers.js";

export function checkAgainstAccusation(computerName) {
    let hand = [];
    if (computerName.toUpperCase() == "COMPUTER 1") {
        hand = loadFromLocalStorage('computer1Cards');
    } else {
        hand = loadFromLocalStorage("computer2Cards");
    }
    const computerInformation = hand
        .filter(x => typeof x === "string")
        .map(x => x.toUpperCase());
    let accusationCards = loadFromLocalStorage('accusationData');
    let canProveWrong = false;
    for (let card of accusationCards) {
        let currentCard = card.toUpperCase();
        if (computerInformation.includes(currentCard)) {
            canProveWrong = true;
            break;
        }
    }
    return canProveWrong;
}