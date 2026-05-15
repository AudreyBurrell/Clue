import { sleep } from "../utils/sleep.js";
import { loadFromLocalStorage } from "../utils/stateHelpers.js";
import { fullPeopleList, fullWeaponList } from "../data/fullCardData.js"; //to organize the computer's cards and for helping choosing something
import { chooseRandom } from "../utils/chooseRandomItem.js";
import { roomDisplayNames } from "../board/boardGeneration.js";
import { advanceTurn } from "../logic/turnSystem.js";
import { loadComputerComputerPopupNotebook, saveComputerComputerPopupNotebook } from "../player/updateNotebook.js"; //replace later with actual imports for the player's notebook
import { shuffleList } from "../utils/shuffleList.js";
import { updateComputerBasedOffCard, updateComputer1Information, updateComputer2Information } from "./updateComputerInformation.js";
import { clearHighlights } from "../board/movement.js";
import { checkShouldAccuse } from "./checkShouldAccuse.js";
import { initializeComputerFinalAccusation } from "./computerAccusationUI.js";

export async function initializeComputerAsksComputer(roomName, computerName) {
    let suspect = "";
    let weapon = "";
    let room = roomDisplayNames[roomName].toUpperCase();
    let otherComputer = "";
    let computerInformationLower = [];
    if (computerName.toUpperCase() == "COMPUTER 1") {
        otherComputer = "COMPUTER 2";
        computerInformationLower = loadFromLocalStorage('computer1Information') || [];
    } else {
        otherComputer = "COMPUTER 1";
        computerInformationLower = loadFromLocalStorage('computer2Information') || [];
    }
    const computerInformation = computerInformationLower
        .filter(x => typeof x === "string")
        .map(x => x.toUpperCase());

    let peopleOptions = [...fullPeopleList];
    let weaponOptions = [...fullWeaponList];
    for (let i = peopleOptions.length - 1; i >= 0; i--) {
        const item = peopleOptions[i];
        if (computerInformation.includes(item.toUpperCase())) {
            peopleOptions.splice(i, 1);
        }
    }
    for (let i = weaponOptions.length - 1; i >= 0; i--) {
        const item = weaponOptions[i];
        if (computerInformation.includes(item.toUpperCase())) {
            weaponOptions.splice(i, 1);
        }
    }
    //if people options list or weapon options list is empty, refill it and the computer can just choose something random
    if (peopleOptions.length == 0) {
        peopleOptions = [...fullPeopleList];
    }
    if (weaponOptions.length == 0) {
        weaponOptions = [...fullWeaponList];
    }
    //now randomly choosing a suspect and a weapon
    suspect = chooseRandom(peopleOptions).toUpperCase();
    weapon = chooseRandom(weaponOptions).toUpperCase();

    //show all the UI stuff
    const popup = document.getElementById('computerAsksComputerDisplay');
    popup.style.display = 'flex';
    document.getElementById('computerAskingComputerSuggestionName').textContent = computerName.toUpperCase();
    loadComputerComputerPopupNotebook(); //loading in the notebook
    saveComputerComputerPopupNotebook();
    await sleep(2000);
    document.getElementById('computerAskingComputerSuggestionText').textContent = `I suggest that it was ${suspect} with the ${weapon} in the ${room}. Can ${otherComputer} prove me wrong?`
    await sleep(2000);
    document.getElementById('computerProvingComputerWrongName').textContent = otherComputer;
    await sleep(4000);
    //if the computer can prove the other computer wrong
    let proveWrongBool = determineComputerProvesWrong(suspect, weapon, room, otherComputer);
    if (!proveWrongBool) {
        document.getElementById('computerProvingComputerWrongText').textContent = "I cannot prove you wrong.";
    } else {
        document.getElementById('computerProvingComputerWrongText').textContent = "Yes, I can prove you wrong.";
    }
    await sleep(4000);
    popup.style.display = "none";
    //end turn logic
    clearHighlights();
    if (checkShouldAccuse(computerName)) {
        initializeComputerFinalAccusation(computerName);
    } else {
        advanceTurn();
    }
} 

function determineComputerProvesWrong(suspect, weapon, room, otherComputer) {
    //determine if the computer can prove wrong and updates the information
    let foundCards = [];
    let computerCards = [];
    const suspectUpper = suspect.toUpperCase();
    const weaponUpper = weapon.toUpperCase();
    const roomUpper = room.toUpperCase();
    let card;
    if (otherComputer.toUpperCase() == "COMPUTER 1") {
        computerCards = loadFromLocalStorage('computer1Cards');
        for (let card of computerCards) {
            const cardUpper = card.toUpperCase();
            if (cardUpper === suspectUpper || cardUpper === weaponUpper || cardUpper === roomUpper) {
                foundCards.push(card);
            }
        }
        if (computerCards.length === 0) {
            return false;
        }
        foundCards = shuffleList(foundCards);
        card = foundCards[0];
        updateComputerBasedOffCard(card, "computer 2"); //because computer 2 was the one that made the suggestion
        updateComputer1Information(suspect, weapon, room); //if they don't have one of the things computer 2 suggested, can assume to mark it down
        return true;

    } else {
        computerCards = loadFromLocalStorage('computer2Cards');
        for (let card of computerCards) {
            const cardUpper = card.toUpperCase();
            if (cardUpper === suspectUpper || cardUpper === weaponUpper || cardUpper === roomUpper) {
                foundCards.push(card);
            }
        }
        if (computerCards.length === 0) {
            return false;
        }
        foundCards = shuffleList(foundCards);
        card = foundCards[0];
        updateComputerBasedOffCard(card, "computer 1");
        updateComputer2Information(suspect, weapon, room);
        return true;
    }
}




                