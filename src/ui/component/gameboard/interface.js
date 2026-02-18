import { renderCell } from "../cell/interface";
import "./style.css";

function renderColumn(column) {
  const columnDiv = document.createElement("div");
  columnDiv.classList.add("column");

  column.forEach((cell) => {
    const cellDiv = renderCell(cell);
    columnDiv.appendChild(cellDiv);
  });

  return columnDiv;
}

function renderGrid(gameboard) {
  const boardDiv = document.createElement("div");
  boardDiv.classList.add("grid");

  gameboard.grid.forEach((column) => {
    const columnDiv = renderColumn(column);
    boardDiv.appendChild(columnDiv);
  });

  return boardDiv;
}

function renderHumanBoard(gameboard) {
  const humanBoardDiv = document.createElement("div"); 
  humanBoardDiv.classList.add("gameboard", "human");

  const grid = renderGrid(gameboard); 
  humanBoardDiv.appendChild(grid); 

  // One can view one's own ship position
  gameboard.grid.forEach((column) => {
    column.forEach((cell) => {
      if (cell.shipHead === true) {
        const headCell = humanBoardDiv.querySelector(
          `.cell[data-x="${cell.coordinate[0]}"][data-y="${cell.coordinate[1]}"]`,
        );

        const shipDiv = document.createElement("div");
        shipDiv.classList.add("ship");
        if (cell.ship.direction === "horizontal") {
          shipDiv.style.width = `${cell.ship.length * 2}em`;
          shipDiv.style.height = "2em";
        } else if (cell.ship.direction === "vertical") {
          shipDiv.style.width = "2em";
          shipDiv.style.height = `${cell.ship.length * 2}em`;
        }

        headCell.appendChild(shipDiv);
      }
    });
  });
  
  const humanBoardTitle = document.createElement("p"); 
  humanBoardTitle.classList.add("board-title"); 
  humanBoardTitle.textContent = "Your Board"; 
  humanBoardDiv.appendChild(humanBoardTitle); 

  return humanBoardDiv;
}

function renderComputerBoard(gameboard) {
  const computerBoardDiv = document.createElement("div"); 
  computerBoardDiv.classList.add("computer");

  const grid = renderGrid(gameboard);
  computerBoardDiv.appendChild(grid); 
  
  const computerBoardTitle = document.createElement("p"); 
  computerBoardTitle.classList.add("board-title"); 
  computerBoardTitle.textContent = "Opponent's Board"; 
  computerBoardDiv.appendChild(computerBoardTitle); 

  return computerBoardDiv;
}

export { renderHumanBoard, renderComputerBoard };
