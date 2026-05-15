import { loadFromLocalStorage } from "../utils/stateHelpers.js";
import { fullPeopleList, fullWeaponList, fullRoomList } from "../data/fullCardData.js";


export function checkShouldAccuse(name) {
    console.log(name);
    let computerInformation = [];
    let normalizedComputerInformation;
    let suspectList = [...fullPeopleList].map(x => x.toUpperCase());
    let weaponList = [...fullWeaponList].map(x => x.toUpperCase());
    let roomList = [...fullRoomList].map(x => x.toUpperCase());
    if (name.toUpperCase() == "COMPUTER 1") {
        normalizedComputerInformation = loadFromLocalStorage('computer1Information').map(x => x.toUpperCase());
    } else {
        normalizedComputerInformation = loadFromLocalStorage('computer2Information').map(x => x.toUpperCase());
    }
    console.log(normalizedComputerInformation);
    console.log(suspectList);
    console.log(weaponList);
    console.log(roomList);
    suspectList = suspectList.filter(item =>
        item && !normalizedComputerInformation.includes(item)
    );

    weaponList = weaponList.filter(item =>
        item && !normalizedComputerInformation.includes(item)
    );

    roomList = roomList.filter(item =>
        item && !normalizedComputerInformation.includes(item)
    );

    //should accuse
    if (suspectList.length < 2 && weaponList.length < 2 && roomList.length < 2) {
        return true;
    }
    return false;
} 


