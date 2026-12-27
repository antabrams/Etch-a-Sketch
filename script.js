
// References to DOM objects
const outerContainer = document.createElement('div');
let container = document.querySelector('.container');
const addBtn = document.getElementById('add-squares');
const gridLength = 16;

document.body.style.width = '100vw';
document.body.style.height = '100vh';
document.body.style.display = 'flex';
document.body.style.flexDirection = 'column';
document.body.style.justifyContent = 'center';
document.body.style.alignItems = 'center';
document.body.style.overflow = 'hidden'

let gridSize = 0;

outerContainer.appendChild(container);
document.body.appendChild(outerContainer);

// Container dimensions
container.style.width = '210px';
container.style.height = '210px';
container.style.display = 'flex';
container.style.flexDirection = 'column';

// Outer container
outerContainer.style.width = '210px';
outerContainer.style.height = '210px';

let squareDiv;
let squareDivContainer;

// Create initial grid
for (let i = 0; i < 16; i++) {

    squareDivContainer = document.createElement('div');
    squareDivContainer.style.display = 'flex';
    squareDivContainer.style.flex = '1';
    squareDivContainer.style.minHeight = '0';

    container.appendChild(squareDivContainer);

    for (let j = 0; j < 16; j++) {

        squareDiv = document.createElement('div');
        squareDiv.classList.add('square');

        squareDiv.style.flex = '1';
        squareDiv.style.minWidth = '0';
        squareDiv.style.minHeight = '0';
        squareDiv.style.boxSizing = 'border-box';
        squareDiv.style.border = '1px solid';

        squareDivContainer.appendChild(squareDiv);
    }
}

// Button functionality
addBtn.addEventListener("click", () => {

    let newContainer = document.createElement('div');

    gridSize = parseInt(prompt(
        "Please enter the number of squares per side",
        "16"
    ));

    console.log(gridSize);

    if (isNaN(gridSize) || gridSize < 1 || !Number.isInteger(gridSize)) {

        alert("Please enter a valid positive whole number!");

    } else if (gridSize > 100) {

        alert("The number of squares per side cannot exceed 100, try again");

    } else {

        newContainer.style.width = '210px';
        newContainer.style.height = '210px';
        newContainer.style.display = 'flex';
        newContainer.style.flexDirection = 'column';

        for (let i = 0; i < gridSize; i++) {

            squareDivContainer = document.createElement('div');

            squareDivContainer.style.display = 'flex';
            squareDivContainer.style.flex = '1';
            squareDivContainer.style.minHeight = '0';

            newContainer.appendChild(squareDivContainer);

            for (let j = 0; j < gridSize; j++) {

                squareDiv = document.createElement('div');
                squareDiv.classList.add('square');

                squareDiv.style.flex = '1';
                squareDiv.style.minWidth = '0';
                squareDiv.style.minHeight = '0';
                squareDiv.style.boxSizing = 'border-box';
                squareDiv.style.border = '1px solid';

                squareDivContainer.appendChild(squareDiv);
            }
        }

        outerContainer.firstElementChild.replaceWith(newContainer);
    }
});

// Hover functionality

outerContainer.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = 'black';
  }
);

// Create elements for information about the project
const contentDiv = document.createElement('div');
const headerDiv = document.createElement('div');
const buttonDiv = document.createElement('div');

const welcomeText = document.createElement('h1');
const informationText = document.createElement('h3');
const buttonInformationText = document.createElement('h3');
const randomBtn = document.createElement('button');
const darkenButton = document.createElement('button');

// Add values to the elements
welcomeText.textContent = 'Welcome to Etch-a-sketch!';
informationText.textContent = "Move your mouse over the grid to create a drawing!";
buttonInformationText.textContent = "Color modes:";
randomBtn.textContent = "Random Colors";
darkenButton.textContent = "Darkened Colors";
// Add everything to the appropriate div
headerDiv.appendChild(welcomeText);
headerDiv.appendChild(informationText);
headerDiv.appendChild(buttonInformationText);
headerDiv.appendChild(buttonDiv);

buttonDiv.appendChild(randomBtn);
buttonDiv.appendChild(darkenButton);

contentDiv.appendChild(headerDiv);
contentDiv.appendChild(buttonDiv);
contentDiv.appendChild(addBtn);
contentDiv.appendChild(outerContainer);

contentDiv.style.border = '2px solid rgba(255, 255, 255, 0.35)'

// Add styling to the content container
contentDiv.style.display = 'flex';
contentDiv.style.gap = '28px'
contentDiv.style.flexDirection = 'column';
contentDiv.style.alignItems = 'center';
contentDiv.style.textAlign = 'center';
contentDiv.style.padding = '50px';
contentDiv.style.borderRadius = '30px'

// Add styling for the header
headerDiv.style.color = 'white';
headerDiv.style.display = 'flex';
headerDiv.style.flexDirection = 'column';
headerDiv.style.gap = '16px';

// Add styling for the buttons
randomBtn.style.padding = '7px'
randomBtn.style.backgroundColor = 'rgba(107, 107, 107, 0.52)'
randomBtn.style.color = 'white';
randomBtn.style.border = '2px solid rgba(255, 255, 255, 0.35)'
randomBtn.style.borderRadius = '6px'

darkenButton.style.padding = '7px'
darkenButton.style.backgroundColor = 'rgba(107, 107, 107, 0.52)'
darkenButton.style.color = 'white';
darkenButton.style.border = '2px solid rgba(255, 255, 255, 0.35)'
darkenButton.style.borderRadius = '6px'


addBtn.style.padding = '7px'
addBtn.style.backgroundColor = 'rgba(107, 107, 107, 0.52)'
addBtn.style.color = 'white';
addBtn.style.border = '2px solid rgba(255, 255, 255, 0.35)'
addBtn.style.borderRadius = '6px'

buttonDiv.style.display = 'flex'
buttonDiv.style.gap = '10px'

randomBtn.addEventListener("click", () => {
  outerContainer.addEventListener("mouseover", (e) => {
    const randomRGBValue1 = Math.floor(Math.random() * 255);
    const randomRGBValue2 = Math.floor(Math.random() * 255);
    const randomRGBValue3 = Math.floor(Math.random() * 255);
    if (e.target.classList.contains('square')) {
        e.target.style.backgroundColor = `rgb(${randomRGBValue1}, ${randomRGBValue2}, ${randomRGBValue3})`;
    }
  });
})

// Random button functionality

document.body.appendChild(contentDiv)