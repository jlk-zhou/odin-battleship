/* eslint-disable no-undef */
import { Controller } from "./class";

describe("The game controller module", () => {
  test("Game controller class exists", () => {
    expect(Controller).toBeDefined();
  });

  test("Game controller creates human and bot players", () => {
    const controller = new Controller();
    const players = controller.players;
    const human = players.find((player) => player.type === "human");
    const computer = players.find((player) => player.type === "computer");

    expect(human).toBeDefined();
    expect(computer).toBeDefined();
  });

  test("Controller populates gameboards with ships when game starts", () => {
    const controller = new Controller();
    controller.startGame();

    const humanShips = controller.players
      .find((player) => player.type === "human")
      .gameboard.ships.map((ship) => ship.name);

    const computerShips = controller.players
      .find((player) => player.type === "computer")
      .gameboard.ships.map((ship) => ship.name);

    expect(humanShips.length).toBe(5);
    expect(computerShips.length).toBe(5);
  });

  test("Each player has 5 unique ships when game starts", () => {
    const controller = new Controller();
    controller.startGame();

    const humanShips = controller.players
      .find((player) => player.type === "human")
      .gameboard.ships.map((ship) => ship.name);

    const computerShips = controller.players
      .find((player) => player.type === "computer")
      .gameboard.ships.map((ship) => ship.name);

    const shipNames = [
      "carrier",
      "battleship",
      "cruiser",
      "submarine",
      "destroyer",
    ];

    shipNames.forEach((shipName) => {
      expect(humanShips.includes(shipName)).toBe(true);
      expect(computerShips.includes(shipName)).toBe(true);
    });
  });

  test("Controller marks ships' direction in ship object", () => {
    const controller = new Controller();
    controller.startGame();

    const humanShips = controller.players.find(
      (player) => player.type === "human",
    ).gameboard.ships;

    humanShips.forEach((ship) => {
      expect(ship.direction).toBeDefined();
    });
  });
});
