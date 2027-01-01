import DOMPurify from "dompurify"

export default function startScreenModule(){
    const startScreen = new DocumentFragment()
    startScreen.container = document.createElement("div")
    startScreen.container.classList.add("start-screen")
    startScreen.h1 = document.createElement("h1")
    startScreen.h1.textContent = "Welcome to my Battleship game!"
    // startScreen.append(startScreen.h1)
    startScreen.p = document.createElement("p")
    startScreen.p.dirtyContent = "This game was created as the final project of the JavaScript course in <a href=https://www.theodinproject.com/lessons/node-path-javascript-battleship>The Odin Project</a>. For instructions, read this <a href=https://en.wikipedia.org/wiki/Battleship_(game)>wikipedia page</a>. Enjoy!"
    startScreen.p.cleanContent = DOMPurify.sanitize(startScreen.p.dirtyContent)
    startScreen.p.innerHTML = startScreen.p.cleanContent
    // startScreen.append(startScreen.p)
    startScreen.btn = document.createElement("button")
    startScreen.btn.textContent = "Play"
    // startScreen.append(startScreen.btn)
    startScreen.container.append(startScreen.h1, startScreen.p, startScreen.btn)
    startScreen.append(startScreen.container)

    // startScreen.btn.addEventListener("click", () => {
    //     startScreen.container.remove()
    // })

    return startScreen
} 
