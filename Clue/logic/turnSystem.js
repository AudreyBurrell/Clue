import { enableDice, disableDice } from "../dice/dice.js";
import { clearText } from "../utils/clearPopupText.js"; //should clear out all the popup text/other values that could have shown up from any popup
import { isHandOrNotebookOpen } from "../data/uiState.js";
import { clearHighlights } from "../board/movement.js";

let turnOrder = ["PLAYER", "COMPUTER 1", "COMPUTER 2"];
let currentTurnIndex = 0;
let advancingTurn = false;

export function initializeTurnSystem(playerName) {
    turnOrder[0] = playerName.toUpperCase();
    currentTurnIndex = 0;
    updateDiceAvailability()
    return turnOrder[currentTurnIndex];
}

export function getCurrentTurn() {
    return turnOrder[currentTurnIndex];
}

export function advanceTurn() {
    if (advancingTurn) return;
    if (isHandOrNotebookOpen()) {
        markTurnPending();
        return;
    }
    //else it's safe to continue
    advancingTurn = true;
    clearHighlights();
    commitAdvanceTurn();
}

function commitAdvanceTurn() {
    currentTurnIndex = (currentTurnIndex + 1) % turnOrder.length;
    const nextTurn = turnOrder[currentTurnIndex];
    updateDiceAvailability();
    document.dispatchEvent(
        new CustomEvent("turnAdvanced", { detail: { turn: nextTurn } })
    );
    clearText();
    queueMicrotask(() => {
        advancingTurn = false;
    });
}

function updateDiceAvailability() {
    const current = getCurrentTurn();
    if(current === turnOrder[0]) {
        enableDice();
    } else {
        disableDice();
    }
}

//preventing advancing turn if hand popup or notebook popup is open
let turnPending = false;

export function markTurnPending() {
    turnPending = true;
}

export function resumeTurnIfPending() {
    if (turnPending) {
        turnPending = false;
        advancingTurn = true;
        commitAdvanceTurn();
    }
}