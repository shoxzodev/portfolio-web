import aboutmeFeature from "../sections/aboutme/aboutme.feature"

function headerFeature() {
    const menuBtn = document.getElementById("menuBtn") as HTMLButtonElement;
    const list = document.getElementById("list") as HTMLUListElement;
    const headerNav = document.getElementById("header-nav") as HTMLElement;
    const anchorList = document.querySelectorAll(".nav__lists");
    const dropList = document.querySelector(".dropList") as HTMLUListElement;
    const headerListContactAnchor = document.getElementById("headerListContactAnchor") as HTMLAnchorElement;
    const selectLanguage = document.getElementById("select-language") as HTMLSelectElement;
    const language = localStorage.getItem("lang") as string;
    const getInTouch = document.getElementById("getInTouchBtn") as HTMLAnchorElement;

    getInTouch!.onclick = () => {
        anchorList.forEach(item => {
            let anchorItem = item as HTMLAnchorElement;
            
            anchorItem.classList.remove("active__list");

            if(anchorItem.dataset.href == "contact")
                anchorItem.classList.add("active__list");
        }
        )
    }

    if(!language) {
        selectLanguage.value = "en";
        localStorage.setItem("lang" , "en");
    } else
        selectLanguage.value = language;

    selectLanguage!.onchange = (e) => {
        const selectInput = e.currentTarget as HTMLSelectElement;
        localStorage.setItem("lang" , selectInput.value);
        window.location.reload();
    }

    headerNav!.onclick = (e:MouseEvent) => {
        const el = e.target as HTMLAnchorElement;
        makeActiveList(el , anchorList , "");
    }

    function makeActiveList(el:HTMLAnchorElement , anchorLists:NodeListOf<Element> , contactInfo:string) {
        anchorLists.forEach(item => {
            const anchorEl = item as HTMLAnchorElement;
            anchorEl.classList.remove("active__list")
            if(el.dataset.href == anchorEl.dataset.href)
                anchorEl.classList.add("active__list");
        });

        if ( contactInfo == "headerListContactAnchor" ) {
            anchorList[anchorList.length - 1].classList.add("active__list");
        }
    }

    function menuBtnStatusChanging(status: "open" | "close") {
        status == "open" ?  menuBtn.classList.replace("close" , "open") :  menuBtn.classList.replace("open" , "close");
        menuBtn.innerHTML = status == "open" ? '<i class="bi bi-x"></i>' : '<i class="bi bi-list"></i>';
    }

    dropList.onclick = (e) => {
        const innerElement = e.target as HTMLAnchorElement;
        const status = "close";

        makeActiveList(innerElement , anchorList , innerElement.id);
        menuBtnStatusChanging(status);

        if(innerElement.classList.contains("nav__lists"))
            list.classList.replace("dropList__open" , "dropList__close")
    }
    
    headerListContactAnchor.onclick = (e:MouseEvent) => {
        const status = "close";
        menuBtnStatusChanging(status);
        list.classList.replace("dropList__open" , "dropList__close");
    }

    // cjanging some active lists:
    menuBtn!.onclick = () => {
        const status = menuBtn.classList.contains("open") ? "close" : "open";
        menuBtnStatusChanging(status);
        status == "open" ? list.classList.replace("dropList__close" , "dropList__open") : list.classList.replace("dropList__open" , "dropList__close"); 


        anchorList.forEach(item => {
            const navItem = item as HTMLAnchorElement;
            const anchor = location.hash.slice(1);

            if(anchor == navItem.dataset.href)
                navItem.classList.add("active__list")

            console.log(anchor)
         });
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