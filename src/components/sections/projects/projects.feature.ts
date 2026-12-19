function projectFeature() {
    const najotEdu = document.getElementById("project-najotedu") as HTMLButtonElement;
    const modal = document.querySelector(".modal-position") as HTMLDivElement;
    const closeModal = document.getElementById("closeModal") as HTMLButtonElement;
    const modalAnimate = document.querySelector(".modal-position__info") as HTMLDivElement;

    najotEdu!.onclick = () => {
        modal.classList.add("modal-position__active");
        modalAnimate.classList.add("modal-position__info__animate");
    }

    closeModal.onclick = () => {
        modal.classList.remove("modal-position__active");
        modalAnimate.classList.remove("modal-position__info__animate");
    }

    modal.onclick = (e:MouseEvent) => {
        const modalEl = e.target as HTMLDivElement;

        if(modalEl.id != "modal")
            return

        modal.classList.remove("modal-position__active");
        modalAnimate.classList.remove("modal-position__info__animate");
    }
}

export default projectFeature;