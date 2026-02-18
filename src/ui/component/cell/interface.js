import "./style.css"; 

function renderCell(cell) {
  const cellDiv = document.createElement("div");
  cellDiv.classList.add("cell");

  return cellDiv; 
}

export { renderCell };
