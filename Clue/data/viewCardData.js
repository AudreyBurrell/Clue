//the user can view their cards

import { loadFromLocalStorage } from "../utils/stateHelpers.js";

export function initializePlayerCards() {
    const playerCards = loadFromLocalStorage("playerCards");
    const handContainer = document.getElementById("cardContainer");
    handContainer.innerHTML = '';
    playerCards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.textContent = card;
        handContainer.appendChild(cardDiv);
    });
}

export function showPlayerCards() {
    const popup = document.getElementById('handPopup');
    popup.style.display = 'flex';
}

export function hidePlayerCards() {
    const popup = document.getElementById('handPopup');
    popup.style.display = 'none';
}

    