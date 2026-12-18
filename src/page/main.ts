import "../styles/main.scss";
import Header from "../components/headers/header";
import Footer from "../components/footer/footer";
import headerFeature from "../components/headers/header.feature";
import Introduction from "../components/sections/introduction/introduction";
import AboutMe from "../components/sections/aboutme/aboutme";
import aboutMe from "../components/sections/aboutme/aboutme.feature";
import Technologies from "../components/sections/technologies/technologies";

const root = document.getElementById("root") as HTMLDivElement ;

// loading the icon effect and rendering the components:
document.addEventListener("DOMContentLoaded" , () => {
    root.classList.add("root-flexible")
    root.innerHTML = '<img id="logo" src="./src/assets/img/full-stack.png" alt="icon">';

    const logo = document.getElementById("logo") as HTMLImageElement;
    logo.onanimationend = () => {        
        root.classList.remove("root-flexible")
        root.innerHTML = (`
            ${Header()}
            ${Introduction()}  
            ${AboutMe()}
            ${Technologies()}
            ${Footer()}
        `);

        // all features:
        headerFeature();
        aboutMe.aboutMe();

        // auto hashing

        // const hashing = location.hash;
        window.location.hash = "#home";

        const headerAnchor = document.querySelector('[data-href="home"]');
        headerAnchor?.classList.add("active__list");
    };
});