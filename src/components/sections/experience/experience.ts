import style from "./experience.module.scss";

function Experience() {
    const carrerList = [
        {
            name:"01 / PROFESSIONAL COURSE",
            duration:"10 MONTH INTENSIVE",
            title:"Full-Stack Development",
            justification:"Training provider not specified",
            intro:"Completed an intensive 10-month program focused on building full-stack web applications across frontend, backend and database development.",
            status:true
        },
        {
            name:"02 / HIGHER EDUCATION",
            duration:"BACHELOR’S DEGREE",
            title:"Bachelor’s Degree",
            justification:"Tashkent University of Information Technology",
            intro:"Completed a bachelor’s degree and built a strong academic foundation for continued professional and technical growth.",
            status:true
        },
        {
            name:"03 / HIGHER EDUCATION",
            duration:"CURRENT",
            title:"Master’s Degree",
            justification:"Tashkent University of Information Technology",
            intro:"Currently pursuing a master’s degree while continuing to develop practical software engineering skills.",
            status:false
        }
    ];

    const carrerListItems = carrerList.map(item => {
        return (`
            <div class="${style.experience__right__career}">
                        <div class="${style.experience__right__career__header}">
                            <b class="${style.experience__right__career__name}">${item.name}</b>
                            <div class="${style.experience__right__career__duration}">
                                ${item.duration}
                            </div>
                        </div>
                        <h5 class="${style.experience__right__career__title}">
                                ${item.title}
                        </h5>
                        <b class="${style.experience__right__career__justified}">
                                ${item.justification}
                        </b>
                        <p class="${style.experience__right__career__intro}">
                            ${item.intro}    
                        </p>
                        <div class="${style.experience__right__career__status}">
                            <div class="${item.status ? style.experience__right__career__status__bar__active : style.experience__right__career__status__bar__inactive}"></div>    
                            <p class="${item.status ? style.experience__right__career__status__title__active : style.experience__right__career__status__title__inactive}">
                                ${item.status ? "Completed" : "In progress"}
                            </p>
                        </div>
                        
                        <div class="${style.experience__right__career__line}">
                            <div class="${style.experience__right__career__line__wrapper}">
                                <div class="${style.experience__right__career__line__circle}"></div>
                            </div>
                        </div>
                    </div>
        `);
    }).join("");

    
    return (`
        <section class="${style.experience}" id="experience">
            <div class="container ${style.experience__wrapper}">
                <div class="${style.experience__left}">
                    <h5 class="${style.experience__left__title}">
                        My Journey
                    </h5>
                    <p class="${style.experience__left__intro}">
                        My education and focused path into full-stack 
                        development.
                    </p>
                    <p class="${style.experience__left__instruction}">
                        Scroll the timeline to view all milestones.
                    </p>
                </div>
                <div class="${style.experience__right}">
                    ${carrerListItems}
                </div>
            </div>
        </section>    
    `)
}

export default Experience;