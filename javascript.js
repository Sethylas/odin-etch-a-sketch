const container = document.querySelector(".container");
const containerMaxWidth = 960;

function createGrid(gridDimensions = 16) {
    container.replaceChildren();

    for (let i = 0; i < gridDimensions; i++) {
        let gridRow = document.createElement("div");
        gridRow.classList.add("grid")
        container.appendChild(gridRow);

        for (let j = 0; j < gridDimensions; j++) {
            let innerDiv = document.createElement("div");
            innerDiv.classList.add("grid")
            innerDiv.style.width = `${containerMaxWidth / gridDimensions}px`;
            innerDiv.style.height = `${containerMaxWidth / gridDimensions}px`;
            gridRow.appendChild(innerDiv);
        }
    }
}

createGrid();

const grid = document.querySelector(".grid");

container.addEventListener('mouseover', () => {
    if (event.target.classList.contains('grid')) {
        event.target.style.backgroundColor = "black";
    }
}
)

container.addEventListener('mouseout', () => {
    if (event.target.classList.contains('grid')) {
        event.target.style.backgroundColor = "white";
    }
}
)

const button = document.querySelector("button")
let gridChoice = 0;

button.addEventListener('click', () => {
    gridChoice = prompt("Please enter a number between 1-100 to create your grid!", "");

    while (gridChoice <= 0 || gridChoice >= 100 || isNaN(gridChoice)) {
        gridChoice = prompt("Please enter a number between 1-100 to create your grid!", "");
    }

    createGrid(gridChoice);
})
