
import { loadFromLocalStorage, saveToLocalStorage } from "../utils/stateHelpers.js";

export function updateNotebook(cardName) {
    let notebookState = loadFromLocalStorage('notebookState') || {};
    const labels = document.querySelectorAll('#detectiveNotebook label'); 
    for (const label of labels) {
        let text = label.textContent.trim();
        if (text.toUpperCase() == cardName.toUpperCase()) {
            let id = label.getAttribute("for");
            notebookState[id] = true;
            break;
        }
    }
    saveToLocalStorage("notebookState", notebookState);
}

export function refreshNotebook() {
    const notebook = loadFromLocalStorage("notebookState") || {};
    const labels = document.querySelectorAll('#detectiveNotebook label'); 
    for (const label of labels) {
        const id = label.getAttribute("for");
        const checkbox = document.getElementById(id);
        const isChecked = notebook[id] || false;
        checkbox.checked = isChecked;
        if (isChecked) {
            label.classList.add("strikethrough");
        } else {
            label.classList.remove("strikethrough");
        }
    }
}

//the notebook for when the computer asks the player to prove them wrong
export function loadPlayerComputerPopupNotebook() {
    const notebookState = loadFromLocalStorage("notebookState") || {};
    const labels = document.querySelectorAll('#playerProvingComputerWrongNotebook label');
    for (const label of labels) {
        const id = label.getAttribute("for");
        const checkbox = document.getElementById(id);
        const baseId = id.replace("computerPlayerPopup-", "") //extracting the real id (in the HTML, it is computerPlayerPopup-person1 for example)
        const isChecked = notebookState[baseId] || false;
        checkbox.checked = isChecked;
        label.classList.toggle("strikethrough", isChecked); 
    }
} 

export function savePlayerComputerPopupNotebook() {
    const checkboxes = document.querySelectorAll(
        "#playerProvingComputerWrongNotebook input[type='checkbox']"
    );

    checkboxes.forEach(cb => {
        cb.addEventListener("change", () => {
            const notebookState = loadFromLocalStorage("notebookState") || {};
            const popupId = cb.id;
            const baseId = popupId.replace("computerPlayerPopup-", "");
            // ✅ Get the label next to THIS checkbox
            const label = cb.previousElementSibling;
            notebookState[baseId] = cb.checked;
            if (cb.checked) {
                label.classList.add("strikethrough");
            } else {
                label.classList.remove("strikethrough");
            }
            saveToLocalStorage("notebookState", notebookState);
        });
    });
} 

//the player's notebook that shows up for computer asking computer
export function loadComputerComputerPopupNotebook() {
    const notebookState = loadFromLocalStorage('notebookState') || {};
    const labels = document.querySelectorAll(
        '#computerProvingComputerWrongNotebook label'
    );
    for (const label of labels) {
        const id = label.getAttribute("for");
        if (!id) continue;
        const checkbox = document.getElementById(id);
        if (!checkbox) continue;
        const baseId = id.replace("computerComputerPopup-", "");
        const isChecked = notebookState[baseId] || false;
        checkbox.checked = isChecked;
        label.classList.toggle("strikethrough", isChecked);
    }
}


export function saveComputerComputerPopupNotebook() {
    const checkboxes = document.querySelectorAll(
        "#computerProvingComputerWrongNotebook input[type='checkbox']"
    );
    checkboxes.forEach(cb => {
        cb.addEventListener("change", () => {
            const notebookState = loadFromLocalStorage('notebookState') || {};
            const baseId = cb.id.replace("computerComputerPopup-", "");
            const label = document.querySelector(
                `label[for="${cb.id}"]`
            );
            notebookState[baseId] = cb.checked;
            if (label) {
                label.classList.toggle("strikethrough", cb.checked);
            }
            saveToLocalStorage("notebookState", notebookState);
        });
    });
}

//the player's notebook for final accuisng
export function loadPlayerFinalAccusationNotebook() {
    const notebookState = loadFromLocalStorage('notebookState') || {};
    const checkboxes = document.querySelectorAll("#playerMakesAccusationNotebook input[type='checkbox']");
    checkboxes.forEach(cb => {
        const baseId = cb.id.replace("playerAccusation-","");
        const label = document.querySelector(
            `label[for="${cb.id}"]`
        );
        const isChecked = notebookState[baseId] || false;
        cb.checked = isChecked;
        label.classList.toggle("strikethrough", cb.checked);
    })
}

//the player's notebook for computer final accusing
export function loadComputerFinalAccusationNotebook() {
    const notebookState = loadFromLocalStorage('notebookState') || {};
    const checkboxes = document.querySelectorAll("#computerMakesAccusationNotebook input[type='checkbox']");
    checkboxes.forEach(cb => {
        const baseId = cb.id.replace("computerAccusation-", "");
        const label =  document.querySelector(
            `label[for="${cb.id}"]`
        );
        const isChecked = notebookState[baseId] || false;
        cb.checked = isChecked;
        label.classList.toggle("strikethrough", cb.checked);
    })
} 

export function saveComputerFinalAccusationNotebook() {
    const checkboxes = document.querySelectorAll("#computerMakesAccusationNotebook input[type='checkbox']");
    checkboxes.forEach(cb => {
        cb.addEventListener("change", () => {
            const notebookState = loadFromLocalStorage('notebookState') || {};
            const baseId = cb.id.replace("computerAccusation-", "");
            const label =  document.querySelector(
                `label[for="${cb.id}"]`
            );
            notebookState[baseId] = cb.checked;
            if (label) {
                label.classList.toggle("strikethrough", cb.checked);
            }
            saveToLocalStorage("notebookState", notebookState);
        });
    });
}





