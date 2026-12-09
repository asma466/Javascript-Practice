const guessForm = document.querySelector('#guess-form');
const guessInput = document.querySelector('#guess-input');
const feedback = document.querySelector('#feedback');
const guessCount = document.querySelector('#guess-count');
const historyCount = document.querySelector('#history-count');
const guessHistory = document.querySelector('#guess-history');
const emptyHistory = document.querySelector('#empty-history');
const targetDisplay = document.querySelector('#target-display');
const numberBoard = document.querySelector('.number-board');
const resetButton = document.querySelector('#reset-button');

let targetNumber;
let attempts;
const previousGuesses = new Set();

function startNewRound() {
	targetNumber = Math.floor(Math.random() * 100) + 1;
	attempts = 0;
	previousGuesses.clear();
	guessForm.reset();
	guessInput.disabled = false;
	guessForm.querySelector('button[type="submit"]').disabled = false;
	guessCount.textContent = '00';
	historyCount.textContent = '0';
	guessHistory.replaceChildren();
	emptyHistory.hidden = false;
	targetDisplay.textContent = '?';
	numberBoard.classList.remove('is-won');
	feedback.className = 'feedback';
	feedback.textContent = 'Enter a number to make your first guess.';
	guessInput.focus();
}

guessForm.addEventListener('submit', (event) => {
	event.preventDefault();
	const rawGuess = guessInput.value.trim();
	const guess = Number(rawGuess);

	if (rawGuess === '' || !Number.isInteger(guess) || guess < 1 || guess > 100) {
		feedback.className = 'feedback is-error';
		feedback.textContent = 'Enter a whole number from 1 to 100.';
		guessInput.focus();
		return;
	}

	if (previousGuesses.has(guess)) {
		feedback.className = 'feedback is-error';
		feedback.textContent = `You already tried ${guess}. Choose a different number.`;
		guessInput.select();
		return;
	}

	previousGuesses.add(guess);
	attempts += 1;
	guessCount.textContent = String(attempts).padStart(2, '0');
	historyCount.textContent = String(attempts);
	emptyHistory.hidden = true;

	const historyItem = document.createElement('li');
	const numberLabel = document.createElement('span');
	const hintLabel = document.createElement('span');
	numberLabel.className = 'history-number';
	hintLabel.className = 'history-hint';
	numberLabel.textContent = String(guess).padStart(2, '0');

	if (guess === targetNumber) {
		hintLabel.textContent = 'FOUND';
		historyItem.classList.add('is-correct');
		feedback.className = 'feedback is-success';
		feedback.textContent = `That’s it. You found ${targetNumber} in ${attempts} ${attempts === 1 ? 'guess' : 'guesses'}.`;
		targetDisplay.textContent = String(targetNumber);
		numberBoard.classList.add('is-won');
		guessInput.disabled = true;
		guessForm.querySelector('button[type="submit"]').disabled = true;
	} else if (guess < targetNumber) {
		hintLabel.textContent = 'GO HIGHER ↑';
		feedback.className = 'feedback';
		feedback.textContent = 'Too low. Try a higher number.';
	} else {
		hintLabel.textContent = 'GO LOWER ↓';
		feedback.className = 'feedback';
		feedback.textContent = 'Too high. Try a lower number.';
	}

	historyItem.append(numberLabel, hintLabel);
	guessHistory.prepend(historyItem);
	guessForm.reset();
	if (!guessInput.disabled) guessInput.focus();
});

resetButton.addEventListener('click', startNewRound);

startNewRound();
