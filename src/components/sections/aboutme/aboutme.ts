import CodeLogo from "../../icons/code.logo";
import DevicesLogo from "../../icons/devices.logo"
import LayerLogo from "../../icons/layer.logo"
import WorkflowLogo from "../../icons/workflow.logo"
import i18n from "../../../i18n/i18n"
import style from "./Aboutme.module.scss"

function AboutMe() {
    i18n.t.bind(i18n);
    const translate = async(language:string) => await i18n.changeLanguage(language);  
    translate(localStorage.getItem("lang") as string);

    return (`   
        <section class="${style.aboutme}" id="about">
          <div class="container ${style.aboutme__wrapper}">
            <div class="${style.aboutme__left}">
                <h3 class="${style.aboutme__title}">
                    ${i18n.t('section.aboutme.title')}
                </h3>

                <p id="aboutme__intro" class="${style.aboutme__details}"></p>

                <div class="${style.aboutme__skills}">
                    <div class="${style.aboutme__skills__detail}">
                            ${CodeLogo()}
                        <p>${i18n.t('section.aboutme.skills.full-stack')}</p>
                    </div>
                    <div class="${style.aboutme__skills__detail}">
                            ${LayerLogo()}
                    <p>${i18n.t('section.aboutme.skills.frontend&backend')}</p>
                    </div>
                    <div class="${style.aboutme__skills__detail}">
                        ${DevicesLogo()}
                        <p>${i18n.t('section.aboutme.skills.web&mobile')}</p>
                    </div>
                    <div class="${style.aboutme__skills__detail}">
                        ${WorkflowLogo()}
                        <p>${i18n.t('section.aboutme.skills.end-to-end')}</p>
                    </div>
                </div>
            </div>


            <div class="${style.aboutme__codeTablet}">
                <div class="${style.aboutme__codeTablet__header}">
                    <div class="${style.aboutme__codeTablet__header__left}">
                        <div class="${style.aboutme__codeTablet__header__circle}"></div>
                        <h3 class="${style.aboutme__codeTablet__header__title}">${i18n.t('section.aboutme.workspace')}</h3>
                    </div>
                    <h3 class="${style.aboutme__codeTablet__header__src}">~ / src</h3>
                </div>
                <div class="${style.aboutme__codeTablet__middle}">
                <div class="${style.aboutme__codeTablet__middle__extension}">
                    <div class="${style.aboutme__codeTablet__middle__extension__whitter}"></div>
                    <div class="${style.aboutme__codeTablet__middle__extensionName}">
                        <h3>TS</h3>
                        <p>workspace.ts</p>
                    </div>
                </div>
                    <ul class="${style.aboutme__codeTablet__middle__codebase}">
                        <li><span>1</span><p><span>type</span> Layer = <b>'frontend'</b> | <b>'backend'</b> </p></li>
                        <li><span>2</span><p><span>type</span> Stack = <span>Record</span>Layer, <span>readonly string</span>[ ]</p></li>
                        <li><span>3</span></li>
                        <li><span>4</span><p> // One stack. From interface to API.</p></li>
                        <li><span>5</span><p><span>export const</span> stack = {</p></li>
                        <li><span>6</span><p>frontend: [<b>'React'</b>,<b>'React Native'</b>],</p></li>
                        <li><span>7</span><p>backend: [<b>'NestJS'</b>,<b>'PostgreSQL'</b>],</p></li>
                        <li><span>8</span><p>}<span> as const</span> satisfies Stack</p></li>
                    </ul>
                </div>
                <div class="${style.aboutme__codeTablet__footer}">
                    <h3>${i18n.t('section.aboutme.codeExample')}</h3>
                    <p>TypeScript</p>
                </div>
            </div>
          </div>
        </section>    
    `)
}

export default AboutMe;