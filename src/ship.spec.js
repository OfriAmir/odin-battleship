import Ship from "./ship.js"

test("Imported correctly", () => {
    expect(Ship.toString().slice(0,5)).toBe("class")
})