const container = document.querySelector(".container");
const GRID_COUNT = 16;

for (let i = 0; i < GRID_COUNT; i++) {
    let div = document.createElement("div");
    div.classList.add("grid")
    container.appendChild(div);

    for (let j = 0; j < GRID_COUNT; j++) {
        let innerDiv = document.createElement("div");
        innerDiv.classList.add("grid")
        div.appendChild(innerDiv);
    }
}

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

