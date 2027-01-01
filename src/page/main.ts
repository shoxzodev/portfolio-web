import "../styles/main.scss";
import headerFeature from "../components/headers/header.feature";
import aboutMe from "../components/sections/aboutme/aboutme.feature";
import projectFeature from "../components/sections/projects/projects.feature";
import contactFeature from "../components/sections/contact/contact.feature";
import modalEntrance from "../components/modal/entrance/entrance"
import App from "./App";
import introductionFeature from "../components/sections/introduction/introduction.feature";

const root = document.getElementById("root") as HTMLDivElement ;

// loading the icon effect and rendering the components:
document.addEventListener("DOMContentLoaded" , async() => {
    root.classList.add("root-flexible")
    root.innerHTML = modalEntrance();

    const logo = document.getElementById("logo") as HTMLImageElement;
    logo.onanimationend = () => {

        root.classList.remove("root-flexible")
        root.innerHTML =`${App()}`;

        // all features:
        headerFeature();
        aboutMe.aboutMe();
        projectFeature();
        contactFeature();
        introductionFeature();

        window.location.hash = "#home";

        const headerAnchor = document.querySelector('[data-href="home"]');
        headerAnchor?.classList.add("active__list");
        
        window.onstorage = () =>
            window.location.reload();
    };
});