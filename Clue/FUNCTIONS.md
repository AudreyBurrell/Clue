## Just a list of all my functions for now (to keep track of them all and what they all do, exported functions only):

# ai
checkAgainstAccusation.js
* checkAgainstAccusation(computerName) - seeing if the computer has a card that can prove the suggestor wrong

checkShouldAccuse.js
* checkShouldAccuse(name) - returns a bool to see if computer 1 or computer 2 should accuse

computerAccusationUI.js
* initializeComputerFinalAccusation(name) - handles most of the UI stuff for when the computer does accuse

computerMovement.js
* initializeComputerMovement(c1Pawn, c2Pawn, c1PosRef, c2PosRef) - intializes pawn and location for the computer 1 piece and computer 2 piece
* moveComputer1() - moves computer 1
* moveComputer2() - moves computer 2
* updateComputer1Information(suspect, weapon, room) - updates computer 1's information (like their notebook) based off a previously suggested suspect, weapon, and room that was proven wrong
* updateComputer2Information(suspect, weapon, room) - same thing as above, just for computer 2
* updateComputerBasedOffCard(card, computerName) - updates the computer's hand based off the card that was "shown" to them by player or the other computer

# board
boardGeneration.js
* variables like rows, columns, rooms, room display names, location for center of the room, and door location
* getRoom(row, col) - returns the room at that position
* generateBoard(boardElement) - generates the board
* getTilePosition(row, col) - gets the position on the board/the tile based off that position

movement.js
* setUpMovement(playerPawnRef, playerPositionRef) - initializes player pawn and location for the player's piece
* getRoomDoors(roomName) - gets the doors for a particular room
* getValidMoves(position, steps) - returns valid moves based off the current position and the dice roll
* highlightMoves(moves) - highlights the squares included in the moves on the board
* clearHighlights()
* movePlayerTo(row, col) - moves the piece to that position
* enterRoom(roomName, pawnElement, positionObj, stateObj) - logic for entering a room
* handlePlayerMovementAfterRoll(roll) - gets all the valid moves, highlights those pieces, and enables clicking on those squares after a roll

pawnPlacement.js
* placePawn(pawnElement, row, col) - places that pawn at indicated position
* initializePawns(playerPawn, c1Pawn, c2Pawn) - initializes the pawn locations at the start of the game for player, computer 1, and computer 2

# data
fullCardData.js
* fullPeopleList, fullWeaponList, fullRoomList

locationState.js
* playerState, computer1State, computer2State - stores whether or not the pawn is in a room and if so, the room name

uiState.js
* isHandOrNotebookOpen() - returns if the user has their hand or notebook open
* isAnyBlockingPopupOpen() - checks if any popup is open

# dice
dice.js
* initializeDice(btnId, displayId, valueId, containerId)
* handleRollClick() - animates the dice roll and makes it disabled so the user can't roll twice
* enableDice()
* disableDice()
* onDiceRolled(callback) - sets onDiceRolledCallback to the specified callback

# logic
cardDealing.js
* dealCards() 

popupQueue.js - all of these functions work to check if a popup is open. If there is already one open, it puts it in a queue (helps with the pause button)
* queuePopup(actionFn)
* tryShowQueuedPopup()
* requestBlockingPopup(openFn)
* releaseQueuedPopupIfAny()

turnSystem.js
* initializeTurnSystem(playerName) - intializes the turn system using the player's name rather than just 'PLAYER'
* getCurrentTurn() - returns the current turn
* advanceTurn() - advances the turn
* markTurnPending() - checks if a popup is open, if yes then the turns are paused
* resumeTurnIfPending()

# player
accusastionUI.js
* initializePlayerFinalAccusation() - initializes the UI stuff
* closePlayerFinalAccusation()
* submitFinalAccusation() - handles UI after the submit button is clicked

evaluateSuggestion.js
*  sendSuggestion() - UI stuff for the user sending the suggestion

setNotebookData.js
* initializeNotebookFromCards()
* openNotebook()
* closeNotebook()

suggestionUI.js
* openSuggestionForm(roomName) - opens the form and forces the user to suggest with the room name they are currently in
* closeSuggestionForm()
* startAccusation()

updateNotebook.js - all of these functions deal with populating every other notebook in the HTML and what happens if the user changes one of them (some are disabled so those don't have an update functon in here)
* updateNotebook(cardName) - updates the notebook from a card that the user was shown
* refreshNotebook()
* loadPlayerComputerPopupNotebook() - the playerProvingComputerWrongNotebook popup
* savePlayerComputerPopupNotebook()
* loadComputerComputerPopupNotebook() - the computerProvingComputerWrongNotebook popup
* saveComputerComputerPopupNotebook()
* loadPlayerFinalAccusationNotebook() - playerMakesAccusationNotebook
* loadComputerFinalAccusationNotebook() - computerMakesAccusationNotebook
* saveComputerFinalAccusationNotebook()

# revealAnswer
revealAnswer.js
* revealAnswer(name) - UI for revealing the answer using the name of the person who accused (player, computer 1, or computer 2) as part of the UI

# utils
chooseRandomItem.js
* chooseRandom(list) - chooses a random item from the provided list

clearPopupText.js
* clearText() - clears all popup text so the next time that popup is open, the UI can start fresh

confetti.js
* launchConfetti(count = 120) - confetti for if the player accuses right (winning the game)

shuffleList.js
* shuffleList(array) - shuffles a provided list

sleep.js
* setPaused(value) - pauses everything if the pause button is pressed
* isPaused() - returns if the game is paused
* sleep(ms)

stateHelpers.js
* saveToLocalStorage(key, value)
* loadFromLocalStorage(key)

