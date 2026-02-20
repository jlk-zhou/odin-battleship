import { Controller } from "./ui/controller/class.js"; 
import { renderApp } from "./ui/component/game-area/interface.js"; 
import "./style/reset.css"; 
import "./style/color.css";
import "./style/style.css"; 

function main() {
  const controller = new Controller();
  controller.placeShips(); 
   
  const appDiv = renderApp(controller); 

  const body = document.querySelector("body"); 
  body.appendChild(appDiv); 
}

main(); 