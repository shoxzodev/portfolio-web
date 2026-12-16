import DevicesLogo from "../../icons/devices.logo";
import WorkflowLogo from "../../icons/workflow.logo";
import style from "./Aboutme.module.scss";

function AboutMe() {
    return (`
        <section class="${style.aboutme}">
          <div class="container ${style.aboutme__wrapper}">
            <div class="${style.aboutme__left}">
                <h3 class="${style.aboutme__title}">
                    A Little About Me
                </h3>

                <p class="${style.aboutme__details}">
                    I'm a Full-Stack Developer passionate about building modern,<br> 
                    scalable and user-focused applications. I work across the entire<br> 
                    development lifecycle, from responsive interfaces to secure APIs<br> 
                    and database management. I enjoy solving complex problems<br> 
                    and turning ideas into real software.
                </p>

                <div class="${style.aboutme__skills}">
                    <div class="${style.aboutme__skills__detail}">
                        <i class="bi bi-code-slash ${style.aboutme__icons}"></i>
                        <p>Full-Stack Development</p>
                    </div>
                    <div class="${style.aboutme__skills__detail}">
                        <span class="material-symbols-outlined ${style.aboutme__icons}">stacks</span>
                    <p>Full-Stack Development</p>
                    </div>
                    <div class="${style.aboutme__skills__detail}">
                        ${DevicesLogo()}
                        <p>Full-Stack Development</p>
                    </div>
                    <div class="${style.aboutme__skills__detail}">
                        ${WorkflowLogo()}
                        <p>Full-Stack Development</p>
                    </div>
                </div>
            </div>


            <div class="${style.aboutme__codeTablet}">
                <div class="${style.aboutme__codeTablet__header}">
                    <div class="${style.aboutme__codeTablet__header__left}">
                        <div class="${style.aboutme__codeTablet__header__circle}"></div>
                        <h3 class="${style.aboutme__codeTablet__header__title}">DEVELOPER WORKSPACE</h3>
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
                    <h3>Code example</h3>
                    <p>TypeScript</p>
                </div>
            </div>
          </div>
        </section>    
    `)
}

export default AboutMe;