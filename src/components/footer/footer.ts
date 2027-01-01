import FullStackLogo from "../icons/fullstack.logo";
import GitHub from "../icons/github.logo";
import style from "./Footer.module.scss";
import i18n from "../../i18n/i18n"

function Footer() {
    i18n.t.bind(i18n);

    async function translate(lang:string) {
        await i18n.changeLanguage(lang)
    }

    translate(localStorage.getItem("lang") as string);

    const sectionLinks = i18n.t('sectionLinks' , {
        returnObjects:true
    }) as { title:string , link:string }[];

    const odd = sectionLinks.map( (item , index) => {
        if( (index + 1) % 2 !== 0 ) {
            return (
                `
                    <a href='#${item.link.toLowerCase()}'>${item.title}</a>
                `
            )
        }
    }).join("");

    const even = sectionLinks.map( (item , index) => {
        if( (index + 1) % 2 == 0 ) {
            return (
                `
                    <a href='#${item.link.toLowerCase()}'>${item.title}</a>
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
                    <h6 id="footer-title" class="${style.footer__top__lists__title} ${style.footer__top__logo__name}">${i18n.t('footer.title')}</h6>
                    <p id="footer-explanation" class="${style.footer__top__texts}">
                        ${i18n.t('footer.explanation.first')} 
                        <span>${i18n.t('footer.explanation.second')}<span>
                    </p>
                </div>
                <div class="${style.footer__top__lists}">
                    <h6 id="footer-explore" class="${style.footer__top__lists__title}">${i18n.t('footer.explore')}</h6>
                    <div id="footer-link" class="${style.footer__top__lists__wrapper}">
                        <nav>
                            ${odd}
                        </nav>
                        <nav>
                            ${even}
                        </nav>
                    </div>
                </div>
                <div class="${style.footer__top__socialMedia}">
                    <h6 id="footer-connect" class="${style.footer__top__lists__title}">
                        ${i18n.t('footer.connect')}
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
                <p id="footer-license-year" class="${style.footer__bottom__title}">
                    ${i18n.t('footer.license.year')}
                <p>
                <p id="footer-license-explanation" class="${style.footer__bottom__title}">
                   ${i18n.t('footer.license.explanation')}
                </p>
            </div>
            </div>
        </footer>
    `);
};

export default Footer;