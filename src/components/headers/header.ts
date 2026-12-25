import lists from "../../database/headerList";
import FullStackLogo from "../icons/fullstack.logo";
import style from "./Header.module.scss";

function Header() { 


    const render = lists.map( item => {
        return (
            `
                <a class="${style.header__list__items} nav__lists" data-href="${item.toLowerCase()}" href="#${item.toLowerCase()}">${item}</a>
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
                    
                    <select class="${style.header__langSelect}" name="" id="">
                        <option value="en">EN</option>
                        <option value="ru">RU</option>
                    </select>   


                    <a href="#contact" class="${style.header__getInTouchBtn}">
                        <span class="${style.header__getInTouchBtn__title}">
                            Get in touch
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
                            Get in touch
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