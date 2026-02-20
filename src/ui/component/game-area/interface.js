import { renderHumanBoard, renderComputerBoard } from "../gameboard/interface";
import { Controller } from "../../controller/class";
import "./style.css";

function renderPSA(controller) {
  const PSADiv = document.createElement("div");
  PSADiv.classList.add("psa");
  const PSAMessage = document.createElement("p");
  PSAMessage.classList.add("psa-message");

  switch (controller.gameState) {
    case "before":
      PSAMessage.textContent = "Place your ships. ";
      break;
    case "during": {
      let message;
      if (controller.activePlayer === "human") {
        message = "It's your turn. ";
      } else if (controller.activePlayer === "computer") {
        message = "Computer thinking... ";
      }
      PSAMessage.textContent = message;
      break;
    }
    case "end": {
      let message;
      if (controller.winner === "human") {
        message = "You win!";
      } else if (controller.winner === "computer") {
        message = "Computer wins!";
      }
      PSAMessage.textContent = message;
      break;
    }
  }

  PSADiv.appendChild(PSAMessage);

  return PSADiv;
}

function renderStartGameButton(controller) {
  const startGameButton = document.createElement("button");
  startGameButton.classList.add("start-game");

  // Start game button shows/hides and changes text content
  // depending on game states
  switch (controller.gameState) {
    case "before":
      startGameButton.textContent = "Start Game";
      startGameButton.style.display = "block";
      startGameButton.addEventListener("click", () => {
        controller.startGame();
        refreshGameArea(controller);
      });
      break;
    default:
      startGameButton.textContent = "New Game";
      startGameButton.style.display = "block";
      startGameButton.addEventListener("click", () => {
        const newGame = new Controller();
        newGame.placeShips();
        refreshGameArea(newGame);
      });
  }

  return startGameButton;
}

function renderGameBoards(controller) {
  // Human gameboard
  const humanBoard = controller.players.find(
    (player) => player.type === "human",
  ).gameboard;
  const humanBoardDiv = renderHumanBoard(humanBoard);

  // Computer gameboard
  const computerBoard = controller.players.find(
    (player) => player.type === "computer",
  ).gameboard;
  const computerBoardDiv = renderComputerBoard(computerBoard);

  if (controller.activePlayer === "human") {
    const computerGrid = computerBoardDiv
      .querySelector(".grid");
      computerGrid.classList.add("active"); 
      computerGrid.addEventListener("click", (event) => {
        controller.humanMove([event.target.dataset.x, event.target.dataset.y]);
        refreshGameArea(controller);
      });
  }

  // Append both gameboards
  const gameboardsDiv = document.createElement("div");
  gameboardsDiv.classList.add("gameboards");
  gameboardsDiv.appendChild(humanBoardDiv);
  gameboardsDiv.appendChild(computerBoardDiv);

  return gameboardsDiv;
}

function renderGameArea(controller) {
  // Wrapper
  const gameAreaDiv = document.createElement("div");
  gameAreaDiv.classList.add("game-area");

  // PSA; in-game announcements
  const PSADiv = renderPSA(controller);
  gameAreaDiv.appendChild(PSADiv);

  // Gameboards
  const gameboardsDiv = renderGameBoards(controller);
  gameAreaDiv.appendChild(gameboardsDiv);

  // Start game button
  const startGameButton = renderStartGameButton(controller);
  gameAreaDiv.appendChild(startGameButton);

  return gameAreaDiv;
}

// Wrapper for refreshing game area
function renderApp(controller) {
  const appDiv = document.createElement("div");
  appDiv.classList.add("app");

  const gameAreaDiv = renderGameArea(controller);
  appDiv.appendChild(gameAreaDiv);

  return appDiv;
}

function refreshGameArea(controller) {
  const appDiv = document.querySelector(".app");
  appDiv.textContent = "";

  const gameAreaDiv = renderGameArea(controller);
  appDiv.appendChild(gameAreaDiv);
}

export { renderApp, refreshGameArea };
