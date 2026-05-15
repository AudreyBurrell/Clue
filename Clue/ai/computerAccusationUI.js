import { saveToLocalStorage, loadFromLocalStorage } from "../utils/stateHelpers.js";
import { sleep } from "../utils/sleep.js";
import { loadComputerFinalAccusationNotebook, saveComputerFinalAccusationNotebook } from "../player/updateNotebook.js";
// import { checkAgainstAccusation } from "../ai/checkAgainstAccusation.js";
import { advanceTurn } from "../logic/turnSystem.js"; 
import { fullPeopleList, fullWeaponList, fullRoomList } from "../data/fullCardData.js";
import { chooseRandom } from "../utils/chooseRandomItem.js";
import { revealAnswer } from "../revealAnswer/revealAnswer.js";



let computerName = "";
let otherComputerName = "";
let computer1Cards = loadFromLocalStorage('computer1Cards');
let computer1Information = loadFromLocalStorage('computer1Information');
let computer2Cards = loadFromLocalStorage('computer2Cards');
let computer2Information = loadFromLocalStorage('computer2Information');

export async function initializeComputerFinalAccusation(name) {
    computerName = name;
    let computerInformation = [];
    let otherComputerCards = [];
    let computerCards = [];
    //UI stuff
    const popup = document.getElementById('computerMakesAccusationDisplay');
    popup.style.display = 'flex';
    loadComputerFinalAccusationNotebook(); //getting the notebook functionality set up
    saveComputerFinalAccusationNotebook(); 
    //need to fill in the user's cards
    const playerCards = loadFromLocalStorage('playerCards');
    const handContainer = document.getElementById('playerCardAccusationArea');
    handContainer.innerHTML = '';
    playerCards.forEach(card => {
        const cardDiv = document.createElement('div');
        cardDiv.textContent = card;
        handContainer.appendChild(cardDiv);
    })
    document.getElementById('playerProveFinalComputerAreaName').textContent = localStorage.getItem('playerName').toUpperCase();
    if (computerName == "COMPUTER 1") {
        otherComputerName = "COMPUTER 2";
    } else {
        otherComputerName = "COMPUTER 1";
    }
    document.getElementById('computerProveFinalComputerAreaName').textContent = otherComputerName;
    document.getElementById('computerAccusationTextName').textContent = name.toUpperCase();
    await sleep(2000);
    //determining accusation data
    let peopleOptions = [...fullPeopleList];
    let weaponOptions = [...fullWeaponList];
    let roomOptions = [...fullRoomList];
    if (document.getElementById('computerAccusationTextName').textContent == "COMPUTER 1") {
        computerInformation = loadFromLocalStorage('computer1Information');
        otherComputerCards = loadFromLocalStorage('computer2Cards');
        computerCards = loadFromLocalStorage('computer1Cards');
    } else if (document.getElementById('computerAccusationTextName').textContent == "COMPUTER 2") {
        computerInformation = loadFromLocalStorage('computer2Information');
        otherComputerCards = loadFromLocalStorage('computer1Cards');
        computerCards = loadFromLocalStorage('computer2Cards');
    }
    for (let i = peopleOptions.length - 1; i >= 0; i--) {
        const item = peopleOptions[i]; 
        if(computerInformation.map(x => x.toUpperCase()).includes(item.toUpperCase())) {
            peopleOptions.splice(i, 1);
        }
    }
    for (let i = weaponOptions.length - 1; i >= 0; i--) {
        const item = weaponOptions[i];
        if(computerInformation.map(x => x.toUpperCase()).includes(item.toUpperCase())) {
            weaponOptions.splice(i, 1);
        }
    }
    for (let i = roomOptions.length - 1; i >= 0; i--) {
        const item = roomOptions[i];
        if(computerInformation.map(x => x.toUpperCase()).includes(item.toUpperCase())) {
            roomOptions.splice(i, 1);
        }
    }
    if (peopleOptions.length == 0) {
        peopleOptions = [...fullPeopleList];
    }
    if (weaponOptions.length == 0) {
        weaponOptions = [...fullWeaponList];
    }
    if (roomOptions.length == 0) {
        roomOptions = [...fullRoomList];
    }
    let suspect = chooseRandom(peopleOptions).toUpperCase();
    let weapon = chooseRandom(weaponOptions).toUpperCase();
    let room = chooseRandom(roomOptions).toUpperCase();
    document.getElementById('computerAccusationTextData').textContent = `I accuse ${suspect}, with the ${weapon}, in the ${room}. Can anyone prove me wrong?`;
    //determining if player can prove wrong
    let accusationData = [suspect, weapon, room];
    saveToLocalStorage('accusationData', accusationData);
    let playerProveWrong = false; 
    let normalizedPlayerCards = playerCards.map(card => card.toUpperCase());
    for (let i = 0; i < accusationData.length; i++) {
        if (normalizedPlayerCards.includes(accusationData[i])) {
            playerProveWrong = true;
            break;
        }
    }
    await sleep(2000);
    if (playerProveWrong == true) {
        document.getElementById('playerProveFinalComputerText').textContent = "I can prove you wrong";
    } else {
        document.getElementById('playerProveFinalComputerText').textContent = "I cannot prove you wrong";

    }
    //other computer trying to prove wrong
    let computerProveWrong = false;
    let normalizedOtherComputerCards = otherComputerCards.map(card => card.toUpperCase());
    for (let i = 0; i < accusationData.length; i++) {
        if (normalizedOtherComputerCards.includes(accusationData[i])) {
            computerProveWrong = true;
            break;
        }
    }
    await sleep(2000);
    if (computerProveWrong == true) {
        document.getElementById('computerProveFinalComputerText').textContent = "I can prove you wrong";
    } else {
        document.getElementById('computerProveFinalComputerText').textContent = "I cannot prove you wrong";
    }
    //if both playerProveWrong and computerProve wrong are false AND none of the accusing data cards are in the accusing computer's hand, 
    //change the text to "opening envelope..." and then do that functionality. Else advance the turn. 
    let answerInHand = false;
    let normalizedComputerCards = computerCards.map(card => card.toUpperCase());
    for (let i = 0; i < accusationData.length; i++) {
        if (normalizedComputerCards.includes(accusationData[i])) {
            answerInHand = true;
            break;
        }
    }
    await sleep(3000);
    if (!answerInHand && !computerProveWrong && !playerProveWrong) { 
        document.getElementById('computerAccusationTextData').textContent = 'Opening envelope...';
        await sleep(4000);
        let name = document.getElementById('computerAccusationTextName').textContent;
        document.getElementById('computerMakesAccusationDisplay').style.display = "none";
        revealAnswer(name);
    } else {
        await sleep(4000);
        saveToLocalStorage('accusationData', []); //clearing out the accusation data local storage
        document.getElementById('computerMakesAccusationDisplay').style.display = "none";
        advanceTurn();
    }



} 