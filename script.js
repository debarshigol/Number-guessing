// Game State Variables
let randomNumber = 0;
let guesses = 0;
let isGameOver = false;
let guessHistory = []; // Array tracking the list of strings for each try

// DOM Elements
const inputField = document.getElementById('user-input');
const replayBtn = document.getElementById('replay-btn');
const logDiv = document.getElementById('log');
const statusDiv = document.getElementById('game-status');

// Initialize or Reset the Game
function initGame() {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    guesses = 0;
    isGameOver = false;
    guessHistory = []; // Clear history list
    
    // UI resets
    logDiv.innerHTML = "";
    statusDiv.textContent = "Game started! Enter a number from 1 to 100:";
    statusDiv.style.color = "#ebf52d";
    inputField.value = "";
    inputField.disabled = false;
    inputField.placeholder = "Type guess and press Enter...";
    replayBtn.classList.add('hidden');
    inputField.focus();
}

// Function to update the DOM log container using the history array
function renderLog() {
    logDiv.innerHTML = guessHistory.join('\n');
    logDiv.scrollTop = logDiv.scrollHeight; // Keep log scrolled to the bottom
}

// Core game logic run on every submission
function processGuess(val) {
    guesses++;
    const userInput = parseInt(val, 10);

    // 1. Validation check
    if (isNaN(userInput) || userInput < 1 || userInput > 100) {
        guessHistory.push(`Try ${guesses}: Invalid input ("${val}"). Enter 1-100.`);
        renderLog();
        checkLossCondition();
        return;
    }

    // 2. Win Check
    if (userInput === randomNumber) {
        statusDiv.textContent = `🎉 You won in ${guesses} guesses!`;
        statusDiv.style.color = "#2ecc71";
        guessHistory.push(`Try ${guesses}: [${userInput}] → CORRECT! Game Over. 🟢🟢🟢`);
        renderLog();
        endGame();
        return;
    } 
    
    // 3. High/Low hints
    let outcomeString = "";
    if (randomNumber > userInput) {
        outcomeString = `Try ${guesses}: [${userInput}] is Too Low! 🟡🟡🟡`;
    } else {
        outcomeString = `Try ${guesses}: [${userInput}] is Too High! 🔴🔴🔴`;
    }
    
    guessHistory.push(outcomeString);
    renderLog();

    // 4. Check if that was the last available try
    checkLossCondition();
}

function checkLossCondition() {
    if (guesses >= 7 && !isGameOver) {
        statusDiv.textContent = `💥 Game Over! The number was ${randomNumber}.`;
        statusDiv.style.color = "#e74c3c";
        guessHistory.push(`System: Max attempts reached. You lost.`);
        renderLog();
        endGame();
    }
}

// Handles disabling inputs and exposing the Replay button
function endGame() {
    isGameOver = true;
    inputField.disabled = true;
    inputField.placeholder = "Game Over.";
    replayBtn.classList.remove('hidden');
}

// Event Listeners
inputField.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const value = inputField.value.trim();
        inputField.value = ''; // Clean field for next round

        if (!value || isGameOver) return;

        processGuess(value);
    }
});

replayBtn.addEventListener('click', initGame);

// Kickstart the first session on script layout execution
initGame();