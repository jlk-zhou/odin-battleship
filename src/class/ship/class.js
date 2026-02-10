class Ship {
  #length;
  #hits;
  #sunk;

  constructor(length = undefined, hits = 0, sunk = false) {
    this.#length = length;
    this.#hits = hits;
    this.#sunk = sunk;
  }

  get length() {
    return this.#length;
  }

  get hits() {
    return this.#hits;
  }

  get sunk() {
    return this.#sunk;
  }

  hit() {
    if (!this.isSunk()) {
      this.#hits += 1;
    }
  }

  isSunk() {
    if (this.#length === this.#hits) {
      return true;
    } else return false;
  }
}

export { Ship };
