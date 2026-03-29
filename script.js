const container = document.querySelector("#gameboard")
const startbtn = document.querySelector("#start")

async function loadMAP() {
    const response = await fetch("https://tinkr.tech/sdb/melvinm/melyoy");
  const data = await response.json();
  for (const hex of data.map) {
    if (hex.type !== "impassable") {
        const hexes = document.createElement("img")
        hexes.classList.add("hexagon")
        hexes.src = "https://tinkr.tech" + hex.image
        hexes.style.left = hex.x + "px"
        hexes.style.top = hex.y + "px"
        hexes.style.width = hex.width + "px"
        hexes.style.height = hex.height + "px"
        container.appendChild(hexes)
        if (hex.building !== null) {
        const build = document.createElement("img")
        build.classList.add("hexagon")
        build.src = "https://tinkr.tech" + hex.building_image
        build.style.left = hex.x + "px"
        build.style.top = hex.y + "px"
        build.style.width = hex.width + "px"
        build.style.height = hex.height + "px"
        container.append(build)
        }
    }
  }
}

loadMAP()

setInterval(async function() {
  const response = await fetch("https://tinkr.tech/sdb/melvinm/melyoy");
  const data = await response.json();
  container.innerHTML = ""
  loadMAP(data);
}, 5000);
