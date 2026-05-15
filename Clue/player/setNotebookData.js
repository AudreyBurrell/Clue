//for filling in the notebook based off the user's starting hand
//(should be able to fill in the notebook the user can edit and the notebook that comes up when they are accusing)

import { loadFromLocalStorage, saveToLocalStorage } from '../utils/stateHelpers.js';
import { refreshNotebook } from './updateNotebook.js';

//filling in the user's editable notebook from their cards
export function initializeNotebookFromCards() {
    const playerCards = loadFromLocalStorage("playerCards");
    const notebookState = loadFromLocalStorage("notebookState") || {};

    const labels = document.querySelectorAll('#detectiveNotebook label'); //getting all the labels in the detective notebook

    labels.forEach(label => {
        const cardName = label.textContent.trim();
        const checkboxId = label.getAttribute("for");
        const checkbox = document.getElementById(checkboxId);
        if (!checkbox) {
            return;
        }
        if(playerCards.includes(cardName)) {
            checkbox.checked = true;
            label.classList.add("strikethrough");
            notebookState[checkboxId] = true;
        } else {
            //load everything else from the state
            const isChecked = notebookState[checkbox.id] || false;
            checkbox.checked = isChecked;
            if (isChecked) {
                label.classList.add("strikethrough");
            } else {
                label.classList.remove("strikethrough");
            }
            //free editing
            checkbox.addEventListener("change", () => {
                notebookState[checkbox.id] = checkbox.checked;
                saveToLocalStorage("notebookState", notebookState);
                if (checkbox.checked) {
                    label.classList.add("strikethrough");
                } else {
                    label.classList.remove("strikethrough");
                }
            })
        }
    });
    saveToLocalStorage("notebookState", notebookState);
}

//showing and hiding the editable notebook
export function openNotebook() {
    const popup = document.getElementById("detectiveNotebook");
    popup.style.display = "flex";
    refreshNotebook();
}
export function closeNotebook() {
    const popup = document.getElementById("detectiveNotebook");
    popup.style.display = "none";
} 


