import Header from "../components/headers/header";
import Footer from "../components/footer/footer";
import Introduction from "../components/sections/introduction/introduction";
import AboutMe from "../components/sections/aboutme/aboutme";
import Technologies from "../components/sections/technologies/technologies";
import Projects from "../components/sections/projects/projects";
import Modal from "../components/modal/moda";
import BuildingSteps from "../components/sections/buildingSteps/building-steps";
import Experience from "../components/sections/experience/experience";
import Contact from "../components/sections/contact/contact";

function App() {
    return (`
        ${Header()}
        ${Introduction()}  
        ${AboutMe()}
        ${Technologies()}
        ${Projects()}
        ${Experience()}
        ${BuildingSteps()}
        ${Contact()}
        ${Footer()}
        ${Modal()}
    `);
}

export default App;