export default class Ship {

    constructor(length) {
        this.length = length
        this.hits = 0
        this.sunk = false
        this.coords = null
    }

    hit() {
        this.hits++
    }

    isSunk() {
        if (this.hits === this.length){
            return true
        } else {
            return false
        }
    }
}