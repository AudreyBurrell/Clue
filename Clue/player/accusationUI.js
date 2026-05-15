import { saveToLocalStorage, loadFromLocalStorage } from "../utils/stateHelpers.js";
import { sleep } from "../utils/sleep.js";
import { loadPlayerFinalAccusationNotebook } from "./updateNotebook.js";
import { checkAgainstAccusation } from "../ai/checkAgainstAccusation.js";
import { advanceTurn } from "../logic/turnSystem.js";

export async function initializePlayerFinalAccusation() {
    //UI stuff
    const popup = document.getElementById('playerMakesAccusationDisplay');
    popup.style.display = 'flex';
    loadPlayerFinalAccusationNotebook();
    document.getElementById('submitFinalAccusationBtn').style.display = "";
    document.getElementById('cancelFinalAccusationBtn').style.display = "";
    document.getElementById('openEnvelopeDiv').style.display = "none";
    document.getElementById('proveSelfWrong').style.display = "none";
}

export function closePlayerFinalAccusation() {
    const popup = document.getElementById('playerMakesAccusationDisplay');
    popup.style.display = 'none';
}

export async function submitFinalAccusation() {
    //hiding the submit/cancel buttons
    document.getElementById('submitFinalAccusationBtn').style.display = "none";
    document.getElementById('cancelFinalAccusationBtn').style.display = "none";
    //getting the values
    let suspect = document.getElementById("finalAccusePerson").value.toUpperCase();
    let weapon = document.getElementById("finalAccuseWeapon").value.toUpperCase();
    let room = document.getElementById("finalAccuseRoom").value.toUpperCase();
    let dataList = [suspect, weapon, room];
    //then send the data to the computers
    saveToLocalStorage("accusationData", dataList);
    //then the computers try to see if they have anything to prove it wrong with (sends back either false or true ("I can't prove you wrong"/"I can prove you wrong"))
    let computer1Response = checkAgainstAccusation("computer 1");
    let computer2Response = checkAgainstAccusation("computer 2");
    //now the UI for the computer responses
    await sleep(2000);
    if (!computer1Response) {
        document.getElementById('computer1ProveFinalPlayerText').textContent = "I cannot prove you wrong.";
    } else {
        document.getElementById('computer1ProveFinalPlayerText').textContent = "I can prove you wrong.";
    }
    await sleep (2000);
    if (!computer2Response) {
        document.getElementById('computer2ProveFinalPlayerText').textContent = "I cannot prove you wrong.";
    } else {
        document.getElementById('computer2ProveFinalPlayerText').textContent = "I can prove you wrong.";
    }
    //if both computers couldn't prove wrong, show the open envelope button. Also check if the player can prove themselves wrong
    //else, just continue
    let cardInPlayerHand = false;
    let normalizedDataList = dataList.map(x => x.toUpperCase());
    let normalizedHand = loadFromLocalStorage('playerCards').map(x => x.toUpperCase());
    for (let i = 0; i < normalizedDataList.length; i++) {
        if (normalizedHand.includes(normalizedDataList[i])) {
            cardInPlayerHand = true;
            break;
        }
    }
    if (cardInPlayerHand == true) {
        await sleep (2000);
        document.getElementById('proveSelfWrong').style.display = "flex";
        await sleep (6000);
        saveToLocalStorage('accusationData', []); 
        document.getElementById('playerMakesAccusationDisplay').style.display = "none";
        advanceTurn();
    } else if (!computer1Response && !computer2Response) {
        await sleep (2000);
        document.getElementById('openEnvelopeDiv').style.display = "flex";
    } else {
        await sleep (4000);
        saveToLocalStorage('accusationData', []); //clearing out the accusation data local storage
        document.getElementById('playerMakesAccusationDisplay').style.display = "none";
        advanceTurn();
    }
}