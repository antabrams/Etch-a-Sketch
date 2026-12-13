// References to DOM objects
const container = document.querySelector('.container');
const divContainer = document.querySelector('.div-container');
const gridLength = 16;

// Styling square divs


// Create 16 divs in a row and style them
for (let i = 0; i < gridLength; i++) {
    const div = document.createElement('div');
    div.style.width = '20px';
    div.style.height = '20px';
    div.style.border = '3px solid';
    divContainer.appendChild(div);
    divContainer.style.display = 'flex';
}
