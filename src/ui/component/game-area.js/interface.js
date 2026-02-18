import { renderBoard } from "../gameboard/interface";
import "./style.css";

function renderGameArea(controller) {
  const gameAreaDiv = document.createElement("div");
  gameAreaDiv.classList.add("game-area");

  controller.players.forEach((player) => {
    const boardDiv = renderBoard(player.gameboard);
    gameAreaDiv.appendChild(boardDiv);
  });

  return gameAreaDiv;
}

export { renderGameArea };
