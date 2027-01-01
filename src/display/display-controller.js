import Gameboard from "../gameboard.js"
import startScreenModule from "./start-screen.js"
import gameScreenModule from "./game-screen.js"

const startScreen = startScreenModule()
const gameScreen = gameScreenModule ()

export default function displayController() {
    const body = document.querySelector("body")
    const main = document.querySelector("main")

    main.appendChild(startScreen)

    const eventController = (() => {

        startScreen.btn.addEventListener("click", () => {
            startScreen.container.remove()
            main.append(gameScreen.gameContainer)
        })
    })()
    // startScreen.container.remove()


    // const gameboardsWrapper = document.createElement("div")
    // gameboardsWrapper.classList.add("gameboards-wrapper")

    // //h is for human, c is for computer.
    // const hGameboard = document.createElement("div")
    // hGameboard.classList.add("gameboard")
    // const cGameboard = document.createElement("div")
    // cGameboard.classList.add("gameboard");

    // const hCoords = []
    // const hVerticalIndicators = []
    // const hHorizontalIndicators = []
    // const cCoords = []
    // const cVerticalIndicators = []
    // const cHorizontalIndicators = []

    // for (let i = 0; i < 15*15; i++){
    //     const div = document.createElement("div")
    //     if (i % 15 === 1 || i > 209) {
    //         if (i % 15 === 1){
    //             div.classList.add("vertical-indicator")
    //             hVerticalIndicators.push(div)
    //         }
    //         if (i > 209){
    //             div.classList.add("horizontal-indicator")
    //             hHorizontalIndicators.push(div)
    //         }
    //     } else {
    //         div.classList.add("coord")
    //         hCoords.push(div)
    //     }
    //     hGameboard.appendChild(div)
    // }

    // for (let i = 0; i < 15*15; i++){
    //     const div = document.createElement("div")
    //     if (i % 15 === 1 || i > 209) {
    //         if (i % 15 === 1){
    //             div.classList.add("vertical-indicator")
    //             cVerticalIndicators.push(div)
    //         }
    //         if (i > 209){
    //             div.classList.add("horizontal-indicator")
    //             cHorizontalIndicators.push(div)
    //         }
    //     } else {
    //         div.classList.add("coord")
    //         cCoords.push(div)
    //     }
    //     cGameboard.appendChild(div)
    // }

    // const letters = "ABCDEFGHIJKLMN"

    // for (let i = 0; i < 14; i++){
    //     hVerticalIndicators[i].textContent = letters[i]
    //     cVerticalIndicators[i].textContent = letters[i]
    //     hHorizontalIndicators[i+1].textContent = i
    //     cHorizontalIndicators[i+1].textContent = i 
    // }


    


}