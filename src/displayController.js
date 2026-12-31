import Gameboard from "./gameboard.js"
import DOMPurify from "dompurify"
export default function displayController() {
    const body = document.querySelector("body")
    const main = document.querySelector("main")

    const startScreen = new DocumentFragment()
    startScreen.h1 = document.createElement("h1")
    startScreen.h1.textContent = "Welcome to my Battleship game!"
    startScreen.append(startScreen.h1)
    startScreen.p = document.createElement("p")
    startScreen.p.dirtyContent = "This game was created as a the final project of the JavaScript course in <a href=`https://www.theodinproject.com/lessons/node-path-javascript-battleship`>The Odin Project</a>. For instructions, read this <a href='https://en.wikipedia.org/wiki/Battleship_(game)'>wikipedia page</a>. Enjoy!"
    startScreen.p.cleanContent = DOMPurify.sanitize(startScreen.p.dirtyContent)
    console.log(startScreen.p.cleanContent)
    startScreen.p.innerHTML = startScreen.p.cleanContent
    startScreen.append(startScreen.p)
    startScreen.btn = document.createElement("button")
    startScreen.btn.textContent = "Play"
    startScreen.append(startScreen.btn)

    main.appendChild(startScreen)



    const gameboardsWrapper = document.createElement("div")
    gameboardsWrapper.classList.add("gameboards-wrapper")

    //h is for human, c is for computer.
    const hGameboard = document.createElement("div")
    hGameboard.classList.add("gameboard")
    const cGameboard = document.createElement("div")
    cGameboard.classList.add("gameboard");

    const hCoords = []
    const hVerticalIndicators = []
    const hHorizontalIndicators = []
    const cCoords = []
    const cVerticalIndicators = []
    const cHorizontalIndicators = []

    for (let i = 0; i < 15*15; i++){
        const div = document.createElement("div")
        if (i % 15 === 1 || i > 209) {
            if (i % 15 === 1){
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
        if (i % 15 === 1 || i > 209) {
            if (i % 15 === 1){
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
        hHorizontalIndicators[i+1].textContent = i
        cHorizontalIndicators[i+1].textContent = i 
    }


    


}