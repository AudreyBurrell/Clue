//this is when the player asks a computer to prove them wrong, the other computer can update their information 
//logic:
//computer goes through their cards and if they just have 1 item in [subject, weapon, room] that they don't have, they can assume that the other computer was able to prove them wrong with it, and mark it in their information

import { saveToLocalStorage, loadFromLocalStorage } from "../utils/stateHelpers.js";

export function updateComputer1Information(suspect, weapon, room) {
    let information = loadFromLocalStorage('computer1Information') || [];
    let hand = loadFromLocalStorage('computer1Cards') || [];
    const options = [suspect, weapon, room];
    let notOwned = [];
    for (const item of options) {
        if(!hand.includes(item)) {
            notOwned.push(item);
        }
    }
    if (notOwned.length == 1) {
        const deduction = notOwned[0];
        if (!information.includes(deduction)) {
            information.push(deduction);
        }
    }
    saveToLocalStorage('computer1Information', information);
    // checkShouldAccuse("COMPUTER 1");
}

export function updateComputer2Information(suspect, weapon, room) {
    let information = loadFromLocalStorage('computer2Information') || [];
    let hand = loadFromLocalStorage('computer2Cards') || [];
    const options = [suspect, weapon, room];
    let notOwned = [];
    for (const item of options) {
        if (!hand.includes(item)) {
            notOwned.push(item);
        }
    }
    if (notOwned.length == 1) {
        const deduction = notOwned[0];
        if (!information.includes(deduction)) {
            information.push(deduction);
        }
    }
    saveToLocalStorage('computer2Information', information);
    // checkShouldAccuse("COMPUTER 2");
}

export function updateComputerBasedOffCard(card, computerName) {
    //computer name is the name of the computer that is updating
    let data = [];
    if (computerName.toUpperCase() == "COMPUTER 1") {
        data = loadFromLocalStorage('computer1Information');
        if(!data.includes(card)) {
            data.push(card);
        }
        saveToLocalStorage('computer1Information', data);
        // checkShouldAccuse("COMPUTER 1");
    } else {
        data = loadFromLocalStorage('computer2Information');
        if (!data.includes(card)) {
            data.push(card);
        }
        saveToLocalStorage('computer2Information', data);
        // checkShouldAccuse("COMPUTER 2");
    }
}