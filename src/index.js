import { Controller } from "./ui/controller/class.js"; 
import { renderApp } from "./ui/component/game-area/interface.js"; 
import "./style.css";

function main() {
  const controller = new Controller();
  controller.placeShips(); 
   
  const appDiv = renderApp(controller); 

  const body = document.querySelector("body"); 
  body.appendChild(appDiv); 
}

main(); 