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

    const shipPlaced = gameboard.ships.find((ship) => ship.name === "cruiser");
    expect(shipPlaced.name).toBe("cruiser");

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

    const shipsPlaced = gameboard.ships;
    const carrierPlaced = shipsPlaced.find((ship) => ship.name === "carrier");
    const submarinePlaced = shipsPlaced.find(
      (ship) => ship.name === "submarine",
    );

    expect(carrierPlaced.name).toBe("carrier");
    expect(submarinePlaced.name).toBe("submarine");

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
    expect(cruiser.hits).toBe(2);
    const cruiserPlaced = gameboard.ships.find(
      (ship) => ship.name === "cruiser",
    );
    expect(cruiserPlaced.hits).toBe(2);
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

  test("Gameboard reports if all ships are sunk", () => {
    const gameboard = new Gameboard();
    const submarine = new Ship("submarine");
    const destroyer = new Ship("destroyer");

    gameboard.placeShip(submarine, [3, 6]);
    gameboard.placeShip(destroyer, [7, 7], 1);

    gameboard.receiveAttack([3, 6]);
    gameboard.receiveAttack([4, 6]);
    gameboard.receiveAttack([5, 6]);

    gameboard.receiveAttack([7, 7]);
    gameboard.receiveAttack([7, 8]);

    expect(gameboard.isAllSunk()).toBe(true); 
  });

  test("Gameboard reports if not all ships are sunk", () => {
    const gameboard = new Gameboard(); 
    const battleship = new Ship("battleship"); 
    const cruiser = new Ship("cruiser"); 

    gameboard.placeShip(battleship, [0, 9]); 
    gameboard.placeShip(cruiser, [2, 2], 1); 

    gameboard.receiveAttack([3, 9]); 
    gameboard.receiveAttack([1, 9]); 
    gameboard.receiveAttack([2, 2]); 
    gameboard.receiveAttack([2, 3]); 
    gameboard.receiveAttack([8, 8]); 

    expect(gameboard.isAllSunk()).toBe(false); 
  }); 

  test("Gameboard able to mark ship head once ship is placed", () => {
    const gameboard = new Gameboard(); 
    const battleship = new Ship("battleship"); 

    gameboard.placeShip(battleship, [3, 3]); 

    expect(gameboard.grid[3][3].shipHead).toBe(true); 
    expect(gameboard.grid[4][3].shipHead).toBe(false); 
  }); 

  test("Can detect whether a ship touches another", () => {
    const gameboard = new Gameboard();
    const carrier = new Ship("carrier"); 
    const battleship = new Ship("battleship"); 
    const cruiser = new Ship("cruiser"); 

    gameboard.placeShip(carrier, [1, 3]); 
    gameboard.placeShip(battleship, [8, 1], 1); 

    expect(gameboard.touchesOtherShips(cruiser, [5, 2])).toBe(true); 
    expect(gameboard.touchesOtherShips(cruiser, [2, 4])).toBe(true); 
    expect(gameboard.touchesOtherShips(cruiser, [7, 3], 1)).toBe(true); 
    expect(gameboard.touchesOtherShips(cruiser, [9, 0], 1)).toBe(true); 
    expect(gameboard.touchesOtherShips(cruiser, [6, 2], 1)).toBe(true); 
    expect(gameboard.touchesOtherShips(cruiser, [5, 1])).toBe(true); 
    expect(gameboard.touchesOtherShips(cruiser, [1, 8])).toBe(false); 
    expect(gameboard.touchesOtherShips(cruiser, [5, 5], 1)).toBe(false); 
    expect(gameboard.touchesOtherShips(cruiser, [6, 4], 1)).toBe(false); 
  })
});

describe("The Cell class", () => {
  test("Cell class exists", () => {
    expect(Cell).toBeDefined();
  });
});
