import FullStackLogo from "../../icons/fullstack.logo"
import style from "./entrance.module.scss"

function Entrance () {
    return (`
        <div class="${style.entrance}" id="logo">
            ${FullStackLogo()}
            <h1 class="${style.entrance__title}">
                FULL
                <span class="${style.entrance__title__aftername}">STACK</span>
            </h1>
        </div>
    `)
}

export default Entrance;