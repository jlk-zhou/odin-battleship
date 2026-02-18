import { Player } from "../../class/player/class.js";
import { Ship } from "../../class/ship/class.js";

class Controller {
  #players;
  #gameState; 

  constructor() {
    this.#players = [new Player("human"), new Player("computer")];
    this.#gameState = "before"; 
  }

  get players() {
    return this.#players;
  }

  get gameState() {
    return this.#gameState; 
  }

  placeShips() {
    const humanBoard = this.#players.find(
      (player) => player.type === "human",
    ).gameboard;

    const computerBoard = this.#players.find(
      (player) => player.type === "computer",
    ).gameboard;

    const humanShipMap = [
      {name: "carrier", coordinate: [2, 7], vertically: 0 },
      {name: "battleship", coordinate: [8, 2], vertically: 1 },
      {name: "cruiser", coordinate: [3, 3], vertically: 0 },
      {name: "submarine", coordinate: [1, 5], vertically: 0 },
      {name: "destroyer", coordinate: [1, 1], vertically: 1 },
    ];

    const computerShipMap = [
      {name: "carrier", coordinate: [1, 2], vertically: 1 },
      {name: "battleship", coordinate: [4, 4], vertically: 1 },
      {name: "cruiser", coordinate: [6, 8], vertically: 0 },
      {name: "submarine", coordinate: [7, 3], vertically: 1 },
      {name: "destroyer", coordinate: [5, 1], vertically: 0 },
    ];

    humanShipMap.forEach(ship => {
      const shipObject = new Ship(ship.name); 
      if (ship.vertically === 1) {
        shipObject.rotate(); 
      }
      humanBoard.placeShip(shipObject, ship.coordinate, ship.vertically); 
    })

    computerShipMap.forEach(ship => {
      const shipObject = new Ship(ship.name); 
      if (ship.vertically === 1) {
        shipObject.rotate(); 
      }
      computerBoard.placeShip(shipObject, ship.coordinate, ship.vertically); 
    })
  }

  startGame() {
    this.#gameState = "during"; 
    return; 
  }

  playerMove() {
    return; 
  } 

  switchTurn() {
    return; 
  }

  computerMove() {
    return; 
  }

  checkWin() {
    this.#gameState = "end"; 
    return; 
  }
}

export { Controller };
