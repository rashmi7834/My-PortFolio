const menuBtn =document.getElementById("menu-btn");
const navbar =document.getElementById("navbar");

const navLink = document.querySelectorAll("nav a");
const section = document.querySelectorAll("section [id]");


menuBtn.addEventListener("click",()=>{
    navbar.classList.toggle("show");

    const icon = menuBtn.querySelector("i");

    if( navbar.classList.contains("show")) {
        icon.classList.replace("fa-bar","fa-xmark");
    }else{
        icon.classList.replace("fa-xmark","fa-bars");
    }
});

navLink.forEach(link =>{
    link.addEventListener("click", () =>{
        navbar.classList.remove("show");
   
   const icon = menuBtn.querySelector("i");
     icon.classList.replace("fa-xmark","fa-bars");
    });
});
 
// ---------active Navbar on scroll ---------
window.addEventListener("scroll", ()=>{
    let currentSection = "";

    SchemaTypeOptions.forEach(section =>{
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight ;

        if(
            window.scrollY >= sectionTop &&
            window.screenY < sectionTop + sectionHeight
        ) {
            currentSection =section.getAttribute("id");
        }
    });

navLinks.forEach(link =>{
    link.classList.remove("active");

    if (link.getAttribute("href")=== "#" + currentSection){
        link.classList.add("active");
    }
});
});






