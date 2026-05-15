
//blocks anything if hand popup or notebook popup is open
function isVisible(elementId) {
    const el = document.getElementById(elementId);
    if (!el) return false;
    return window.getComputedStyle(el).display !== "none";
}

export function isHandOrNotebookOpen() {
    return isVisible("handPopup") || isVisible("detectiveNotebook");
}

//to ensure a computer's popup can't come over the user's hand/detective popup
export function isAnyBlockingPopupOpen() {
    return (
        isVisible("handPopup") ||
        isVisible("detectiveNotebook") ||
        isVisible("computerAsksPlayerDisplay") ||
        isVisible("playerAsksComputerDisplay") ||
        isVisible("accusingForm") ||
        isVisible("answerEnvelope") ||
        isVisible('computerAsksComputerDisplay') ||
        isVisible('playerMakesAccusationDisplay')
    );
}

