import "./style.css"
import Player from "./player.js"
import displayModule from "./display/display-controller.js"

const display = displayModule()
const game = () => {

    const human = new Player()
    const computer = new Player()

    const setShips = () => {
        human.gameboard.placeShip(6, [[0,0], [0,1], [0,2], [0,3], [0,4], [0,5]])
        human.gameboard.placeShip(5, [[1,0], [1,1], [1,2], [1,3], [1,4]])
        human.gameboard.placeShip(4, [[2,0], [2,1], [2,2], [2,3]])
        human.gameboard.placeShip(3, [[3,0], [3,1], [3,2]])
        human.gameboard.placeShip(2, [[4,0], [4,1]])

        computer.gameboard.placeShip(6, [[0,0], [0,1], [0,2], [0,3], [0,4], [0,5]])
        computer.gameboard.placeShip(5, [[1,0], [1,1], [1,2], [1,3], [1,4]])
        computer.gameboard.placeShip(4, [[2,0], [2,1], [2,2], [2,3]])
        computer.gameboard.placeShip(3, [[3,0], [3,1], [3,2]])
        computer.gameboard.placeShip(2, [[4,0], [4,1]])
    }

    //caches
    let activePlayer = human
    let inActivePlayer = computer

    const isGameOver = () => {
        if (inActivePlayer.gameboard.isFullySunk()) return true
        return false
    }



    const playTurn = () => {
        const getCoordsToAttack = () => currentPlayer.chooseCoordsToAttack()
        const coordsToAttack = getCoordsToAttack()
        inActivePlayer.gameboard.recieveAttack(coordsToAttack);
        [activePlayer, inActivePlayer] = [inActivePlayer, activePlayer]
        if (!isGameOver()){

        }
    }





}
