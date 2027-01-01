function introductionFeature() {
    const viewProjects = document.getElementById("intro-videoProjects") as HTMLAnchorElement;
    const headerNavLists = document.querySelectorAll(".nav__lists");
    const contactBtn = document.getElementById("intro-contact") as HTMLAnchorElement;

    const changeActiveListItem = (anchor:string) =>
        headerNavLists.forEach(item => {
            const anchorItem = item as HTMLAnchorElement;
            anchorItem.dataset.href == anchor ? anchorItem.classList.add("active__list") : anchorItem.classList.remove("active__list"); 
        });

    viewProjects.onclick = () =>
        changeActiveListItem("projects")

    contactBtn.onclick = () => 
        changeActiveListItem("contact");

}

export default introductionFeature;