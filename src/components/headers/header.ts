import lists from "../../database/headerList";
import FullStackLogo from "../icons/fullstack.logo";
import style from "./Header.module.scss";

function Header() {

    const render = lists.map( item => {
        return (
            `
                <li class="${style.header__list__items}">${item}</li>
            `
        )
    }).join("");

    return (
        `
            <header class="container ${style.header}">
                <div class="${style.header__logo}">
                    ${FullStackLogo()}
                
                    <span class="${style.header__logo__name}">
                        FULL
                        <span class="${style.header__logo__preName}">STACK</span>
                    </span>
                </div>
                
                <div>
                    <ul class="${style.header__list}">
                        ${render}
                    </ul>
                </div>
                
                <div class="${style.header__contact}">
                    
                    <select class="${style.header__langSelect}" name="" id="">
                        <option value="en">EN</option>
                        <option value="ru">RU</option>
                    </select>   


                    <button class="${style.header__getInTouchBtn}">
                        <span class="${style.header__getInTouchBtn__title}">
                            Get in touch
                        </span>

                        <span class="material-symbols-outlined ${style.header__getInTouchBtn__icon}">mail</span>
                        </button>
                </div>
            </header>
        `
    )
}

export default Header;


// <i class="fa-slab-press fa-regular fa-envelope ${style.header__getInTouchBtn__icon}"></i>
// <span class="material-symbols-outlined">mail</span>