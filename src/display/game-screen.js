    
export default function gameScreenModule() {
    const gameContainer = document.createElement("div")
    gameContainer.classList.add("game-container")

    //h is for human, c is for computer.
    const hGameboard = document.createElement("div")
    hGameboard.classList.add("gameboard")
    hGameboard.classList.add("h-gameboard")
    const cGameboard = document.createElement("div")
    cGameboard.classList.add("gameboard");
    cGameboard.classList.add("c-gameboard");

    const hCoords = []
    const hVerticalIndicators = []
    const hHorizontalIndicators = []
    const cCoords = []
    const cVerticalIndicators = []
    const cHorizontalIndicators = []

    for (let i = 0; i < 15*15; i++){
        const div = document.createElement("div")
        if (i % 15 === 0 || i > 209) {
            if (i % 15 === 0){
                div.classList.add("vertical-indicator")
                hVerticalIndicators.push(div)
            }
            if (i > 209){
                div.classList.add("horizontal-indicator")
                hHorizontalIndicators.push(div)
            }
        } else {
            div.classList.add("coord")
            hCoords.push(div)
        }
        hGameboard.appendChild(div)
    }

    for (let i = 0; i < 15*15; i++){
        const div = document.createElement("div")
        if (i % 15 === 0 || i > 209) {
            if (i % 15 === 0){
                div.classList.add("vertical-indicator")
                cVerticalIndicators.push(div)
            }
            if (i > 209){
                div.classList.add("horizontal-indicator")
                cHorizontalIndicators.push(div)
            }
        } else {
            div.classList.add("coord")
            cCoords.push(div)
        }
        cGameboard.appendChild(div)
    }

    const letters = "ABCDEFGHIJKLMN"

    for (let i = 0; i < 14; i++){
        hVerticalIndicators[i].textContent = letters[i]
        cVerticalIndicators[i].textContent = letters[i]
        hHorizontalIndicators[i+1].textContent = i + 1
        cHorizontalIndicators[i+1].textContent = i + 1
    }

    const hContainer = document.createElement("div")
    hContainer.classList.add("player-container", "h-container")
    const hTitle = document.createElement("h2")
    hTitle.textContent = "You"
    const hShipsContainer = document.createElement("div")
    hShipsContainer.classList.add("ships-container")
    hContainer.append(hTitle, hGameboard, hShipsContainer)

    const cContainer = document.createElement("div")
    cContainer.classList.add("player-container", "c-container")
    const cTitle = document.createElement("h2")
    cTitle.textContent = "Comuter"
    const cShipsContainer = document.createElement("div")
    cShipsContainer.classList.add("ships-container")
    cContainer.append(cTitle, cGameboard, cShipsContainer)

    gameContainer.append(hContainer, cContainer)

    return {gameContainer, hGameboard, cGameboard,}
}     
