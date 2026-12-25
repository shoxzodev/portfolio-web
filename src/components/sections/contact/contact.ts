import GitHub from "../../icons/github.logo";
import TelegramIcon from "../../icons/telegram.icon";
import style from "./contact.module.scss";

function Contact() {

    return (`
        <section class="${style.contact}" id="contact">
            <div class="container ${style.contact__wrapper}">
                <div class="${style.contact__left}">
                    <h6 class="${style.contact__left__title}">
                        Have an Idea? <span>Let's Build Something Great.</span>
                    </h6>

                    <p class="${style.contact__left__intro}">
                        I'm always interested in challenging projects, innovative ideas and opportunities to build meaningful digital products.
                    </p>
                    
                    <div>
                        <button class="${style.contact__left__availability}">
                            <div class="${style.contact__left__availability__round}"></div>
                            <p>Available for opportunities</p>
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
                        <p>Send a message</p>
                    </div>

                    <p class="${style.contact__right__explanation}">
                        Preview only. Messages aren’t sent or stored.
                    </p>

                    <form id="submit" class="${style.contact__right__form}" novalidate>
                        <div class="${style.contact__right__form__top}">
                            <div class="${style.contact__right__form__name}">
                                <label for="user_name">Name</label>
                                <input id="user_name" type="text" id="user_name" placeholder="Your name">  
                                <p></p>
                            </div>

                            <div class="${style.contact__right__form__email}">
                                <label for="user_email">Email</label>
                                <input id="user_email" type="email" id="user_email" placeholder="Your email address">
                                <p></p>
                            </div>
                        </div>
                        
                        <div class="${style.contact__right__form__subject}">
                            <label for="user_subject">Subject</label>
                            <input id="user_subject" type="text" id="user_subject" placeholder="What is about ?">
                            <p></p>
                        </div>
                        
                        <div class="${style.contact__right__form__details}">
                            <label for="user_subject_details">Message</label>  
                            <textarea id="user_subject_details" rows="5" id="user_subject_details" placeholder="Tell me about your idea..."></textarea>
                            <p></p>
                        </div>
                        
                        <div class="${style.contact__right__form__footer}">
                            <button type="submit">
                                <span> Send Message</span>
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