import lists from "../../database/headerList";
import FullStackLogo from "../icons/fullstack.logo";
import GitHub from "../icons/github.logo";
import style from "./Footer.module.scss";

function Footer() {
    const odd = lists.map( (item , index) => {
        if( (index + 1) % 2 !== 0 ) {
            return (
                `
                    <a href='#${item.toLowerCase()}'>${item}</a>
                `
            )
        }
    }).join("");

    const even = lists.map( (item , index) => {
        if( (index + 1) % 2 == 0 ) {
            return (
                `
                    <a href='#${item.toLowerCase()}'>${item}</a>
                `
            )
        }
    }).join("");

    return (
    `
        <footer class="${style.footer}">
         <div class="container ${style.footer__wrapper}">
            <div class="${style.footer__top}">
                <div class="${style.footer__top__logo}">
                <div class="${style.footer__top__logo__wrapper}">
                    ${FullStackLogo()}
                    <span class="${style.footer__top__name}">
                        FULL
                        <span class="${style.footer__top__preName}">STACK</span>
                    </span>
                </div>
                    <h6 class="${style.footer__top__lists__title} ${style.footer__top__logo__name}">Full-Stack Developer</h6>
                    <p class="${style.footer__top__texts}">
                        Building digital products from frontend to 
                        <span>backend.<span>
                    </p>
                </div>
                <div class="${style.footer__top__lists}">
                    <h6 class="${style.footer__top__lists__title}">Explore</h6>
                    <div class="${style.footer__top__lists__wrapper}">
                        <nav>
                            ${odd}
                        </nav>
                        <nav>
                            ${even}
                        </nav>
                    </div>
                </div>
                <div class="${style.footer__top__socialMedia}">
                    <h6 class="${style.footer__top__lists__title}">
                        Connect
                    </h6>
                    <div class="${style.footer__top__socialMedia__wrapper}">
                        <a target="__blank" href="https://github.com/shoxzodev" class="${style.footer__top__socialMedia__app} ${style.footer__top__socialMedia__app__differ}">
                            ${GitHub()}
                        </a>

                        <button class="${style.footer__top__socialMedia__app}">
                            in
                        </button>
                        
                    </div>
                </div>
            </div>
            <div class="${style.footer__bottom}">
                <p class="${style.footer__bottom__title}">
                    © 2026 SD. All rights reserved.
                <p>
                <p class="${style.footer__bottom__title}">
                    Designed & Developed with passion.
                </p>
            </div>
            </div>
        </footer>
    `);
};

export default Footer;