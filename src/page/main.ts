import "../styles/main.scss";
import Header from "../components/headers/header";
import Footer from "../components/footer/footer";
import headerFeature from "../components/headers/header.feature";

const root = document.getElementById("root") as HTMLDivElement ;


// loading the icon effect and rendering the components:
document.addEventListener("DOMContentLoaded" , () => {
    root.classList.add("root-flexible")
    root.innerHTML = '<img id="logo" src="./src/assets/img/full-stack.png">';

    const logo = document.getElementById("logo") as HTMLImageElement;
    logo.onanimationend = () => {
        root.classList.remove("root-flexible")
        root.innerHTML = (`
            ${Header()}
            ${Footer()}  
        `);

        // all features:
        headerFeature();
    };
});