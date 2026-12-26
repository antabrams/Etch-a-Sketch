// References to DOM objects
const outerContainer = document.createElement('div');
let newContainer = document.createElement('div');
let container = document.querySelector('.container');
const addBtn = document.getElementById('add-squares');
const gridLength = 16; 
document.body.style.width = '100vw';
document.body.style.height = '100vh';

let gridSize = 0;

outerContainer.appendChild(container);
document.body.appendChild(outerContainer);

// This is so the container doesnt fill horizontally
container.style.width = '20%';

// This is so the entire container doesnt fill vertically
container.style.height = '0%';

let squareDiv;
let squareDivContainer;

// Create sub-containers that hold the divs inside the grid
for (let i = 0; i < 16; i++) {
  squareDivContainer = document.createElement('div');
  squareDivContainer.style.display = 'flex';
  container.appendChild(squareDivContainer);
  for (let i = 0; i < 16; i++) {
    squareDiv = document.createElement('div');
    squareDiv.style.width = '10px';
    squareDiv.style.height = '10px';
    squareDiv.style.border = '2px solid';
    squareDivContainer.appendChild(squareDiv);
  }
}

  
container.addEventListener("mouseover", (e) => {
  e.target.style.backgroundColor = 'black';
})

outerContainer.style.border = '2px solid red';

// functionality for add button aswell as hover for new grid
addBtn.addEventListener("click", () => {
    let newContainer = document.createElement('div')
    gridSize = parseInt(prompt("Please enter the number of squares per side", "16"));
    console.log(gridSize);
    if (isNaN(gridSize)) {
        alert("You were supposed to enter a number! try again");
    } else if (gridSize >= 100) {
        alert("The number of squares per side cannot exceed 100, try again");
    } else {
      for (let i = 0; i < gridSize; i++) {
        squareDivContainer = document.createElement('div');
        squareDivContainer.style.display = 'flex';
        newContainer.appendChild(squareDivContainer);
        for (let i = 0; i < gridSize; i++) {
          squareDiv = document.createElement('div');
          squareDiv.style.width = '26px';
          squareDiv.style.height = '20px';
          squareDiv.style.border = '2px solid';
          squareDivContainer.appendChild(squareDiv);
        }
      }
      outerContainer.firstElementChild.replaceWith(newContainer)
    }
    console.log(document.body)
  }
)



