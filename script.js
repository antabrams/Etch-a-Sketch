// References to DOM objects
const container = document.querySelector('.container');
const gridLength = 16;
document.body.style.width = '100vw';
document.body.style.height = '100vh';
container.style.width = '24%';

// This is so the entire container doesnt fill
container.style.height = '0%';

// wrap the container and divs insde the event listener
let squareDiv;
let squareDivContainer;

for (let i = 0; i < 16; i++) {
  squareDivContainer = document.createElement('div');
  squareDivContainer.style.display = 'flex'
  container.appendChild(squareDivContainer)
  for (let i = 0; i < 16; i++) {
    squareDiv = document.createElement('div');
    squareDiv.style.width = '20px';
    squareDiv.style.height = '20px';
    squareDiv.style.border = '2px solid';
    squareDivContainer.appendChild(squareDiv)
  }
}


container.addEventListener("mouseover", (e) => {
  e.target.style.backgroundColor = 'black'
})