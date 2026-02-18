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

function renderBoard(gameboard) {
  const boardDiv = document.createElement("div");
  boardDiv.classList.add("gameboard");

  gameboard.grid.forEach((column) => {
    const columnDiv = renderColumn(column);
    boardDiv.appendChild(columnDiv);
  });

  return boardDiv;
}

export { renderBoard };
