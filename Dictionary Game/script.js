const wordElement = document.getElementById('word');
const userGuess = document.getElementById('user-guess');
const submitBtn = document.getElementById('submit-btn');
const feedback = document.getElementById('feedback');
const scoreValue = document.getElementById('score-value');
const nextBtn = document.getElementById('next-btn');

let currentWord = '';
let currentMeaning = '';
let score = 0;

// Generates a random word
async function getRandomWord() {
    const response = await fetch('https://random-word-api.herokuapp.com/word?number=1');
    const data = await response.json();
    return data[0];
}

// Gets meaning from dictionary API
async function getWordMeaning(word) {
    const response = await fetch('https://api.dictionaryapi.dev/api/v2/entries/en/' + word);
    const data = await response.json();
    // Find a definition or fallback
    if (Array.isArray(data) && data[0]?.meanings[0]?.definitions[0]?.definition) {
        return data[0].meanings[0].definitions[0].definition;
    } else {
        return null;
    }
}

// Loads a new challenge
async function loadChallenge() {
    feedback.textContent = '';
    userGuess.value = '';
    // get a random word until we find one with a definition
    while (true) {
        currentWord = await getRandomWord();
        currentMeaning = await getWordMeaning(currentWord);
        if (currentMeaning) break;
    }
    wordElement.textContent = `Word: ${currentWord}`;
}

// Check the user's answer
submitBtn.addEventListener('click', () => {
    const guess = userGuess.value.trim().toLowerCase();
    if (!guess) return;
    if (guess === currentMeaning.toLowerCase()) {
        feedback.textContent = 'Correct!';
        score++;
    } else {
        feedback.textContent = `Incorrect! Meaning: ${currentMeaning}`;
    }
    scoreValue.textContent = score;
});

// Next button for next challenge
nextBtn.addEventListener('click', loadChallenge);

// Load first challenge
loadChallenge();
