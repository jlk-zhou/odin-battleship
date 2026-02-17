class Gameboard {
  #grid;

  constructor() {
    this.#grid = this.#populateGrid();
  }

  get grid() {
    return this.#grid;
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
    }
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
  constructor(ship = null) {
    this.#ship = ship;
  }

  get ship() {
    return this.#ship;
  }

  set ship(newShip) {
    this.#ship = newShip;
  }
}

export { Gameboard, Cell };
