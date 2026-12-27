
// References to DOM objects
const outerContainer = document.createElement('div');
let container = document.querySelector('.container');
const addBtn = document.getElementById('add-squares');
const gridLength = 16;

document.body.style.width = '100vw';
document.body.style.height = '100vh';

let gridSize = 0;

outerContainer.appendChild(container);
document.body.appendChild(outerContainer);

// Container dimensions
container.style.width = '210px';
container.style.height = '210px';
container.style.display = 'flex';
container.style.flexDirection = 'column';

// Outer container
outerContainer.style.border = '2px solid red';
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

    if (e.target.classList.contains('square')) {
        e.target.style.backgroundColor = 'black';
    }

});

