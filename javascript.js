const container = document.querySelector(".container");
const GRID_COUNT = 16;

for (let i = 0; i < GRID_COUNT; i++) {
    let div = document.createElement("div");
    container.appendChild(div);

    for (let j = 0; j < GRID_COUNT; j++) {
        let innerDiv = document.createElement("div");

        div.appendChild(innerDiv);
    }
}


