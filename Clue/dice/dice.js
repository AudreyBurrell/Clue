let onDiceRolledCallback = null;

let rollBtn = null;
let diceDisplay = null;
let diceValue = null;
let diceComponent = null;


/**
 * Initialize the dice UI system
 * @param {string} btnId - Button ID
 * @param {string} displayId - Dice display emoji/container ID
 * @param {string} valueId - Dice number ID
 * @param {string} containerId - Dice component wrapper ID
 */

export function initializeDice(btnId, displayId, valueId, containerId) {
    rollBtn = document.getElementById(btnId);
    diceDisplay = document.getElementById(displayId);
    diceValue = document.getElementById(valueId);
    diceComponent = document.getElementById(containerId);

    rollBtn.addEventListener("click", handleRollClick);
}

export function handleRollClick() {
    if(rollBtn.disabled) {
        return;
    }
    rollBtn.disabled = true;
    rollBtn.style.opacity = "0.5";
    rollBtn.style.cursor = "not-allowed";
    animateRoll();
}

function animateRoll() {
    let rollCount = 0;
    const maxRolls = 15;

    const interval = setInterval(() => {
        rollCount++;

        const tempRoll = Math.floor(Math.random() * 6) + 1; //getting the value for the dice

        const xShake = (Math.random() - 0.5) * 10;
        const yShake = (Math.random() - 0.5) * 10;

        diceDisplay.style.transform = `translate(${xShake}px, ${yShake}px) rotate(${xShake * 2}deg)`;
        diceValue.textContent = tempRoll;

        if (rollCount >= maxRolls) {
            clearInterval(interval);

            diceDisplay.style.transform = "translate(0,0) rotate(0deg)";
            diceValue.textContent = tempRoll;

            // Fire callback
            if (onDiceRolledCallback) {
                onDiceRolledCallback(tempRoll);
            }
        }
    }, 50);
}

export function enableDice() {
    rollBtn.disabled = false;
    rollBtn.style.opacity = "1";
    rollBtn.style.cursor = "pointer";
    diceComponent.style.display = "flex";
    diceValue.textContent = "";
}

export function disableDice() {
    rollBtn.disabled = true;
    rollBtn.style.opacity = "0.5";
    rollBtn.style.cursor = "not-allowed";
    diceComponent.style.display = "none";
}

export function onDiceRolled(callback) {
    onDiceRolledCallback = callback;
}