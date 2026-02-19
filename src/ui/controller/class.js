import { Player } from "../../class/player/class.js";
import { Ship } from "../../class/ship/class.js";
import { refreshGameArea } from "../component/game-area/interface.js";

class Controller {
  #players;
  #gameState;
  #winner;
  #activePlayer;

  constructor() {
    this.#players = [new Player("human"), new Player("computer")];
    this.#gameState = "before";
    this.#winner = undefined;
    this.#activePlayer = undefined;
  }

  get players() {
    return this.#players;
  }

  get gameState() {
    return this.#gameState;
  }

  get winner() {
    return this.#winner;
  }

  get activePlayer() {
    return this.#activePlayer;
  }

  placeShips() {
    this.#gameState = "before"; 
    this.#winner = undefined; 

    const humanBoard = this.#players.find(
      (player) => player.type === "human",
    ).gameboard;

    const computerBoard = this.#players.find(
      (player) => player.type === "computer",
    ).gameboard;

    const humanShipMap = [
      { name: "carrier", coordinate: [2, 7], vertically: 0 },
      { name: "battleship", coordinate: [8, 2], vertically: 1 },
      { name: "cruiser", coordinate: [3, 3], vertically: 0 },
      { name: "submarine", coordinate: [1, 5], vertically: 0 },
      { name: "destroyer", coordinate: [1, 1], vertically: 1 },
    ];

    const computerShipMap = [
      { name: "carrier", coordinate: [1, 2], vertically: 1 },
      { name: "battleship", coordinate: [4, 4], vertically: 1 },
      { name: "cruiser", coordinate: [6, 8], vertically: 0 },
      { name: "submarine", coordinate: [7, 3], vertically: 1 },
      { name: "destroyer", coordinate: [5, 1], vertically: 0 },
    ];

    humanShipMap.forEach((ship) => {
      const shipObject = new Ship(ship.name);
      if (ship.vertically === 1) {
        shipObject.rotate();
      }
      humanBoard.placeShip(shipObject, ship.coordinate, ship.vertically);
    });

    computerShipMap.forEach((ship) => {
      const shipObject = new Ship(ship.name);
      if (ship.vertically === 1) {
        shipObject.rotate();
      }
      computerBoard.placeShip(shipObject, ship.coordinate, ship.vertically);
    });
  }

  startGame() {
    this.#gameState = "during";
    this.#activePlayer = "human";
    return;
  }

  humanMove(coordinate) {
    const computerBoard = this.#players.find(
      (player) => player.type === "computer",
    ).gameboard;

    if (computerBoard.grid[coordinate[0]][coordinate[1]].shot === false) {
      computerBoard.receiveAttack(coordinate);
      this.#winner = this.checkWinner();
      if (this.#winner !== undefined) {
        this.#gameState = "end";
        this.#activePlayer = undefined;
      } else {
        this.switchTurn();
      }
    }

    return;
  }

  switchTurn() {
    this.#activePlayer === "human"
      ? (this.#activePlayer = "computer")
      : (this.#activePlayer = "human");

    if (this.#activePlayer === "computer") {
      this.computerMove();
    }
    return;
  }

  computerMove() {
    setTimeout(() => {
      const humanBoard = this.#players.find(
        (player) => player.type === "human",
      ).gameboard;

      let randomCoordinate = [
        Math.floor(Math.random() * 10),
        Math.floor(Math.random() * 10),
      ];
      while (
        humanBoard.grid[randomCoordinate[0]][randomCoordinate[1]].shot === true
      ) {
        randomCoordinate = [
          Math.floor(Math.random() * 10),
          Math.floor(Math.random() * 10),
        ];
      }

      humanBoard.receiveAttack(randomCoordinate);
      this.#winner = this.checkWinner();
      if (this.#winner !== undefined) {
        this.#gameState = "end";
        this.#activePlayer = undefined;
      } else {
        this.switchTurn();
      }
      refreshGameArea(this);
    }, 500);
    return;
  }

  checkWinner() {
    const humanBoard = this.#players.find(
      (player) => player.type === "human",
    ).gameboard;
    const computerBoard = this.#players.find(
      (player) => player.type === "computer"
    ).gameboard; 

    if (humanBoard.isAllSunk()) return "computer"; 
    else if (computerBoard.isAllSunk()) return "human"; 
    else return; 
  }
}

export { Controller };
