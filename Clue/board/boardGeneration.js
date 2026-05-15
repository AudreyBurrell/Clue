export const rows = 25; 
export const cols = 25;

export const rooms = {
    study: [[0,0],[0,5],[5,0],[5,5]],
    hall: [[0,9],[0,14],[5,9],[5,14]],
    lounge: [[0,19],[0,24],[5,19],[5,24]],
    library: [[9,0],[9,5],[14,0],[14,5]],
    billiard: [[9,9],[9,14],[14,9],[14,14]],
    dining: [[9,19],[9,24],[14,19],[14,24]],
    conservatory: [[19,0],[19,5],[24,0],[24,5]],
    ballroom: [[19,9],[19,14],[24,9],[24,14]],
    kitchen: [[19,19],[19,24],[24,19],[24,24]]
};

export const doors = {
    study: [
        { row: 5, col: 2 },
        { row: 2, col: 5 }
    ],
    hall: [
        { row: 5, col: 11 },
        { row: 2, col: 9 },
        { row: 2, col: 14 }
    ],
    lounge: [
        { row: 5, col: 21 },
        { row: 2, col: 19 }
    ],
    library: [
        { row: 11, col: 5 },
        { row: 9, col: 2 },
        { row: 14, col: 2 }
    ],
    billiard: [
        { row: 11, col: 9 },
        { row: 9, col: 11 },
        { row: 14, col: 11 }
    ],
    dining: [
        { row: 11, col: 19 },
        { row: 9, col: 21 },
        { row: 14, col: 21 }
    ],
    conservatory: [
        { row: 19, col: 2 },
        { row: 21, col: 5 }
    ],
    ballroom: [
        { row: 19, col: 11 },
        { row: 21, col: 9 },
        { row: 21, col: 14 }
    ],
    kitchen: [
        { row: 19, col: 21 },
        { row: 21, col: 19 }
    ]
};

export const roomDisplayNames = {
    study: "Study",
    hall: "Hall",
    lounge: "Lounge",
    library: "Library",
    billiard: "Billiard Room",
    dining: "Dining Room",
    conservatory: "Conservatory",
    ballroom: "Ballroom",
    kitchen: "Kitchen"
};

export const roomCenters = {};

export function getRoom(row, col) {
    for (let room in rooms) {
        let [[r1,c1],[,c2],[r2,],[,]] = rooms[room];
        if (row >= r1 && row <= r2 && col >= c1 && col <= c2) {
            return room;
        }
    }
    return null;
}

export function generateBoard(boardElement) {
    

    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {

            const tile = document.createElement("div");
            tile.classList.add("tile");
            tile.id = `r${r}c${c}`;

            let roomName = getRoom(r, c);

            if (roomName) {
                tile.classList.add("room");
                tile.dataset.room = roomName;

                let [[r1,c1],[,c2],[r2,],[,]] = rooms[roomName];
                let centerRow = Math.floor((r1 + r2) / 2);
                let centerCol = Math.floor((c1 + c2) / 2);

                if (r === centerRow && c === centerCol) {
                    roomCenters[roomName] = tile;
                }

            } else {
                tile.classList.add("hall");
            }

            for (let room in doors) {
                doors[room].forEach(door => {
                    if (door.row === r && door.col === c) {
                        tile.classList.add("door");
                        tile.dataset.room = room;
                    }
                });
            }

            boardElement.appendChild(tile);
        }
    }

    // Add room labels
    for (let room in roomCenters) {
        const tile = roomCenters[room];
        const label = document.createElement("div");

        label.classList.add("roomLabel");
        label.textContent = roomDisplayNames[room];

        label.style.left = tile.offsetLeft + tile.offsetWidth / 2 + "px";
        label.style.top = tile.offsetTop + tile.offsetHeight / 2 + "px";

        boardElement.appendChild(label);
    }
}

export function getTilePosition(row, col) {  
    const tile = document.getElementById(`r${row}c${col}`);
    return {
        x: tile.offsetLeft + tile.offsetWidth / 2,
        y: tile.offsetTop + tile.offsetHeight / 2
    };
}