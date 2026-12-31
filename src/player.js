import Gameboard from "./gameboard.js"

export default class Player {
    constructor() {
        this.gameboard = new Gameboard()
    }

    chooseCoordsToAttack() {
        return prompt("What coordinate would you like to attack? (like 0,0)").split(",")
    }
}