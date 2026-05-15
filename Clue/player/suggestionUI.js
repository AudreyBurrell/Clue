import { loadFromLocalStorage, saveToLocalStorage } from "../utils/stateHelpers.js";
import { sendSuggestion } from "./evaluateSuggestion.js";

function initializePreviewNotebook() {

    let notebookState = loadFromLocalStorage("notebookState") || {};

    // if notebookState is empty, build from cards
    if (Object.keys(notebookState).length === 0) {
        initializeFromCards();
        notebookState = loadFromLocalStorage("notebookState") || {};
    }

    // fill preview notebook
    const labels = document.querySelectorAll('#notebookPreview label');

    labels.forEach(label => {

        const previewId = label.getAttribute("for"); 
        const checkbox = document.getElementById(previewId);
        if (!checkbox) return;

        // Convert "preview-person1" → "person1"
        const realId = previewId.replace("preview-", "");

        const isChecked = notebookState[realId] || false;
        checkbox.checked = isChecked;

        if (isChecked) label.classList.add("strikethrough");
        else label.classList.remove("strikethrough");
    });
}

function initializeFromCards() {
    const playerCards = loadFromLocalStorage("playerCards") || [];
    let notebookState = {};

    const labels = document.querySelectorAll('#detectiveNotebook label');

    labels.forEach(label => {
        const cardName = label.textContent.trim();
        const checkboxId = label.getAttribute("for");
        const checkbox = document.getElementById(checkboxId);
        if (!checkbox) return;

        if (playerCards.includes(cardName)) {
            checkbox.checked = true;
            label.classList.add("strikethrough");
            notebookState[checkboxId] = true;
        }
    });

    // MUST save new notebookState
    saveToLocalStorage("notebookState", notebookState);
}

export function openSuggestionForm(roomName) {
    const popup = document.getElementById('accusingForm');
    popup.style.display = "flex";

    // Render preview notebook now
    initializePreviewNotebook();

    document.getElementById('accuseRoomDisplay').textContent = roomName;
    document.getElementById('accusePerson').selectedIndex = 0;
    document.getElementById('accuseWeapon').selectedIndex = 0;
    document.getElementById('askComputer').selectedIndex = 0;
}

export function closeSuggestionForm() {
    const popup = document.getElementById('accusingForm');
    //advanceTurn();
    popup.style.display = "none";
}

export function startAccusation() {
    const popup = document.getElementById('accusingForm');
    let suspect = document.getElementById("accusePerson").value.toUpperCase();
    let weapon = document.getElementById('accuseWeapon').value.toUpperCase();
    let room = document.getElementById('accuseRoomDisplay').textContent.toUpperCase();
    let computer = document.getElementById('askComputer').value.toUpperCase();
    saveToLocalStorage("accusationData", ["PLAYER", suspect, weapon, room, computer]); //first index is who is suggesting

    //moving to hte next popup
    popup.style.display = "none";
    document.getElementById('playerAsksComputerDisplay').style.display = "flex";
    sendSuggestion();
}