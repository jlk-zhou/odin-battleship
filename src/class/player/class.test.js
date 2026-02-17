/* eslint-disable no-undef */
import { Player } from "./class.js";
import { Gameboard } from "../gameboard/class.js";

describe("The player class", () => {
  test("Player class exists", () => {
    expect(Player).toBeDefined();
  });

  test("Can initialize the human player", () => {
    const human = new Player("human");
    expect(human.type).toBe("human");
  });

  test("Can initialize the computer player", () => {
    const computer = new Player("computer");
    expect(computer.type).toBe("computer");
  });

  test("Human player has their own gameboard", () => {
    const human = new Player("human");
    expect(human.gameboard).toBeInstanceOf(Gameboard);
  });

  test("Computer player has its own gameboard", () => {
    const computer = new Player("computer");
    expect(computer.gameboard).toBeInstanceOf(Gameboard);
  });
});
