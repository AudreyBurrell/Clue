import { loadFromLocalStorage } from "../utils/stateHelpers.js";
import { sleep } from "../utils/sleep.js";
import { shuffleList } from "../utils/shuffleList.js";
import { advanceTurn } from "../logic/turnSystem.js";
import { updateNotebook, refreshNotebook } from "./updateNotebook.js";
import { updateComputer1Information, updateComputer2Information } from '../ai/updateComputerInformation.js';

//first need to decide if it's the player that is evaluating or the player that is accusing

export async function sendSuggestion() {
    //getting all the data loaded in and variables ready
    const accusationData = loadFromLocalStorage("accusationData");
    let suggestor = accusationData[0];
    let suspect = accusationData[1].toUpperCase();
    let weapon = accusationData[2].toUpperCase();
    let room = accusationData[3].toUpperCase();
    let askedComp = accusationData[4];
    let computer1Cards = loadFromLocalStorage("computer1Cards"); //don't forget to add logic for the other computer (other computer can still mark something off)
    let computer2Cards = loadFromLocalStorage("computer2Cards");
    let computer1Information = loadFromLocalStorage("computer1Information");
    let computer2Information = loadFromLocalStorage("computer2Information");
    let cardsToCheck = [];
    if (askedComp.toUpperCase() == "COMPUTER1") {
        cardsToCheck = loadFromLocalStorage("computer1Cards");
    }
    if (askedComp.toUpperCase() == "COMPUTER2") {
        cardsToCheck = loadFromLocalStorage("computer2Cards");
    }
    let shuffledSuggestionList = shuffleList([suspect, weapon, room]);
    let revealedCard = "";
    let canDisprove = false;
    //determing if can prove player wrong
    for (const card of cardsToCheck) {
        if (shuffledSuggestionList.map(s => s.toUpperCase()).includes(card.toUpperCase())) {
            canDisprove = true;
            revealedCard = card;
            break;
        }
    }

    //the actual UI stuff
    document.getElementById('playerMakingSuggestionName').textContent = suggestor;
    await sleep(1000);
    document.getElementById('suggestionText').textContent = `I suggest that it was ${suspect} with the ${weapon} in the ${room}. Can ${askedComp} prove me wrong?`
    await sleep(1000);
    document.getElementById('playerProvingWrongName').textContent = askedComp;
    await sleep(2000);
    if (canDisprove) {
        document.getElementById('responseText').textContent = `It is not ${revealedCard.toUpperCase()}. Your notebook will update automatically.`
        //updating the notebook automatically
        updateNotebook(revealedCard);
        refreshNotebook();
        //updating computer1/computer2 information
        if (askedComp == "COMPUTER 1") {
            updateComputer2Information(suspect, weapon, room);
        } else {
            updateComputer1Information(suspect, weapon, room);
        }
    } else {
        document.getElementById('responseText').textContent = "I cannot prove you wrong."
    }
    await sleep(12000);
    //moving on
    let popup = document.getElementById('playerAsksComputerDisplay');
    popup.style.display = "none";
    advanceTurn();
}
