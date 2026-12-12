function headerFeature() {
    const menuBtn = document.getElementById("menuBtn") as HTMLButtonElement;
    const list = document.getElementById("list") as HTMLUListElement;
    
    menuBtn!.onclick = (e:MouseEvent) => {
        const status = menuBtn.classList.contains("open") ? "close" : "open";
        status == "open" ?  menuBtn.classList.replace("close" , "open") :  menuBtn.classList.replace("open" , "close");
        menuBtn.innerHTML = status == "open" ? '<i class="bi bi-x"></i>' : '<i class="bi bi-list"></i>';

        status == "open" ? list.classList.replace("dropList__close" , "dropList__open") : list.classList.replace("dropList__open" , "dropList__close"); 
    }

    window.onresize = () => {
        const status = menuBtn.classList.contains("open") ? "open" : "close";

        if(window.innerWidth > 1023) {
            list.classList.replace("dropList__open" , "dropList__close");
        } else if( window.innerWidth < 1023 ) {
            status == "open" ? list.classList.replace("dropList__close" , "dropList__open") : list.classList.replace("dropList__open" , "dropList__close");
        } 
    }
}

export default headerFeature;