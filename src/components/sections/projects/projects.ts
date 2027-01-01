import i18n from "../../../i18n/i18n"
import style from "./projects.module.scss"
import najotAdminPanel from "../../../assets/img/najot-admin-panel.png"

function Projects() {

i18n.t.bind(i18n);
const translate = async (language:string) => await i18n.changeLanguage(language); 
translate(localStorage.getItem("lang") as string);

const projectDetails:any = i18n.t('section.projects.project.keyfeatures' , { returnObjects:true});

const NajotEduUsedTechnologies = ["React" , "JavaScript" , "TypesScript" , "NestJs" , "PostgreSQL" , "Redis" ];

const TechnologyList = NajotEduUsedTechnologies.map(item => {
    return (`
        <div>
            ${item}
        </div>
    `)
}).join("");

const objectDetails = projectDetails.reduce((acc:any , item:string , index:number) => {
        if((index + 1) % 2 == 0)
            acc.even.push(item);
        else
            acc.odd.push(item);

        return acc

} , { odd:[] , even:[] });

const oddList = objectDetails.odd.map((item:string) => {
    return (`
        <p>    
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#1A6FD6" d="M5.9 12.6 C6.3 12.1 7.1 12.2 7.5 12.8 L9.5 15.7 C11.9 12 14.9 8 18.0 4.9 C18.5 4.4 19.3 4.7 19.2 5.4 C19.1 5.9 18.6 6.5 18.1 7.1 C15.3 10.5 12.7 14.4 10.5 18.1 C10.2 18.6 9.5 18.7 9.1 18.2 L5.8 13.6 C5.6 13.3 5.7 12.9 5.9 12.6 Z"/>
            </svg>
            <span>${item}</span>
        </p>
    `)
}).join("");

const evenList = objectDetails.even.map((item:string) => {
    return (`
        <p>    
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24">
                <path fill="#1A6FD6" d="M5.9 12.6 C6.3 12.1 7.1 12.2 7.5 12.8 L9.5 15.7 C11.9 12 14.9 8 18.0 4.9 C18.5 4.4 19.3 4.7 19.2 5.4 C19.1 5.9 18.6 6.5 18.1 7.1 C15.3 10.5 12.7 14.4 10.5 18.1 C10.2 18.6 9.5 18.7 9.1 18.2 L5.8 13.6 C5.6 13.3 5.7 12.9 5.9 12.6 Z"/>
            </svg>
            <span>${item}</span>
        </p>
    `)
}).join("");



    return (
        `
            <section class="${style.section}" id="projects">
                <div class="container">
                    <h4 class="${style.section__title}">${i18n.t('section.projects.title')}</h4>
                    <p class="${style.section__description}">${i18n.t('section.projects.description')}</p>
                    <div class="${style.section__wrapper}">
                        <div class="${style.section__left}">
                            <img src="${najotAdminPanel}"  alt="project picture"/>
                            <p>
                                ${i18n.t('section.projects.project.preview')}
                            </p>
                            <button id="project-najotedu"> 
                                <span>
                                    ${i18n.t('section.projects.project.fullView')}
                                </span>
                                <i class="bi bi-arrow-up-right"></i>
                            </button>
                        </div>

                        <div class="${style.section__right}">
                            <p class="${style.section__right__preTitle}">
                                ${i18n.t('section.projects.project.label')}
                            </p>
                            <h4 class="${style.section__right__title}">
                                ${i18n.t('section.projects.project.title')}
                            </h4>
                            <p class="${style.section__right__afterTitle}">
                                ${i18n.t('section.projects.project.category')}
                            </p>
                            <p class="${style.section__right__description}">
                               ${i18n.t('section.projects.project.overview')}
                            </p>

                            <nav class="${style.section__right__projectDetails}">
                                <div>
                                    ${oddList}
                                </div>
                                <div>
                                    ${evenList}
                                </div>
                            </nav>

                            <nav class="${style.section__right__technologies__wrapper}">
                                ${TechnologyList}
                            </nav>

                            <div class="${style.section__right__links}">
                                
                                <a href="https://najot-eduaction.vercel.app/" target="_blank">
                                    <span>GitHub</span>
                                    <i class="bi bi-arrow-up-right"></i>
                                </a>
                                
                                <a href="https://github.com/shoxzodev/najot-eduaction.git" target="_blank">
                                    <span>Live Demo</span>
                                    <i class="bi bi-arrow-up-right"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        `
    )
};

export default Projects;