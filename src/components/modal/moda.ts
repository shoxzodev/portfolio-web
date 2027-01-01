import i18n from "../../i18n/i18n"
import najotEduAdminPannel from "../../assets/img/najot-admin-panel.png"

function Modal() {
    i18n.t.bind(i18n);

    const translate = async(language:string) => await i18n.changeLanguage(language);
    translate(localStorage.getItem("lang") as string);

    return (`
        <div id="modal" class="modal-position">
                <div class="modal-position__info">
                    <div class="modal-position__info__header">
                        <p>${i18n.t('modal.title')}</p>
                        <button id="closeModal">${i18n.t("modal.close")}</button>
                    </div>
                    <div class="modal-position__info__footer">
                        <img src="${najotEduAdminPannel}" alt="crm preview">
                    </div>
                </div>
        <div>    
    `)
}

export default Modal;