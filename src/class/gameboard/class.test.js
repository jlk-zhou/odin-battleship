/* eslint-disable no-undef */
import { Gameboard, Cell } from "./class.js";
import { Ship } from "../ship/class.js";
describe("The Gameboard Class", () => {
  test("Gameboard class exists", () => {
    expect(Gameboard).toBeDefined();
  });

  test("Gameboard instances contain a grid", () => {
    const gameboard = new Gameboard();
    expect(gameboard.grid).toBeDefined();
  });

  test("Gameboard grid is a collection of 10 x 10 cells", () => {
    const gameboard = new Gameboard();
    expect(gameboard.grid.length).toBe(10);
    for (let i = 0; i < 10; i++) {
      expect(gameboard.grid[i].length).toBe(10);
      for (let j = 0; j < 10; j++) {
        expect(gameboard.grid[i][j]).toBeInstanceOf(Cell);
      }
    }
  });

  test("Able to place a ship on the gameboard vertically", () => {
    const gameboard = new Gameboard();
    const ship = new Ship(4);
    gameboard.placeShip(ship, [0, 0]);

    expect(gameboard.grid[0][0].occupied).toBe(true);
    expect(gameboard.grid[0][1].occupied).toBe(true);
    expect(gameboard.grid[0][2].occupied).toBe(true);
    expect(gameboard.grid[0][3].occupied).toBe(true);
  });

  test("Able to recognize the exact ship once it's placed", () => {
    const gameboard = new Gameboard(); 
    const cruiser = new Ship("cruiser", 3); 
    gameboard.placeShip(cruiser, [0, 0]); 

    expect(gameboard.grid[0][0].ship.name).toBe("cruiser"); 
    expect(gameboard.grid[0][1].ship.name).toBe("cruiser"); 
    expect(gameboard.grid[0][2].ship.name).toBe("cruiser"); 
  })
});

describe("The Cell class", () => {
  test("Cell class exists", () => {
    expect(Cell).toBeDefined();
  });
});
