import style from "./introduction.module.scss"
import GitHub from "../../icons/github.logo"
import i18n from "../../../i18n/i18n"
import portfolio from "../../../assets/img/portfolio.png"

function Introduction() {
    i18n.t.bind(i18n);

    const translate = async (language:string) => await i18n.changeLanguage(language);
    translate(localStorage.getItem("lang") as string);

    return ( 
        `
            <section class="${style.introduction}" id="home">
             <div class="container">
               <button class="${style.introduction__btn}">
                <div class="${style.introduction__btn__title__square}"></div>
                <h2 class="${style.introduction__btn__title}">${i18n.t('section.intro.available').toUpperCase()}</h2>
               </button>

               <div class="${style.introduction__wrapper}">
                <div>
                    <h2 class="${style.introduction__title}">
                        <p>
                            ${i18n.t('section.intro.title.first')}
                        <p>
                        <p>
                            ${i18n.t('section.intro.title.second')} <span class="${style.introduction__title__left}">
                                ${i18n.t('section.intro.title.third')}
                            </span>
                        </p>
                        <p class="${style.introduction__title__left}">
                            ${i18n.t('section.intro.title.fourth')}
                        </p>
                    </h2>
                    <div class="${style.introduction__proffession}">
                        <div class="${style.introduction__proffession__line}"></div>
                        <p class="${style.introduction__proffession__title}">${i18n.t('section.intro.proffession')}</p>
                    </div>
                    <div class="${style.introduction__details}">
                        <p>
                            ${i18n.t('section.intro.isDone.first')}
                        </p>
                        <p>
                            ${i18n.t('section.intro.isDone.second')}
                        </p>
                    </div>
                    <div class="${style.introduction__hooks}">
                        <a href="#projects" id="intro-videoProjects" class="${style.introduction__project__hook}">
                            <span>
                                ${i18n.t('section.intro.viewProjects')}
                            </span>
                            <i class="bi bi-arrow-right ${style.introduction__arrow}"></i>
                        </a>
                        <a href="#contact" id="intro-contact" class="${style.introduction__contact__hook}">
                            <span class="material-symbols-outlined ${style.introduction__contact__hook__icon}">mail</span>
    
                            <span>
                                ${i18n.t('section.intro.contact')}
                            </span>
                        </a>
                    </div>

                    <div class="${style.introduction__socials}">
                        <p class="${style.introduction__socials__title}">
                            ${i18n.t('section.intro.find')}
                        <p>
                        <div class="${style.introduction__socials__wrapper}">
                            <a href="https://github.com/shoxzodev" target="_blank" class="${style.introduction__socials__app}">
                                ${GitHub()}
                            </a>
                            <button class="${style.introduction__socials__app}">
                                in
                            </button>
                        </div>
                    </div>
                </div>
                <div class="${style.introduction__left}">
                    <img id="portfolio-img" class="${style.introduction__img}" src="${portfolio}" />
                </div>
               </div>
               </div>
            </section>
        `
    )
}

export default Introduction;