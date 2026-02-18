import { renderBoard, renderShips } from "../gameboard/interface";
import "./style.css";

function renderGameArea(controller) {
  const gameAreaDiv = document.createElement("div");
  gameAreaDiv.classList.add("game-area");

  controller.players.forEach((player) => {
    const boardDiv = renderBoard(player.gameboard);
    boardDiv.classList.add(player.type); 

    if (player.type === "human") {
      const humanBoardDiv = renderShips(boardDiv, player.gameboard);
      gameAreaDiv.appendChild(humanBoardDiv);
    } else {
      gameAreaDiv.appendChild(boardDiv);
    }

  });

  return gameAreaDiv;
}

export { renderGameArea };
