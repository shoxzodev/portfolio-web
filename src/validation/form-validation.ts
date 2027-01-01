import zod from "zod"
import i18n from "../i18n/i18n"

function validation() {
    i18n.t.bind(i18n);
    const translate = async (lang:string) => await i18n.changeLanguage(lang);
    translate(localStorage.getItem("lang") as string);

    return zod.object({
                        user_name:zod.string().min(1 , { message:`${i18n.t('section.contact.form.errors.required')}` }).max(100 , {message: `${i18n.t('section.contact.form.errors.maximum')}`}),
                        user_email:zod.email({message:`${i18n.t('section.contact.form.errors.email')}`}),
                        user_subject:zod.string().min(1 , { message:`${i18n.t('section.contact.form.errors.required')}` }).max(100 , {message:`${i18n.t('section.contact.form.errors.maximum')}`}),
                        user_subject_details:zod.string().min(1 , { message:`${i18n.t('section.contact.form.errors.required')}` })
    });
}

export default validation;