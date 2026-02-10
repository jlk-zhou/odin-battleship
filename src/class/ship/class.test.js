/* eslint-disable no-undef */
import { Ship } from "./class.js";

describe("the ship class", () => {
  test("Ship class exists", () => {
    expect(Ship).toBeDefined();
  });

  test("Ship class contains the required attributes", () => {
    const ship = new Ship("battleship");
    expect(ship.name).toBeDefined();
    expect(ship.length).toBeDefined();
    expect(ship.hits).toBeDefined();
    expect(ship.sunk).toBeDefined();
  });

  test("Ship class instances initialize properly with right default values", () => {
    const ship = new Ship("battleship");
    expect(ship.length).toBe(4);
    expect(ship.hits).toBe(0);
    expect(ship.sunk).toBe(false);
  });

  test("Ship instances can be hit", () => {
    const ship = new Ship("battleship");
    ship.hit();
    expect(ship.hits).toBe(1);
  });

  test("Ship instances can sink after being hit too many times", () => {
    const ship = new Ship("cruiser");
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });

  test("Sunk ships can't be hit anymore", () => {
    const ship = new Ship("destroyer");
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
  });

  test("Each ship should have a unique name", () => {
    const ship = new Ship("cruiser");
    expect(ship.name).toBe("cruiser");
  });

  test("Can instantiate a ship solely by its unique name", () => {
    const ship = new Ship("carrier");
    expect(ship.length).toBe(5);
  });

  test("Ship instantiation by name is case sensitive", () => {
    const ship = new Ship("SuBmArInE");
    expect(ship.name).toBe("submarine");
    expect(ship.length).toBe(3);
  });
});
