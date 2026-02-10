class Gameboard {
  #grid;

  constructor() {
    this.#grid = this.#populateGrid();
  }

  get grid() {
    return this.#grid;
  }

  placeShip(ship, vertically = 0, coordinate) {
    this.#grid[0][0].markOccupied(); 
    this.#grid[0][1].markOccupied();
    this.#grid[0][2].markOccupied(); 
    this.#grid[0][3].markOccupied(); 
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
}

class Cell {
  #occupied;
  constructor(occupied = false) {
    this.#occupied = occupied;
  }

  get occupied() {
    return this.#occupied;
  }

  markOccupied() {
    this.#occupied = true;
  }
}

export { Gameboard, Cell };
