// References to DOM objects
const container = document.querySelector('.container');
const gridLength = 16;
document.body.style.width = '100vw';
document.body.style.height = '100vh';
container.style.width = '100%';
container.style.height = '100%';
// Styling square divs


// Create 16 divs in row and column and style them
for (let i = 0; i < gridLength; i++) {
    const divContainer = document.createElement('div');
    divContainer.classList.add('div-container')
    divContainer.style.display = 'flex'
    container.appendChild(divContainer)
    for (let j = 0; j < gridLength; j++) {
        const squareDiv = document.createElement('div');
        squareDiv.style.width = '30px';
        squareDiv.style.height = '30px';
        squareDiv.style.border = '2px solid';
        divContainer.appendChild(squareDiv)
    }
}