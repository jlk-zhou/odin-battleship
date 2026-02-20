import { Player } from "../../class/player/class.js";
import { Ship } from "../../class/ship/class.js";
import { refreshGameArea } from "../component/game-area/interface.js";
import { Gameboard } from "../../class/gameboard/class.js";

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

  generateRandomMap() {
    const gameboard = new Gameboard();

    const shipMap = [];
    const ships = [
      "carrier",
      "battleship",
      "cruiser",
      "submarine",
      "destroyer",
    ];

    for (const ship of ships) {
      const shipObject = new Ship(ship);
      let coordinate, vertically;
      while (true) {
        coordinate = [
          Math.floor(Math.random() * 10),
          Math.floor(Math.random() * 10),
        ];
        vertically = Math.floor(Math.random() * 2);

        if (gameboard.isLegal(shipObject, coordinate, vertically)) {
          gameboard.placeShip(shipObject, coordinate, vertically);
          const mapObject = {
            name: ship,
            coordinate: coordinate,
            vertically: vertically,
          };
          shipMap.push(mapObject);
          break;
        }
      }
    }

    return shipMap;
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

    const humanShipMap = this.generateRandomMap();

    const computerShipMap = this.generateRandomMap(); 
    console.log(computerShipMap); 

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
      (player) => player.type === "computer",
    ).gameboard;

    if (humanBoard.isAllSunk()) return "computer";
    else if (computerBoard.isAllSunk()) return "human";
    else return;
  }
}

export { Controller };
