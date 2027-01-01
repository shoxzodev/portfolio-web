import i18n from "../../../i18n/i18n"

function changeTextOrder(aboutme__intro:HTMLParagraphElement) {
        i18n.t.bind(i18n);

        const translate = async (language:string) => await i18n.changeLanguage(language);
        translate(localStorage.getItem("lang") as string);

        if(window.innerWidth <= 768)
            aboutme__intro.innerHTML= `${i18n.t('section.aboutme.description.default')}`;
        
        else if( window.innerWidth <= 800 )
            aboutme__intro.innerHTML= `${i18n.t('section.aboutme.description.800.first')}<br> 
                    ${i18n.t('section.aboutme.description.800.second')}<br> 
                    ${i18n.t('section.aboutme.description.800.third')}<br>
                    ${i18n.t('section.aboutme.description.800.fourth')}<br>
                    ${i18n.t('section.aboutme.description.800.fifth')}`;
        else 
            aboutme__intro.innerHTML = `
                    ${i18n.t('section.aboutme.description.else.first')}<br> 
                    ${i18n.t('section.aboutme.description.else.second')}<br> 
                    ${i18n.t('section.aboutme.description.else.third')}<br> 
                    ${i18n.t('section.aboutme.description.else.fourth')}<br> 
                    ${i18n.t('section.aboutme.description.else.fifth')}
        `;
};

function aboutMe() {
    const aboutme__intro = document.getElementById("aboutme__intro") as HTMLParagraphElement;
    changeTextOrder(aboutme__intro);
}

export default { changeTextOrder , aboutMe };