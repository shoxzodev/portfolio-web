import FullStackLogo from "../icons/fullstack.logo"
import i18n from "../../i18n/i18n"
import style from "./Header.module.scss"

function Header() {
    i18n.t.bind(i18n);

    async function changeLanguage(lang:string) {
        await i18n.changeLanguage(lang)
    }

    changeLanguage(localStorage.getItem("lang") as string);
    
    const sectionLinks = i18n.t('sectionLinks' , {
        returnObjects:true
    }) as { title:string , link:string }[];

    const render = sectionLinks.map( item => {
        return (
            `
                <a class="${style.header__list__items} nav__lists" data-href="${item.link.toLowerCase()}" href="#${item.link.toLowerCase()}">${item.title}</a>
            `
        )
    }).join("");

    return (
        `
            <header class="${style.header}">
              <div class="${style.header__position} container">
                <div class="${style.header__logo}">
                    ${FullStackLogo()}
                
                    <span class="${style.header__logo__name}">
                        FULL
                        <span class="${style.header__logo__preName}">STACK</span>
                    </span>
                </div>
                
                <div>
                    <nav id="header-nav" class="${style.header__list}">
                        ${render}
                    </nav>
                </div>
                
                <div class="${style.header__contact}">
                    
                    <select id="select-language" class="${style.header__langSelect}" name="" id="">
                        <option value="en">EN</option>
                        <option value="ru">RU</option>
                    </select>   


                    <a href="#contact" id="getInTouchBtn" class="${style.header__getInTouchBtn}">
                        <span class="${style.header__getInTouchBtn__title}">
                            ${ i18n.t('getInTouch') } 
                        </span>

                        <span class="material-symbols-outlined ${style.header__getInTouchBtn__icon}">mail</span>
                    </a>

                    <button id="menuBtn" class="menuBtn close">
                        <i class="bi bi-list"></i>
                    </button>
                </div>

                <ul id="list" class="dropList dropList__close">
                    ${render}
                    <a href="#contact" id="headerListContactAnchor" class="${style.header__getInTouchBtn} ${style.header__getInTouchBtn__tablet}">
                        <span class="${style.header__getInTouchBtn__title}">
                            ${ i18n.t('getInTouch') }
                        </span>

                        <span class="material-symbols-outlined ${style.header__getInTouchBtn__icon}">mail</span>
                    </a>
                </ul>
              </div>
            </header>
        `
    )
}

export default Header;