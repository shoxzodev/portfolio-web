import style from "./buildingSteps.module.scss";

function BuildingSteps() {
    const steps = [ 
        {
            step:"step 01",
            title:"Planning & Architecture",
            details: "Understanding requirements and designing scalable application architecture.",
            icon:`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="25" height="25" fill="none">
  <rect width="48" height="48" fill="#EAF4FC"/>
  <g stroke="#0B5F94" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <rect x="19" y="9" width="10" height="8" rx="1"/>
    <rect x="9" y="31" width="10" height="8" rx="1"/>
    <rect x="29" y="31" width="10" height="8" rx="1"/>
    <path d="M24 17v7M14 31v-7h20v7"/>
  </g>
</svg>
            
            `
        },
        {
            step:"step 02",
            title:"UI Development",
            details:"Building responsive, accessible and reusable interfaces.",
            icon:`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="25" height="25" fill="none">
  <rect width="48" height="48" fill="#EAF4FC"/>
  <g stroke="#0B5F94" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <rect x="8" y="9" width="32" height="30" rx="2"/>
    <path d="M8 18h32M19 18v21"/>
  </g>
</svg>

            `
        },
        {
            step:"step 03",
            title:"Backend Development",
            details: "Creating APIs, implementing business logic and integrating databases.",
            icon:   `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="25" height="25" fill="none">
  <rect width="48" height="48" fill="#EAF4FC"/>
  <g stroke="#0B5F94" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="24" cy="14" rx="13" ry="5"/>
    <path d="M11 14v20c0 2.8 5.8 5 13 5s13-2.2 13-5V14"/>
    <path d="M11 24c0 2.8 5.8 5 13 5s13-2.2 13-5"/>
  </g>
</svg>
            
            `
        },
        {
            step:"step 01",
            title:"Deployment & Optimization",
            details:"Testing, performance optimization,Docker and cloud deployment.",
            icon:`
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="25" height="25" fill="none">
  <rect width="48" height="48" fill="#EAF4FC"/>
  <g stroke="#0B5F94" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
    <path d="M15 33a7 7 0 0 1-1.2-13.9A10 10 0 0 1 33.2 17.5 8 8 0 0 1 33 33"/>
    <path d="M24 38V25M19 29.5l5-5 5 5"/>
  </g>
</svg>

            `
        },
    ];

    const stepList = steps.map(item => {
        return (`
        <div class="${style.buildingSteps__details}">
            <div class="${style.buildingSteps__details__icon}">
                ${item.icon}
            </div>
            <div class="${style.buildingSteps__details__explaining}">
                <b>
                    ${item.step.toUpperCase()}
                </b>
                <h5>
                    ${item.title}
                </h5>
                <p>
                    ${item.details}
                </p>
            </div>
        </div>    
        `)
    }).join("");

    return (`
        <section class="${style.buildingSteps}">
            <div class="container">
                <h5 class="${style.buildingSteps__title}">
                    How I Build Products
                </h5>
                <div class="${style.buildingSteps__wrapper}">
                    <div class="${style.buildingSteps__wrapper__topChild}">
                        ${stepList}
                    </div>
                    <div class="${style.buildingSteps__wrapper__bottomChild}"></div>
                </div>
            </div>
        </section>
        
    `)
}

export default BuildingSteps;