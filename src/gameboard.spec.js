import Gameboard from "./gameboard"

test("placeShip doesn't place ships on coordinates already taken by other ships", () => {
    const testGameboard = new Gameboard()
    testGameboard.placeShip(5, [[0,0],[0,1],[0,2],[0,3],[0,4]])
    testGameboard.placeShip(3, [[0,0],[1,0],[2,0]])
    expect(testGameboard.ships.length).toBe(1)
    expect(testGameboard.ships[0].coords).toEqual([[0,0],[0,1],[0,2],[0,3],[0,4]])
})

test("recieveAttack method updates the attacked ship's hits count", () => {
    const testGameboard = new Gameboard()
    testGameboard.placeShip(5, [[0,0],[0,1],[0,2],[0,3],[0,4]])
    testGameboard.recieveAttack([0,0])
    expect(testGameboard.ships[0].hits).toBe(1)
})

test("recieveAttack does not increase the hits to any ship when it the attacked coordinate does not contain a ship", () => {
    const testGameboard = new Gameboard()
    testGameboard.placeShip(5, [[0,0],[0,1],[0,2],[0,3],[0,4]])
    testGameboard.placeShip(3, [[1,0],[1,1],[1,2]])
    const shipsBeforeAttack = [...testGameboard.ships]
    testGameboard.recieveAttack([3,0])
    const shipsAfterAttack = testGameboard.ships
    expect(shipsBeforeAttack).toEqual(shipsAfterAttack)
})

test("recieveAttack does not increase the hits count of a ship if it hits the ship in a coordinate that was already hit before", () => {
    const testGameboard = new Gameboard()
    testGameboard.placeShip(5, [[0,0],[0,1],[0,2],[0,3],[0,4]])
    testGameboard.recieveAttack([0,0])
    const hitsAfterFirstAttack = testGameboard.ships[0].hits
    testGameboard.recieveAttack([0,0])
    const hitsAfterSecondAttack = testGameboard.ships[0].hits
    expect(hitsAfterFirstAttack).toBe(hitsAfterSecondAttack)
})

test("isFullySunk returns false when not all ships are sunk", () => {
    const testGameboard = new Gameboard()
    testGameboard.placeShip(5, [[0,0],[0,1],[0,2],[0,3],[0,4]])
    testGameboard.placeShip(3, [[1,0],[1,1],[1,2]])
    testGameboard.recieveAttack([0,0])
    expect(testGameboard.isFullySunk()).toBe(false)
})

test("isFullySunk returns true when all ships are sunk", () => {
    const testGameboard = new Gameboard()
    testGameboard.placeShip(5, [[0,0],[0,1],[0,2],[0,3],[0,4]])
    testGameboard.placeShip(3, [[1,0],[1,1],[1,2]])
    testGameboard.recieveAttack([0,0])
    testGameboard.recieveAttack([0,1])
    testGameboard.recieveAttack([0,2])
    testGameboard.recieveAttack([0,3])
    testGameboard.recieveAttack([0,4])
    testGameboard.recieveAttack([1,0])
    testGameboard.recieveAttack([1,1])
    testGameboard.recieveAttack([1,2])
    expect(testGameboard.isFullySunk()).toBe(true)
})