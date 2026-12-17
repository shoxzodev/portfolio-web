import aboutmeFeature from "../sections/aboutme/aboutme.feature";

function headerFeature() {
    const menuBtn = document.getElementById("menuBtn") as HTMLButtonElement;
    const list = document.getElementById("list") as HTMLUListElement;
    const headerNav = document.getElementById("header-nav") as HTMLElement;
    const anchorList = document.querySelectorAll(".nav__lists");

    headerNav!.onclick = (e:MouseEvent) => {
        const el = e.target as HTMLAnchorElement;

        anchorList.forEach(item => {
            const anchorEl = item as HTMLAnchorElement;

            anchorEl.classList.remove("active__list")

            if(el.dataset.href == anchorEl.dataset.href)
                anchorEl.classList.add("active__list")
        })

    }

    menuBtn!.onclick = () => {
        const status = menuBtn.classList.contains("open") ? "close" : "open";
        status == "open" ?  menuBtn.classList.replace("close" , "open") :  menuBtn.classList.replace("open" , "close");
        menuBtn.innerHTML = status == "open" ? '<i class="bi bi-x"></i>' : '<i class="bi bi-list"></i>';

        status == "open" ? list.classList.replace("dropList__close" , "dropList__open") : list.classList.replace("dropList__open" , "dropList__close"); 
    }

    window.onresize = () => {
        const status = menuBtn.classList.contains("open") ? "open" : "close";
        const aboutme__intro = document.getElementById("aboutme__intro") as HTMLParagraphElement;

        if(window.innerWidth > 1023) {
            list.classList.replace("dropList__open" , "dropList__close");
        } else if( window.innerWidth < 1023 ) {
            status == "open" ? list.classList.replace("dropList__close" , "dropList__open") : list.classList.replace("dropList__open" , "dropList__close");
        }

        aboutmeFeature.changeTextOrder(aboutme__intro);
    }
}

export default headerFeature;