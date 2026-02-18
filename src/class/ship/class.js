class Ship {
  #name; 
  #length;
  #direction; 
  #hits;
  #sunk;

  constructor(name = undefined, direction = "horizontal", hits = 0, sunk = false) {
    this.#name = name.toLowerCase(); 
    this.#length = this.#getLengthByName(name.toLowerCase());
    this.#direction = direction; 
    this.#hits = hits;
    this.#sunk = sunk;
  }

  get name() {
    return this.#name; 
  }

  get length() {
    return this.#length;
  }

  get direction() {
    return this.#direction; 
  }

  get hits() {
    return this.#hits;
  }

  get sunk() {
    return this.#sunk;
  }

  rotate() {
    this.#direction = "vertical"; 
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

  #getLengthByName(rawName) {
    const name = rawName.toLowerCase(); 
    if (name === "carrier") return 5;
    if (name === "battleship") return 4; 
    if (name === "cruiser" || name === "submarine") return 3;
    if (name === "destroyer") return 2;  
  }
}

export { Ship };
