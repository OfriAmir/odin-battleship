import Ship from "./ship.js"

export default class Gameboard {
    constructor() {
        this.ships = []
        this.deadCoords = []
    }

    checkPlaceAvailabilty(coordsArr){
        for (let newCoord of coordsArr){
            for (let ship of this.ships){
                for (let oldCoord of ship.coords){
                    if (newCoord[0] === oldCoord[0] && newCoord[1] === oldCoord[1]){
                        return false
                    }
                }
            }
        }
        return true
    }

    placeShip(length, coordsArr){
        if (!this.checkPlaceAvailabilty(coordsArr)) return
        const ship = new Ship(length)
        ship.coords = coordsArr
        this.ships.push(ship)
    }

    recieveAttack(coords){
        if (this.deadCoords.some(coordsPair => {
                return (coordsPair[0] === coords[0] && coordsPair[1] === coords[1])           
        })) return

        this.ships.forEach(ship => {
            ship.coords.forEach(coordsPair => {
                if (coordsPair[0] === coords[0] && coordsPair[1] === coords[1]) {
                    ship.hit()
                }
            })
        })

        this.deadCoords.push(coords)
    }

    isFullySunk(){
        return this.ships.every(ship => ship.isSunk())
    }
}