function changeTextOrder(aboutme__intro:HTMLParagraphElement) {
        if(window.innerWidth <= 768)
            aboutme__intro.innerHTML= `I'm a Full-Stack Developer passionate about building 
                    modern, scalable and user-focused applications. I work
                    across the entire development lifecycle, from responsive
                    interfaces to  secure APIs and database management.
                    I enjoy solving complex problems and turning ideas into real software.`;
        
        else if( window.innerWidth <= 800 )
            aboutme__intro.innerHTML= `I'm a Full-Stack Developer passionate about building<br> 
                    modern, scalable and user-focused applications. I work<br> 
                    across the entire development lifecycle, from responsive <br>
                    interfaces to  secure APIs and database management. <br>
                    I enjoy solving complex problems and turning ideas into real software.`;
        else 
            aboutme__intro.innerHTML = `
                 I'm a Full-Stack Developer passionate about building modern,<br> 
                    scalable and user-focused applications. I work across the entire<br> 
                    development lifecycle, from responsive interfaces to secure APIs<br> 
                    and database management. I enjoy solving complex problems<br> 
                    and turning ideas into real software.
        `;
};

function aboutMe() {
    const aboutme__intro = document.getElementById("aboutme__intro") as HTMLParagraphElement;
    changeTextOrder(aboutme__intro)
}

export default { changeTextOrder , aboutMe };