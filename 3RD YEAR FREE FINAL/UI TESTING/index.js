// index.js
function logButtonClick(event) {
    console.log(`Button clicked: ${event.target.textContent}`);
}

// Get all buttons in the document
const buttons = document.querySelectorAll('button');

// Add event listener to each button
buttons.forEach(button => {
    button.addEventListener('click', logButtonClick);
});