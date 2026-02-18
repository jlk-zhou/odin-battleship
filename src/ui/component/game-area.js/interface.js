import { renderHumanBoard, renderComputerBoard } from "../gameboard/interface";
import "./style.css";

function renderGameArea(controller) {
  const gameAreaDiv = document.createElement("div");
  gameAreaDiv.classList.add("game-area");

  const humanBoard = controller.players.find(player => player.type === "human").gameboard; 
  const computerBoard = controller.players.find(player => player.type === "computer").gameboard; 

  const humanBoardDiv = renderHumanBoard(humanBoard); 
  const computerBoardDiv = renderComputerBoard(computerBoard); 

  gameAreaDiv.appendChild(humanBoardDiv); 
  gameAreaDiv.appendChild(computerBoardDiv); 

  return gameAreaDiv;
}

export { renderGameArea };
