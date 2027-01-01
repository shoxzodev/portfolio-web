import i18n from "../../i18n/i18n"
import headerStyle from "./Header.module.scss"
import footerStyle from '../footer/Footer.module.scss'

async function changeSystemLanguage(lan:string , makeActiveList:any , menuBtnStatusChanging:any):Promise<void> {
    // i18next settings:
    i18n.t.bind(i18n);
    await i18n.changeLanguage(lan);

    // ------------------ all language changable elements: ----------------- //

    // header:
    const getInTouchBtn = document.getElementById("getInTouchBtn");
    const headerNav = document.getElementById("header-nav") as HTMLElement;
    const dropList = document.querySelector(".dropList") as HTMLUListElement;

    // footer:
    const footerLink = document.getElementById("footer-link");
    const list = document.getElementById("list");
    const footerTitle = document.getElementById("footer-title");
    const footerExplanation = document.getElementById("footer-explanation");
    const footerExplore = document.getElementById("footer-explore");
    const footerConnect = document.getElementById("footer-connect");
    const footerLicenseYear = document.getElementById("footer-license-year");
    const footerLicenseExplanation = document.getElementById("footer-license-explanation");


    // --------------- elements links: --------------- //

    // header navigation:
    const sectionLinks = i18n.t('sectionLinks' , {
        returnObjects:true
    }) as { title:string , link:string }[];

    const render = sectionLinks.map( item => {
        return (
            `
                <a class="${headerStyle.header__list__items} nav__lists" data-href="${item.link.toLowerCase()}" href="#${item.link.toLowerCase()}">${item.title}</a>
            `
        )
    }).join("");


    // footer navigaion:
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



    // ------------  elements: texts; ------------ //
    
    // header:
    getInTouchBtn!.innerHTML = `
        <span class="${headerStyle.header__getInTouchBtn__title}">
            ${ i18n.t('getInTouch') } 
        </span>
        <span class="material-symbols-outlined ${headerStyle.header__getInTouchBtn__icon}">mail</span>
    `;

    headerNav!.innerHTML = `${render}`

    list!.innerHTML =  `
        ${render}
                    <a href="#contact" id="headerListContactAnchor" class="${headerStyle.header__getInTouchBtn} ${headerStyle.header__getInTouchBtn__tablet}">
                        <span class="${headerStyle.header__getInTouchBtn__title}">
                            ${ i18n.t('getInTouch') }
                        </span>

                        <span class="material-symbols-outlined ${headerStyle.header__getInTouchBtn__icon}">mail</span>
                    </a>
    `


    // footer:
    footerLink!.innerHTML = `
    <div id="footer-link" class="${footerStyle.footer__top__lists__wrapper}">
        <nav>
            ${odd}
        </nav>
        <nav>
            ${even}
        </nav>
    </div>`;

    footerTitle!.innerHTML = `${i18n.t('footer.title')}`;
    footerExplanation!.innerHTML = `
        ${i18n.t('footer.explanation.first')} 
        <span>${i18n.t('footer.explanation.second')}<span>
    `;
    footerExplore!.innerHTML = `${i18n.t('footer.explore')}`;
    footerConnect!.innerHTML = `${i18n.t('footer.connect')}`;
    footerLicenseYear!.innerHTML = `${i18n.t('footer.license.year')}`;
    footerLicenseExplanation!.innerHTML = `${i18n.t('footer.license.explanation')}`;


    // ----------------- header functionals: ------------ //
    headerNav.onclick = (e:MouseEvent) => {
        const el = e.target as HTMLAnchorElement;
        const anchorList = document.querySelectorAll(".nav__lists");

        makeActiveList(el , anchorList);
    }

    dropList.onclick = (e:MouseEvent) => {
        const list = document.getElementById("list") as HTMLUListElement;
        const innerElement = e.target as HTMLAnchorElement;
        const anchorList = document.querySelectorAll(".nav__lists");
        const status = "close";

        makeActiveList(innerElement , anchorList);
        menuBtnStatusChanging(status);
        
        if(innerElement.classList.contains("nav__lists"))
            list.classList.replace("dropList__open" , "dropList__close")
    }
}

export default changeSystemLanguage;