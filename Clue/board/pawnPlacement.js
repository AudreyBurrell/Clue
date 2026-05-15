import { getTilePosition } from "./boardGeneration.js";

export function placePawn(pawnElement, row, col) {
    const pos = getTilePosition(row, col);
    pawnElement.style.left = pos.x + "px";
    pawnElement.style.top = pos.y + "px";
}

export function initializePawns(playerPawn, c1Pawn, c2Pawn) {
    placePawn(playerPawn, 24, 17);
    placePawn(c1Pawn, 7, 0);
    placePawn(c2Pawn, 16, 24);
}