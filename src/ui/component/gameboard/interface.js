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
  boardDiv.classList.add("gameboard");

  gameboard.grid.forEach((column) => {
    const columnDiv = renderColumn(column);
    boardDiv.appendChild(columnDiv);
  });

  return boardDiv;
}

function renderHumanBoard(gameboard) {
  const humanBoardDiv = renderGrid(gameboard);
  humanBoardDiv.classList.add("human");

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

  return humanBoardDiv;
}

function renderComputerBoard(gameboard) {
  const computerBoardDiv = renderGrid(gameboard);
  computerBoardDiv.classList.add("computer");
  return computerBoardDiv;
}

export { renderHumanBoard, renderComputerBoard };
