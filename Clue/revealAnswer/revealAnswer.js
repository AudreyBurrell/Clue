import { loadFromLocalStorage } from "../utils/stateHelpers.js";
import { sleep } from "../utils/sleep.js";
import { launchConfetti } from "../utils/confetti.js";

export async function revealAnswer(name) {
    const popup = document.getElementById('revealAnswerDisplay');
    const div1 = document.getElementById('suspectAnswer');
    const div2 = document.getElementById('weaponAnswer');
    const div3 = document.getElementById('roomAnswer');
    const answer = loadFromLocalStorage('answer');
    document.getElementById('pauseButton').style.display = "none";
    document.getElementById('revealAnswerDisplay').style.display = "flex";
    // document.getElementById('exitAccusationContinueGameBtn').style.display = "none";
    //the UI stuff
    let suggestionData = loadFromLocalStorage('accusationData');
    popup.style.display = "flex";
    document.getElementById('playerWinningText').textContent = `${name.toUpperCase()}`;
    document.getElementById('accusationDataText').textContent = `SUGGESTED: ${suggestionData[0].toUpperCase()} | ${suggestionData[1].toUpperCase()} | ${suggestionData[2].toUpperCase()}`;
    await sleep(2000);
    //showing one div at a time
    div1.style.display = "flex";
    document.getElementById('suspectAnswerText').textContent = answer[0].toUpperCase();
    await sleep(2000);
    div2.style.display = "flex";
    document.getElementById('weaponAnswerText').textContent = answer[1].toUpperCase();
    await sleep(2000);
    div3.style.display = "flex";
    document.getElementById('roomAnswerText').textContent = answer[2].toUpperCase();

    //confetti if the answer was correct
    await sleep(2000);
    if (suggestionData[0] == answer[0].toUpperCase() && suggestionData[1] == answer[1].toUpperCase() && suggestionData[2] == answer[2].toUpperCase()) {
        document.getElementById('playerWonText').textContent = `${name.toUpperCase()} has won!`;
        launchConfetti();
    } else {
        document.getElementById('playerWonText').textContent = 'INCORRECT - GAME OVER';
    }
    
    
}  


