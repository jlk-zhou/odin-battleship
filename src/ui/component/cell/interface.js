import "./style.css"; 

function renderCell(cell) {
  const cellDiv = document.createElement("div");
  cellDiv.classList.add("cell"); 

  if (cell.shipHead) {
    cellDiv.classList.add("ship-head"); 
  }; 
  cellDiv.dataset.x = cell.coordinate[0]; 
  cellDiv.dataset.y = cell.coordinate[1]; 
  if (cell.ship) {
    cellDiv.dataset.ship = cell.ship.name; 
  }
  if (cell.shot) {
    cellDiv.dataset.shot = cell.shot; 
  }

  return cellDiv; 
}

export { renderCell };
