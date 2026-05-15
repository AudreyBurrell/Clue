import { roomCenters, roomDisplayNames } from "./boardGeneration.js";
import { getTilePosition } from "./boardGeneration.js";
import { openSuggestionForm } from "../player/suggestionUI.js";
import { playerState } from "../data/locationState.js";

let playerPawnElement = null;
let playerPosition = null;
let playerTurnResolver = null;

export function setUpMovement(playerPawnRef, playerPositionRef) {
    playerPawnElement = playerPawnRef;
    playerPosition = playerPositionRef;
}
export function getRoomDoors(roomName) {
    const allDoors = document.querySelectorAll(".door");
    let doors = [];

    allDoors.forEach(tile => {
        if (tile.dataset.room === roomName) {
            const row = parseInt(tile.id.split("r")[1].split("c")[0]);
            const col = parseInt(tile.id.split("c")[1]);
            doors.push({ row, col });
        }
    });

    return doors;
}
export function getValidMoves(position, steps) {

    const moves = [];
    const visited = new Set();

    const queue = [{
        row: position.row,
        col: position.col,
        stepsLeft: steps
    }];

    const directions = [
        { dr: -1, dc:  0 }, // up
        { dr:  1, dc:  0 }, // down
        { dr:  0, dc: -1 }, // left
        { dr:  0, dc:  1 }  // right
    ];

    while (queue.length > 0) {
        const { row, col, stepsLeft } = queue.shift();

        const key = `${row},${col}`;
        if (visited.has(key)) continue;
        visited.add(key);

        // Don't include starting position
        if (!(row === position.row && col === position.col)) {
            moves.push({ row, col });
        }

        if (stepsLeft === 0) continue;

        for (const d of directions) {
            const newRow = row + d.dr;
            const newCol = col + d.dc;

            const tile = document.getElementById(`r${newRow}c${newCol}`);
            if (!tile) continue;

            // Can't walk through rooms
            if (tile.classList.contains("room") && !tile.classList.contains("door")) {
                continue;
            }

            queue.push({
                row: newRow,
                col: newCol,
                stepsLeft: stepsLeft - 1
            });
        }
    }

    return moves;
}

export function highlightMoves(moves) {
    moves.forEach(move => {
        const tile = document.getElementById(`r${move.row}c${move.col}`);
        tile.classList.add("validMove");
        tile.addEventListener("click", handleMoveClick);
    })
}

export function clearHighlights() {
    const tiles = document.querySelectorAll('.validMove');
    tiles.forEach(tile => {
        tile.classList.remove("validMove");
        tile.replaceWith(tile.cloneNode(true));
    })
}

function handleMoveClick(event) {
    const tile = event.currentTarget;
    const row = parseInt(tile.id.split("r")[1].split("c")[0]);
    const col = parseInt(tile.id.split("c")[1]);

    if (tile.classList.contains("door")) {
        const roomName = tile.dataset.room;
        enterRoom(roomName, playerPawnElement, playerPosition, playerState);
        playerState.inRoom = true;
        playerState.currentRoom = roomName;
        openSuggestionForm(roomDisplayNames[roomName]); //opening the suggestion form
        clearHighlights();
        return;
    }

    movePlayerTo(row, col);
    playerState.inRoom = false;
    playerState.currentRoom = null;
    clearHighlights()
    //advanceTurn();
    if (playerTurnResolver) {
        playerTurnResolver();
        playerTurnResolver = null;
    }
    
}

export function movePlayerTo(row, col) {
    playerPosition.row = row;
    playerPosition.col = col;
    const pos = getTilePosition(row, col);
    playerPawnElement.style.left = pos.x + "px";
    playerPawnElement.style.top = pos.y + "px";
}


export function enterRoom(roomName, pawnElement, positionObj, stateObj) {
    const centerTile = roomCenters[roomName];

    let row = parseInt(centerTile.id.split("r")[1].split("c")[0]);
    let col = parseInt(centerTile.id.split("c")[1]);
    row += 1;

    positionObj.row = row;
    positionObj.col = col;

    const pos = getTilePosition(row, col);
    pawnElement.style.left = pos.x + "px";
    pawnElement.style.top = pos.y + "px";

    // track room state
    stateObj.inRoom = true;
    stateObj.currentRoom = roomName;
}

let remainingSteps = 0;  // must be stored so BFS works after exit

function handleRoomExitClick(event) {
    const tile = event.currentTarget;

    const row = parseInt(tile.id.split("r")[1].split("c")[0]);
    const col = parseInt(tile.id.split("c")[1]);

    // Player is leaving the room
    playerState.inRoom = false;
    const roomJustExited = playerState.currentRoom;
    playerState.currentRoom = null;

    // Move player onto the door tile
    movePlayerTo(row, col);

    clearHighlights();

    // Now use BFS movement with remaining steps
    const moves = getValidMoves(playerPosition, remainingSteps);
    highlightMoves(moves);
}
export function handlePlayerMovementAfterRoll(roll) {
    return new Promise(resolve => {
        remainingSteps = roll;

        // Store resolver so clicks can end the turn
        playerTurnResolver = resolve;

        if (playerState.inRoom && playerState.currentRoom !== null) {
            const exits = getRoomDoors(playerState.currentRoom);
            let totalMoves = [];

            for (const exit of exits) {
                totalMoves.push(
                    ...getValidMoves({ row: exit.row, col: exit.col }, roll)
                );
            }

            highlightMoves(removeDuplicates(totalMoves));
            return;
        }

        highlightMoves(getValidMoves(playerPosition, roll));
    });
} 

function removeDuplicates(arr) {
    return arr.filter((item, index, self) =>
        index === self.findIndex(t =>
            t.row === item.row && t.col === item.col
        )
    );
}
