import i18next from "i18next";
import HttpBackend from "i18next-http-backend";

export const initI18n = i18next
    .use(HttpBackend)
    .init({
        lng: "en",
        fallbackLng: "ru",
        backend: {
            loadPath: "/locales/{{lng}}.json"
        }
    });

export default i18next;