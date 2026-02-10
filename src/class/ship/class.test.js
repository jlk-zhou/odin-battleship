/* eslint-disable no-undef */
import { Ship } from "./class.js";

describe("the ship class", () => {
  test("Ship class exists", () => {
    expect(Ship).toBeDefined();
  });

  test("Ship class contains the required attributes", () => {
    const ship = new Ship(4);
    expect(ship.length).toBeDefined();
    expect(ship.hits).toBeDefined();
    expect(ship.sunk).toBeDefined();
  });

  test("Ship class instances initialize properly with right default values", () => {
    const ship = new Ship(4);
    expect(ship.length).toBe(4);
    expect(ship.hits).toBe(0);
    expect(ship.sunk).toBe(false);
  });

  test("Ship instances can be hit", () => {
    const ship = new Ship(4);
    ship.hit();
    expect(ship.hits).toBe(1);
  });

  test("Ship instances can sink after being hit too many times", () => {
    const ship = new Ship(3);
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });

  test("Sunk ships can't be hit anymore", () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
  });
});
