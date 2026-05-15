import { sleep } from "../utils/sleep.js";
import { loadFromLocalStorage, saveToLocalStorage } from "../utils/stateHelpers.js";
import { fullPeopleList, fullWeaponList } from "../data/fullCardData.js"; //to organize the computer's cards and for helping choosing something
import { chooseRandom } from "../utils/chooseRandomItem.js";
import { roomDisplayNames } from "../board/boardGeneration.js";
import { advanceTurn } from "../logic/turnSystem.js";
import { loadPlayerComputerPopupNotebook, savePlayerComputerPopupNotebook } from "../player/updateNotebook.js";
import { clearHighlights } from "../board/movement.js";
import { checkShouldAccuse } from "./checkShouldAccuse.js";
import { initializeComputerFinalAccusation } from "./computerAccusationUI.js";

export async function initializeComputerAsksPlayer(roomName, computerName) {
    //determine suspect and weapon, adding the roomName to the list
    let suspect = "";
    let weapon = "";
    let room = roomDisplayNames[roomName].toUpperCase();
    // let playerName = loadFromLocalStorage('playerName');
    // playerName = playerName.toUpperCase();
    let computerInformation = [];
    if (computerName == "COMPUTER 1") {
        computerInformation = loadFromLocalStorage('computer1Information') || []; //using the information rather than the cards!
    } else {
        computerInformation = loadFromLocalStorage('computer2Information') || [];
    }
    let peopleOptions = [...fullPeopleList];
    let weaponOptions = [...fullWeaponList];
    for (let i = peopleOptions.length - 1; i >= 0; i--) {
        const item = peopleOptions[i];
        if(computerInformation.includes(item)) {
            //removing it from the list which they randomly choose something from
            if(computerInformation.map(x => x.toUpperCase()).includes(item.toUpperCase())) {
                peopleOptions.splice(i, 1);
            }
        }   
    }
    for (let i = weaponOptions.length - 1; i >= 0; i--) {
        const item = weaponOptions[i];
        if (computerInformation.map(x => x.toUpperCase()).includes(item.toUpperCase())) {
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
    let playerName = localStorage.getItem('playerName');
    
    //show all the UI stuff
    const popup = document.getElementById('computerAsksPlayerDisplay');
    popup.style.display = 'flex';
    document.getElementById('computerMakingSuggestionText').textContent = computerName;
    loadPlayerComputerPopupNotebook();  //getting the player's notebook loaded in
    savePlayerComputerPopupNotebook();
    await sleep(1000);
    document.getElementById('computerSuggestionText').textContent = `I suggest that it was ${suspect} with the ${weapon} in the ${room}. Can ${playerName} prove me wrong?`
    await sleep(1000);
    document.getElementById('playerProvingComputerWrongName').textContent = playerName;
    await sleep(1000);
    //filling in the button cards
    document.getElementById('playerSelectCard').textContent = "Select a Card";
    fillPlayerCardButtons(suspect, weapon, room, computerName);

    
} 

function fillPlayerCardButtons(suspect, weapon, room, computerName) {
    const container = document.getElementById("playerCardBtnArea");
    container.innerHTML = "";
    const playerCards = loadFromLocalStorage("playerCards") || [];
    const matches = [];
    const suspectUpper = suspect.toUpperCase();
    const weaponUpper = weapon.toUpperCase();
    const roomUpper = room.toUpperCase();
    for (let card of playerCards) {
        const cardUpper = card.toUpperCase();
        if (cardUpper === suspectUpper || cardUpper === weaponUpper || cardUpper === roomUpper) {
            matches.push(card);
        }
    }
    if (matches.length === 0) {
        const btn = document.createElement("button");
        btn.textContent = "Unable to prove wrong";

        btn.addEventListener("click", async () => {
            document.getElementById('playerProvingWrongResponseText').textContent = `You cannot prove wrong`;
            //continue after short delay
            await sleep(3000);
            document.getElementById("computerAsksPlayerDisplay").style.display = "none";
            document.getElementById('computer1StatusText').textContent = "";
            document.getElementById('computer2StatusText').textContent = "";
            //end of turn logic
            clearHighlights();
            if (checkShouldAccuse(computerName)) {
                initializeComputerFinalAccusation(computerName);
            } else {
                advanceTurn();
            }
            
        });

        container.appendChild(btn);
        return;
    }
    for (let card of matches) {
        const btn = document.createElement("button");
        btn.textContent = card;
        btn.addEventListener("click", async () => {
            document.getElementById('playerProvingWrongResponseText').textContent = `You revealed ${card}`;
            if (computerName.toUpperCase() === "COMPUTER 1") {
                //updating computer information
                let data = loadFromLocalStorage('computer1Information') || [];
                data.push(card);
                saveToLocalStorage('computer1Information', data);
            }
            if (computerName.toUpperCase() === "COMPUTER 2") {
                let data = loadFromLocalStorage('computer2Information') || [];
                data.push(card);
                saveToLocalStorage('computer2Information', data);
            }
            
            await sleep(3000);
            document.getElementById('computerAsksPlayerDisplay').style.display = "none";
            document.getElementById('computer1StatusText').textContent = "";
            document.getElementById('computer2StatusText').textContent = "";
            //end of turn logic
            clearHighlights();
            if (checkShouldAccuse(computerName)) {
                initializeComputerFinalAccusation(computerName);
            } else {
                advanceTurn();
            }
        });
        container.appendChild(btn);
    }
}
