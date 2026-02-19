class Gameboard {
  #grid;
  #ships;
  #shotCells; 

  constructor() {
    this.#grid = this.#populateGrid();
    this.#ships = [];
    this.#shotCells = []; 
  }

  get grid() {
    return this.#grid;
  }

  get ships() {
    return this.#ships;
  } 

  get shotCells() {
    return this.#shotCells; 
  }

  placeShip(ship, coordinate, vertically = 0) {
    let loc = coordinate;
    if (
      this.#isInBound(ship, coordinate, vertically) &&
      this.#doesNotCollide(ship, coordinate, vertically)
    ) {
      this.grid[loc[0]][loc[1]].markShipHead(); 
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
    this.#shotCells.push(coordinate); 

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
    for (let x = 0; x < 10; x++) {
      const gridColumn = [];
      for (let y = 0; y < 10; y++) {
        const gridCell = new Cell(x, y);
        gridColumn.push(gridCell);
      }
      grid.push(gridColumn);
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
  #coordinate; 
  #ship;
  #shipHead; 
  #shot;

  constructor(x, y, ship = null, shipHead = false, shot = false) {
    this.#coordinate = [x, y]; 
    this.#ship = ship;
    this.#shipHead = shipHead; 
    this.#shot = shot;
  }

  get coordinate() {
    return this.#coordinate; 
  }

  get ship() {
    return this.#ship;
  }

  get shipHead() {
    return this.#shipHead; 
  }

  get shot() {
    return this.#shot;
  }

  set ship(newShip) {
    this.#ship = newShip;
  }

  markShipHead() {
    this.#shipHead = true; 
  }

  shoot() {
    this.#shot = true;
  }
}

export { Gameboard, Cell };
