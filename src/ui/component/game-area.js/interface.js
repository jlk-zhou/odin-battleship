import { renderHumanBoard, renderComputerBoard } from "../gameboard/interface";
import "./style.css"; 

function renderStartGameButton() {
  const startGameButton = document.createElement("button"); 
  startGameButton.classList.add("start-game"); 
  startGameButton.textContent = "Start Game"; 
  return startGameButton; 
}

function renderPSA(controller) {
  const PSADiv = document.createElement("div"); 
  PSADiv.classList.add("psa"); 
  const PSAMessage = document.createElement("p"); 
  PSAMessage.classList.add("psa-message"); 

  if (controller.gameState === "before") {
    PSAMessage.textContent = "Place your ships. "; 
  }

  PSADiv.appendChild(PSAMessage); 

  return PSADiv; 
}

function renderGameArea(controller) {
  const gameAreaDiv = document.createElement("div");
  gameAreaDiv.classList.add("game-area");

  const PSADiv = renderPSA(controller); 
  gameAreaDiv.appendChild(PSADiv); 

  const humanBoard = controller.players.find(player => player.type === "human").gameboard; 
  const computerBoard = controller.players.find(player => player.type === "computer").gameboard; 

  const humanBoardDiv = renderHumanBoard(humanBoard); 
  const computerBoardDiv = renderComputerBoard(computerBoard); 

  const gameboardsDiv = document.createElement("div"); 
  gameboardsDiv.classList.add("gameboards"); 
  gameboardsDiv.appendChild(humanBoardDiv); 
  gameboardsDiv.appendChild(computerBoardDiv); 
  gameAreaDiv.appendChild(gameboardsDiv); 

  const startGameButton = renderStartGameButton(); 
  gameAreaDiv.appendChild(startGameButton); 

  return gameAreaDiv;
}

export { renderGameArea };
