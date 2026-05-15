import { shuffleList } from "../utils/shuffleList.js";
import { saveToLocalStorage } from "../utils/stateHelpers.js";
import { fullPeopleList, fullWeaponList, fullRoomList } from "../data/fullCardData.js";

let combinedCardsList = [];

export function dealCards() {
    let peopleList = [...fullPeopleList]; //as copy does not exist in JS, need to do it this way
    let weaponList = [...fullWeaponList];
    let roomList = [...fullRoomList];

    shuffleList(peopleList);
    shuffleList(weaponList);
    shuffleList(roomList);

    //creating the answer
    let answerPerson = peopleList[0];
    let answerWeapon = weaponList[0];
    let answerRoom = roomList[0];
    saveToLocalStorage("answer", [answerPerson, answerWeapon, answerRoom]);

    //removing answer cards from pool
    peopleList.shift();
    weaponList.shift();
    roomList.shift();

    //combining the remaining cards and then shuffling it
    combinedCardsList = [];
    combineList(peopleList);
    combineList(weaponList);
    combineList(roomList);
    shuffleList(combinedCardsList);

    //dealing the cards to player, computer 1, and computer 2
    let playerHand = [];
    let computer1Hand = [];
    let computer2Hand = [];
    for(let i = 0; i < combinedCardsList.length; i++) {
        if(i % 3 === 0) {
            playerHand.push(combinedCardsList[i]);
        } else if (i % 3 == 1) {
            computer1Hand.push(combinedCardsList[i]);
        } else {
            computer2Hand.push(combinedCardsList[i]);
        }
    }

    //saving the data
    saveToLocalStorage("playerCards", playerHand);
    saveToLocalStorage("computer1Cards", computer1Hand);
    saveToLocalStorage("computer2Cards", computer2Hand);

    //initializing the "knowledge" list for computers (basically their notebook)
    saveToLocalStorage("computer1Information", computer1Hand);
    saveToLocalStorage("computer2Information", computer2Hand);

    return {
        playerHand,
        computer1Hand,
        computer2Hand, 
        answer: [answerPerson, answerWeapon, answerRoom]
    }

}

function combineList(array) {
    for (let i = 0; i < array.length; i++) {
        combinedCardsList.push(array[i]);
    }
}