import style from "./introduction.module.scss";
import GitHub from "../../icons/github.logo";

function Introduction() {
    return ( 
        `
            <section class="${style.introduction}" id="home">
             <div class="container">
               <button class="${style.introduction__btn}">
                <div class="${style.introduction__btn__title__square}"></div>
                <h2 class="${style.introduction__btn__title}">AVAILABLE FOR OPPORTUNITIES</h2>
               </button>

               <div class="${style.introduction__wrapper}">
                <div>
                    <h2 class="${style.introduction__title}">
                        <p>
                            Building Digital
                        <p>
                        <p>
                            Products <span class="${style.introduction__title__left}">From</span>
                        </p>
                        <p class="${style.introduction__title__left}">
                            Frontend to Backend.
                        </p>
                    </h2>
                    <div class="${style.introduction__proffession}">
                        <div class="${style.introduction__proffession__line}"></div>
                        <p class="${style.introduction__proffession__title}">Full-Stack Developer.</p>
                    </div>
                    <div class="${style.introduction__details}">
                        <p>
                             I build scalable web applications, intuitive user
                        </p>
                        <p>
                            interfaces, and reliable backend systems.
                        </p>
                    </div>
                    <div class="${style.introduction__hooks}">
                        <a href="#projects" class="${style.introduction__project__hook}">
                            <span>
                                View My Projects
                            </span>
                            <i class="bi bi-arrow-right ${style.introduction__arrow}"></i>
                        </a>
                        <a href="#contact" class="${style.introduction__contact__hook}">
                            <span class="material-symbols-outlined ${style.introduction__contact__hook__icon}">mail</span>
    
                            <span>
                                Contact Me
                            </span>
                        </a>
                    </div>

                    <div class="${style.introduction__socials}">
                        <p class="${style.introduction__socials__title}">
                           FIND ME ON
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
                    <img id="portfolio-img" class="${style.introduction__img}" src="./src/assets/img/portfolio.png" />
                </div>
               </div>
               </div>
            </section>
        `
    )
}

export default Introduction;