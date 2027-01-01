import ExpressJSIcon from "../../icons/backend/expressjs.icon"
import NestJSIcon from "../../icons/backend/nestjs.icon"
import NodeJSIcon from "../../icons/backend/nodejs.icon"
import MongoDbIcon from "../../icons/databases/mongoDB.icon"
import PostgreSQLIcon from "../../icons/databases/postgresSQL.icon"
import RedisIcon from "../../icons/databases/redis.icon"
import CssIcon from "../../icons/frontend/css.icon"
import HTMLIcon from "../../icons/frontend/html.icon"
import JavaScriptIcon from "../../icons/frontend/javaScript.icon"
import NextJsIcon from "../../icons/frontend/nextjs.icon"
import ReactIcon from "../../icons/frontend/react.icon"
import SassIcon from "../../icons/frontend/sass.icon"
import TailwindIcon from "../../icons/frontend/tailwind.icon"
import TypeScriptIcon from "../../icons/frontend/typescript.icon"
import FireBaseIcon from "../../icons/mobile/fire-base.icon"
import ReactNativeIcon from "../../icons/mobile/react-native.icon"
import AWSIcon from "../../icons/tools/aws,icon"
import DockerIcon from "../../icons/tools/docker.icon"
import GitIcon from "../../icons/tools/git.icon"
import GitHubIcon from "../../icons/tools/github.icon"
import PostmanIcon from "../../icons/tools/postamn.icon"
import SwaggerIcon from "../../icons/tools/swagger.icon"
import i18n from "../../../i18n/i18n"
import style from "./technologies.module.scss";

function Technologies() {
    i18n.t.bind(i18n);
    const translate = async (language:string) => await i18n.changeLanguage(language);
    translate(localStorage.getItem("lang") as string);
    
    return (`
        <section class="${style.technologies}" id="skills">
            <div class="container">
                <h4 class="${style.technologies__title}">${i18n.t('section.technologies.title')}</h4>
            </div>
            <div class="container ${style.technologies__wrapper}">

            <div class="${style.technologies__frontend}">
                    <div class="${style.technologies__frontend__title}">
                       <div></div> 
                       <h4>${i18n.t('section.technologies.details.frontend')}</h4>
                    </div>
                    <nav class="${style.technologies__frontend__technologies}">
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${HTMLIcon()}
                            <p>HTML5</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${CssIcon()}   
                        <p>CSS3</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${JavaScriptIcon()}   
                        <p>JavaScript</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${TypeScriptIcon()}
                            <p>TypeScript</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${SassIcon()}
                            <p>Sass</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${TailwindIcon()}
                            <p>Tailwind CSS</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${ReactIcon()}
                        <p>React</p>
                        </div>
                        <div class="${style.technologies__frontend__technologies__items}">
                            ${NextJsIcon()}
                            <p>Next.js</p>
                        </div>
                    </nav>
                </div>

                <div class="${style.technologies__tools}">
                    <div class="${style.technologies__tools__title}">
                       <div></div> 
                       <h4>${i18n.t('section.technologies.details.tool&info')}</h4>
                    </div>
                    <nav class="${style.technologies__tools__technologies}">
                        <div class="${style.technologies__tools__technologies__items}">
                            ${GitIcon()}
                            <p>Git</p>
                        </div>
                        <div class="${style.technologies__tools__technologies__items}">
                            ${GitHubIcon()}   
                        <p>GitHub</p>
                        </div>
                        <div class="${style.technologies__tools__technologies__items}">
                        ${DockerIcon()}   
                        <p>Docker</p>
                        </div>
                        <div class="${style.technologies__tools__technologies__items}">
                        ${AWSIcon()}    
                        <p>AWS</p>
                        </div>
                        <div class="${style.technologies__tools__technologies__items}">
                            ${SwaggerIcon()}
                            <p>Swagger</p>
                        </div>
                        <div class="${style.technologies__tools__technologies__items}">
                            ${PostmanIcon()}    
                        <p>Postman</p>
                        </div>
                    </nav>
                </div>

                <div class="${style.technologies__backend}">
                    <div class="${style.technologies__backend__title}">
                       <div></div> 
                       <h4>${i18n.t('section.technologies.details.backend')}</h4>
                    </div>
                    <nav class="${style.technologies__backend__technologies}">
                        <div class="${style.technologies__backend__technologies__items}">
                            ${NodeJSIcon()}
                            <p>Node.js</p>
                        </div>
                        <div class="${style.technologies__backend__technologies__items}">
                            ${ExpressJSIcon()}
                            <p>Express.js</p>
                        </div>
                        <div class="${style.technologies__backend__technologies__items}">
                            ${NestJSIcon()}
                            <p>NestJS</p>
                        </div>
                    </nav>
                </div>

                <div class="${style.technologies__databases}">
                    <div class="${style.technologies__databases__title}">
                       <div></div>
                       <h4>${i18n.t('section.technologies.details.databases')}</h4>
                    </div>
                    <nav class="${style.technologies__databases__technologies}">
                        <div class="${style.technologies__databases__technologies__items}">
    ${PostgreSQLIcon()}
                            <p>PostgreSQL</p>
                        </div>
                        <div class="${style.technologies__databases__technologies__items}">
    ${MongoDbIcon()}
                            <p>MongoDB</p>
                        </div>
                        <div class="${style.technologies__databases__technologies__items}">
    ${RedisIcon()}
                            <p>Redis</p>
                        </div>
                    </nav>
                </div>

                <div class="${style.technologies__mobile}">
                    <div class="${style.technologies__mobile__title}">
                       <div></div> 
                       <h4>${i18n.t('section.technologies.details.mobile')}</h4>
                    </div>
                    <nav class="${style.technologies__mobile__technologies}">
                        <div class="${style.technologies__mobile__technologies__items}">
    ${ReactNativeIcon()}
                            <p>React Native</p>
                        </div>
                        <div class="${style.technologies__mobile__technologies__items}">
    ${FireBaseIcon()}
                            <p>Firebase</p>
                        </div>
                    </nav>
                </div>
            </div>    
        </section>
    `)
}

export default Technologies;