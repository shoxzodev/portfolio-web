import i18n from "../../../i18n/i18n"

import style from "./experience.module.scss";

function Experience() {
    i18n.t.bind(i18n);
    const lan = localStorage.getItem("lang") as string;
    const translate = async (language:string) => await i18n.changeLanguage(language);
    translate(lan);


    const carrerList:any = i18n.t('section.experience.carrerList' , { returnObjects:true });
    const carrerListItems = carrerList.map((item:any) => {
        return (`
            <div class="${style.experience__right__career}">
                        <div class="${style.experience__right__career__header}">
                            <b class="${style.experience__right__career__name}">${item.name}</b>
                            <div class="${style.experience__right__career__duration}">
                                ${item.duration}
                            </div>
                        </div>
                        <h5 class="${style.experience__right__career__title}">
                                ${item.title}
                        </h5>
                        <b class="${style.experience__right__career__justified}">
                                ${item.justification}
                        </b>
                        <p class="${style.experience__right__career__intro}">
                            ${item.intro}    
                        </p>
                        <div class="${style.experience__right__career__status}">
                            <div class="${item.status ? style.experience__right__career__status__bar__active : style.experience__right__career__status__bar__inactive}"></div>    
                            <p class="${item.status ? style.experience__right__career__status__title__active : style.experience__right__career__status__title__inactive}">
                                ${item.status ? lan == "en" ?  "Completed" : "Закончено" :  lan == "en" ? "In progress" : "В прогрессе"}
                            </p>
                        </div>
                        
                        <div class="${style.experience__right__career__line}">
                            <div class="${style.experience__right__career__line__wrapper}">
                                <div class="${style.experience__right__career__line__circle}"></div>
                            </div>
                        </div>
                    </div>
        `);
    }).join("");

    
    return (`
        <section class="${style.experience}" id="experience">
            <div class="container ${style.experience__wrapper}">
                <div class="${style.experience__left}">
                    <h5 class="${style.experience__left__title}">
                        ${i18n.t('section.experience.title')}
                    </h5>
                    <p class="${style.experience__left__intro}">
                        ${i18n.t('section.experience.explanation')}
                    </p>
                    <p class="${style.experience__left__instruction}">
                        ${i18n.t('section.experience.preview')}
                    </p>
                </div>
                <div class="${style.experience__right}">
                    ${carrerListItems}
                </div>
            </div>
        </section>    
    `)
}

export default Experience;