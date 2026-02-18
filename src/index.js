import { Controller } from "./ui/controller/class.js"; 
import { renderGameArea } from "./ui/component/game-area.js/interface.js";
import "./style.css";

function main() {
  const appDiv = document.createElement("div"); 
  appDiv.classList.add("app"); 

  const controller = new Controller();
  controller.placeShips(); 
   
  const gameAreaDiv = renderGameArea(controller); 
  appDiv.appendChild(gameAreaDiv); 

  const body = document.querySelector("body"); 
  body.appendChild(appDiv); 
}

main(); 