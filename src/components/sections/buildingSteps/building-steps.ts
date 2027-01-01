import i18n from "../../../i18n/i18n"
import style from "./buildingSteps.module.scss";

function BuildingSteps() {
    i18n.t.bind(i18n);

    const translate = async(lang:string) => await i18n.changeLanguage(lang);
    translate(localStorage.getItem("lang") as string);

    const steps:any = i18n.t('section.buildingSteps.steps' , {returnObjects:true});

    const stepList = steps.map((item:any) => {
        return (`
        <div class="${style.buildingSteps__details}">
            <div class="${style.buildingSteps__details__icon}">
                ${item.icon}
            </div>
            <div class="${style.buildingSteps__details__explaining}">
                <b>
                    ${item.step.toUpperCase()}
                </b>
                <h5>
                    ${item.title}
                </h5>
                <p>
                    ${item.details}
                </p>
            </div>
        </div>    
        `)
    }).join("");

    return (`
        <section class="${style.buildingSteps}">
            <div class="container">
                <h5 class="${style.buildingSteps__title}">
                    ${i18n.t('section.buildingSteps.title')}
                </h5>
                <div class="${style.buildingSteps__wrapper}">
                    <div class="${style.buildingSteps__wrapper__topChild}">
                        ${stepList}
                    </div>
                    <div class="${style.buildingSteps__wrapper__bottomChild}"></div>
                </div>
            </div>
        </section>
        
    `)
}

export default BuildingSteps;