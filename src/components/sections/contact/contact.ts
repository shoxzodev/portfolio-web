import GitHub from "../../icons/github.logo"
import TelegramIcon from "../../icons/telegram.icon"
import i18n from "../../../i18n/i18n"
import style from "./contact.module.scss"

function Contact() {
    i18n.t.bind(i18n);
    const translate = async (lang:string) => await i18n.changeLanguage(lang);
    translate(localStorage.getItem("lang") as string);

    return (`
        <section class="${style.contact}" id="contact">
            <div class="container ${style.contact__wrapper}">
                <div class="${style.contact__left}">
                    <h6 class="${style.contact__left__title}">
                        ${i18n.t('section.contact.title')}<span>${i18n.t('section.contact.highlight')}</span>
                    </h6>

                    <p class="${style.contact__left__intro}">
                        ${i18n.t('section.contact.description')}
                    </p>
                    
                    <div>
                        <button class="${style.contact__left__availability}">
                            <div class="${style.contact__left__availability__round}"></div>
                            <p>${i18n.t('section.contact.status')}</p>
                        </button>
                    </div>

                    <div class="${style.contact__left__socials}">
                        
                        <div class="${style.contact__left__socials__items}">
                            <span class='material-symbols-outlined'>mail</span>
                            <p style="margin-top:1px">shoxzodev@gmail.com</p>
                        </div>

                        <div class="${style.contact__left__socials__items}">
                            <span style="margin-left:2px; margin-top:2px">${GitHub()}</span>
                            <p>GitHub</p>
                        </div>
                        
                        <div class="${style.contact__left__socials__items}">
                            <span style="margin-left:2px">in</span>
                            <p style="margin-top:2px">LinkedIn</p>
                        </div>
                        
                        <div class="${style.contact__left__socials__items}">
                            <span style="margin-top:1px">${TelegramIcon()}</span>
                            <p>Telegram</p>
                        </div>

                    </div>
                </div>
                <div class="${style.contact__right}">
                    
                    <div class="${style.contact__right__top}">
                        <button>
                            <span class="material-symbols-outlined ">mail</span>
                        </button>
                        <p>${i18n.t('section.contact.form.title')}</p>
                    </div>

                    <p class="${style.contact__right__explanation}">
                        ${i18n.t('section.contact.form.note')}
                    </p>

                    <form id="submit" class="${style.contact__right__form}" novalidate>
                        <div class="${style.contact__right__form__top}">
                            <div class="${style.contact__right__form__name}">
                                <label for="user_name">${i18n.t('section.contact.form.name.label')}</label>
                                <input id="user_name" type="text" id="user_name" placeholder="${i18n.t('section.contact.form.name.placeholder')}">  
                                <p></p>
                            </div>

                            <div class="${style.contact__right__form__email}">
                                <label for="user_email">${i18n.t('section.contact.form.email.label')}</label>
                                <input id="user_email" type="email" id="user_email" placeholder="${i18n.t('section.contact.form.email.placeholder')}">
                                <p></p>
                            </div>
                        </div>
                        
                        <div class="${style.contact__right__form__subject}">
                            <label for="user_subject">${i18n.t('section.contact.form.subject.label')}</label>
                            <input id="user_subject" type="text" id="user_subject" placeholder="${i18n.t('section.contact.form.subject.placeholder')}">
                            <p></p>
                        </div>
                        
                        <div class="${style.contact__right__form__details}">
                            <label for="user_subject_details">${i18n.t('section.contact.form.message.label')}</label>  
                            <textarea id="user_subject_details" id="user_subject_details" placeholder="${i18n.t('section.contact.form.message.placeholder')}"></textarea>
                            <p></p>
                        </div>
                        
                        <div class="${style.contact__right__form__footer}">
                            <button type="submit">
                                <span>${i18n.t('section.contact.form.button')}</span>
                                <i class="bi bi-arrow-right"></i>
                            </button>
                        </div>

                    </form>

                </div>
            </div>
        </section>
    `)
};

export default Contact;