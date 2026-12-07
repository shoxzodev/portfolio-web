import "../styles/main.scss";
import Header from "../components/headers/header";

const root = document.getElementById("root") as HTMLDivElement ;

document.addEventListener("DOMContentLoaded" , () => {
    root.classList.add("root-flexible")
    root.innerHTML = '<img id="logo" src="./src/assets/img/full-stack.png">';

    const logo = document.getElementById("logo") as HTMLImageElement;
    logo.onanimationend = () => {
        root.classList.remove("root-flexible")
        root.innerHTML = (`
            ${Header()}
            
        `) 
    };
});