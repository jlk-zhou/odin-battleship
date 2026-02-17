class Gameboard {
  #grid;
  #ships;
  constructor() {
    this.#grid = this.#populateGrid();
    this.#ships = [];
  }

  get grid() {
    return this.#grid;
  }

  get ships() {
    return this.#ships;
  }

  placeShip(ship, coordinate, vertically = 0) {
    let loc = coordinate;
    if (
      this.#isInBound(ship, coordinate, vertically) &&
      this.#doesNotCollide(ship, coordinate, vertically)
    ) {
      for (let i = 0; i < ship.length; i++) {
        this.grid[loc[0]][loc[1]].ship = ship;
        loc[vertically] += 1;
      }
      this.#ships.push(ship);
    }
  }

  receiveAttack(coordinate) {
    const cell = this.#grid[coordinate[0]][coordinate[1]];
    cell.shoot();

    const ship = cell.ship;
    if (ship) {
      ship.hit();
    }
  }

  isAllSunk() {
    const shipsNotSunk = this.#ships.filter((ship) => ship.isSunk() === false);
    if (shipsNotSunk.length === 0) return true;
    else return false;
  }

  #populateGrid() {
    const grid = [];
    for (let i = 0; i < 10; i++) {
      const gridRow = [];
      for (let j = 0; j < 10; j++) {
        const gridCell = new Cell();
        gridRow.push(gridCell);
      }
      grid.push(gridRow);
    }
    return grid;
  }

  #isInBound(ship, coordinate, vertically = 0) {
    return ship.length + coordinate[vertically] > 9 ? false : true;
  }

  #doesNotCollide(ship, coordinate, vertically = 0) {
    let loc = [...coordinate];
    for (let i = 0; i < ship.length; i++) {
      if (this.grid[loc[0]][loc[1]].ship !== null) return false;
      loc[vertically] += 1;
    }
    return true;
  }
}

class Cell {
  #ship;
  #shot;

  constructor(ship = null, shot = false) {
    this.#ship = ship;
    this.#shot = shot;
  }

  get ship() {
    return this.#ship;
  }

  get shot() {
    return this.#shot;
  }

  set ship(newShip) {
    this.#ship = newShip;
  }

  shoot() {
    this.#shot = true;
  }
}

export { Gameboard, Cell };
