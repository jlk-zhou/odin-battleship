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

  test("Able to recognize the exact ship once it's placed", () => {
    const gameboard = new Gameboard();
    const cruiser = new Ship("cruiser");
    gameboard.placeShip(cruiser, [0, 0]);

    expect(gameboard.grid[0][0].ship.name).toBe("cruiser");
    expect(gameboard.grid[1][0].ship.name).toBe("cruiser");
    expect(gameboard.grid[2][0].ship.name).toBe("cruiser");
  });

  test("Able to place two ships at once, vertically and horizontally", () => {
    const gameboard = new Gameboard();
    const carrier = new Ship("carrier");
    const submarine = new Ship("submarine");

    gameboard.placeShip(carrier, [2, 3], 0);
    gameboard.placeShip(submarine, [4, 6], 1);

    // Carrier has been placed at the right spot
    expect(gameboard.grid[2][3].ship.name).toBe("carrier");
    expect(gameboard.grid[3][3].ship.name).toBe("carrier");
    expect(gameboard.grid[4][3].ship.name).toBe("carrier");
    expect(gameboard.grid[5][3].ship.name).toBe("carrier");
    expect(gameboard.grid[6][3].ship.name).toBe("carrier");

    // So is the sub
    expect(gameboard.grid[4][6].ship.name).toBe("submarine");
    expect(gameboard.grid[4][7].ship.name).toBe("submarine");
    expect(gameboard.grid[4][8].ship.name).toBe("submarine");
  });

  test("Doesn't place ship if out of bound", () => {
    const gameboard = new Gameboard();
    const cruiser = new Ship("cruiser");
    const destroyer = new Ship("destroyer");

    gameboard.placeShip(cruiser, [8, 5]);
    gameboard.placeShip(destroyer, [3, 9], 1);

    expect(gameboard.grid[8][5].ship).toBeNull();
    expect(gameboard.grid[9][5].ship).toBeNull();

    expect(gameboard.grid[3][9].ship).toBeNull();
  });

  test("Doesn't place ship if it collides with another ship", () => {
    const gameboard = new Gameboard();
    const battleship = new Ship("battleship");
    const submarine = new Ship("submarine");

    gameboard.placeShip(battleship, [2, 5]);
    gameboard.placeShip(submarine, [4, 4], 1);

    expect(gameboard.grid[2][5].ship.name).toBe("battleship");
    expect(gameboard.grid[3][5].ship.name).toBe("battleship");
    expect(gameboard.grid[4][5].ship.name).toBe("battleship");
    expect(gameboard.grid[5][5].ship.name).toBe("battleship");

    expect(gameboard.grid[4][4].ship).toBeNull();
    expect(gameboard.grid[4][6].ship).toBeNull();
  });

  test("Receive attack function can hit ships", () => {
    const gameboard = new Gameboard();
    const cruiser = new Ship("cruiser");

    gameboard.placeShip(cruiser, [5, 3]);

    gameboard.receiveAttack([6, 3]);
    gameboard.receiveAttack([7, 3]);

    expect(gameboard.grid[4][3].shot).toBe(false);

    expect(gameboard.grid[5][3].shot).toBe(false);
    expect(gameboard.grid[6][3].shot).toBe(true);
    expect(gameboard.grid[7][3].shot).toBe(true);

    expect(gameboard.grid[8][3].shot).toBe(false);

    expect(gameboard.grid[6][3].ship.hits).toBe(2);
  });

  test("Receive attack function can sink ships", () => {
    const gameboard = new Gameboard();
    const destroyer = new Ship("destroyer");

    gameboard.placeShip(destroyer, [3, 3], 1);

    gameboard.receiveAttack([3, 3]);
    gameboard.receiveAttack([3, 4]);

    expect(gameboard.grid[3][3].ship.isSunk()).toBe(true);
  });

  test("Gameboard records missed attacks", () => {
    const gameboard = new Gameboard();

    gameboard.receiveAttack([3, 3]);
    gameboard.receiveAttack([6, 7]);

    expect(gameboard.grid[3][3].shot).toBe(true);
    expect(gameboard.grid[6][7].shot).toBe(true);
    expect(gameboard.grid[5][6].shot).toBe(false);
    expect(gameboard.grid[8][8].shot).toBe(false);
  });
});

describe("The Cell class", () => {
  test("Cell class exists", () => {
    expect(Cell).toBeDefined();
  });
});
