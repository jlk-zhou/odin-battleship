import "./style.css"; 

function renderCell(cell) {
  const cellDiv = document.createElement("div");
  cellDiv.classList.add("cell"); 

  cellDiv.dataset.head = cell.shipHead; 
  cellDiv.dataset.x = cell.coordinate[0]; 
  cellDiv.dataset.y = cell.coordinate[1]; 

  return cellDiv; 
}

export { renderCell };
