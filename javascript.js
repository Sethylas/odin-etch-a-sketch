const container = document.querySelector(".container");
const GRID_COUNT = 16;

for (let i = 0; i < GRID_COUNT; i++) {
    let div = document.createElement("div");
    div.style.display = "flex";
    div.style.flexDirection = "column";

    container.appendChild(div);

    for (let j = 0; j < GRID_COUNT; j++) {
        let innerDiv = document.createElement("div");
        innerDiv.textContent = "";
        innerDiv.style.borderLeft = "0px";
        innerDiv.style.borderRight = "0px";
        div.appendChild(innerDiv);
    }
}


