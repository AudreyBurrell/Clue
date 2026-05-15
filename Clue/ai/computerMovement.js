import { getValidMoves, enterRoom, clearHighlights, getRoomDoors, highlightMoves } from "../board/movement.js";
import { getTilePosition } from "../board/boardGeneration.js";
import { sleep } from "../utils/sleep.js";
import { initializeComputerAsksPlayer } from "./computerAsksPlayerUI.js";
import { computer1State, computer2State } from "../data/locationState.js";
import { isAnyBlockingPopupOpen } from "../data/uiState.js";
import { queuePopup } from "../logic/popupQueue.js";
import { initializeComputerAsksComputer } from "./computerAsksComputerUI.js"; 
import { checkShouldAccuse } from "./checkShouldAccuse.js";
import { initializeComputerFinalAccusation } from "./computerAccusationUI.js";


let c1PawnElement = null;
let c2PawnElement = null;
let computer1Position = null;
let computer2Position = null; 

export function initializeComputerMovement(c1Pawn, c2Pawn, c1PosRef, c2PosRef) { 
    c1PawnElement = c1Pawn;
    c2PawnElement = c2Pawn;
    computer1Position = c1PosRef;
    computer2Position = c2PosRef;
}

function chooseMove(moves) {
    const weighted = [];
    moves.forEach(move => {
        const tile = document.getElementById(`r${move.row}c${move.col}`);
        if (tile.classList.contains("door")) {
            weighted.push(move, move, move, move, move, move, move, move); //tripling the weight (more likely to be chosen)
        } else {
            weighted.push(move);
        }
    });
    return weighted[Math.floor(Math.random() * weighted.length)]; //choosing a random position from the list
}

function movePawnDirectly(pawnEl, posRef, row, col) { //similar style as the player pawn moving
    posRef.row = row;
    posRef.col = col;

    const { x, y } = getTilePosition(row, col);
    pawnEl.style.left = x + "px";
    pawnEl.style.top = y + "px";
}


async function moveComputer(pawnEl, posRef, statusElementId, computerState, computerName) {
    const statusText = document.getElementById(statusElementId);

    //rolling first
    statusText.textContent = "Rolling...";
    await sleep(1000);

    const roll = Math.floor(Math.random() * 6) + 1;
    statusText.textContent = `Rolled: ${roll}`;
    await sleep(1000);
    //computer is in a room -> exit logic
    if (computerState.inRoom) {

        statusText.textContent = "Leaving room...";
        await sleep(1000);

        const exits = getRoomDoors(computerState.currentRoom);
        let allMoves = [];

        // Simulate stepping out each door for free (same as player)
        for (const exit of exits) {
            const movesFromThisExit = getValidMoves(
                { row: exit.row, col: exit.col },
                roll
            );
            allMoves.push(...movesFromThisExit);
        }

        if (allMoves.length === 0) {
            statusText.textContent = "Stuck!";
            await sleep(1000);
            //advanceTurn();
            return;
        }
        highlightMoves(allMoves);
        await sleep(1000);
        clearHighlights();
        const chosenDoor = exits[Math.floor(Math.random() * exits.length)];
        movePawnDirectly(pawnEl, posRef, chosenDoor.row, chosenDoor.col);
        const chosenMove = chooseMove(allMoves);
        movePawnDirectly(pawnEl, posRef, chosenMove.row, chosenMove.col);
        computerState.inRoom = false;
        computerState.currentRoom = null;
        await sleep(1000);
        const tile = document.getElementById(`r${chosenMove.row}c${chosenMove.col}`);
        if (tile.classList.contains("door")) {
            const room = tile.dataset.room;

            enterRoom(room, pawnEl, posRef, computerState);

            //randomly choosing the other computer or the player to ask
            const choice = Math.floor(Math.random() * 2);
            return handleSuggestion(room, computerName, choice===0);
            
        }

        // Otherwise end turn
        clearHighlights();
        statusText.textContent = "";
        await sleep(1000);
        //advanceTurn();
        await endComputerTurn(statusText);
        if (checkShouldAccuse(computerName)) {
            initializeComputerFinalAccusation(computerName);
            return "WAIT_FOR_PLAYER";
        }
        return;
    }

    //else normal hallway movement
    const moves = getValidMoves(posRef, roll);

    if (moves.length === 0) {
        statusText.textContent = "Can't move";
        await sleep(1000);
        statusText.textContent = "";
        //advanceTurn();
        return;
    }

    moves.forEach(move => {
        const tile = document.getElementById(`r${move.row}c${move.col}`);
        tile.classList.add("validMove");
    });

    await sleep(1000);

    const chosen = chooseMove(moves);
    movePawnDirectly(pawnEl, posRef, chosen.row, chosen.col);

    //entering a room
    const tile = document.getElementById(`r${chosen.row}c${chosen.col}`);
    if (tile.classList.contains("door")) {
        const room = tile.dataset.room;

        statusText.textContent = `Entered ${room}`;
        await sleep(1000);

        enterRoom(room, pawnEl, posRef, computerState);

        const choice = Math.floor(Math.random() * 2);
        if (choice === 0) {
             //ask player
             if (isAnyBlockingPopupOpen()) {
                queuePopup(async () => await initializeComputerAsksPlayer(room, computerName));
            } else {
                await initializeComputerAsksPlayer(room, computerName);
                return "WAIT_FOR_PLAYER"
            }
         } else {
            //ask computer
            if (isAnyBlockingPopupOpen()) {
                queuePopup(async () => await initializeComputerAsksComputer(room, computerName));
            } else {
                await initializeComputerAsksComputer(room, computerName);
                return "WAIT_FOR_PLAYER"
            }
        }        
        
        clearHighlights();
        await endComputerTurn(statusText);
        return;
    }

    //end normal turn
    clearHighlights();
    statusText.textContent = "";
    await sleep(1000);
    //advanceTurn();
}

export function moveComputer1() {
    return moveComputer(
        c1PawnElement,
        computer1Position,
        "computer1StatusText",
        computer1State,
        "COMPUTER 1"
    );
}

export function moveComputer2() {
    return moveComputer(
        c2PawnElement,
        computer2Position,
        "computer2StatusText",
        computer2State,
        "COMPUTER 2"
    );
}

async function endComputerTurn(statusText) {
    if (statusText) {
        statusText.textContent = "";
        await sleep(2000);
    }
}

async function handleSuggestion(room, computerName, askPlayer) {
    if (askPlayer) {
        if (isAnyBlockingPopupOpen()) {
            queuePopup(async () => await initializeComputerAsksPlayer(room, computerName));
        } else {
            await initializeComputerAsksPlayer(room, computerName);
        }
    } else {
        if (isAnyBlockingPopupOpen()) {
            queuePopup(async () => await initializeComputerAsksComputer(room, computerName));
        } else {
            await initializeComputerAsksComputer(room, computerName);
        }
    }

    return "WAIT_FOR_PLAYER";
}
