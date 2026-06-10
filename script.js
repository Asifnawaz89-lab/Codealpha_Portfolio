// typing effect
new Typed("#typing", {
    strings: [
    "Frontend Developer",
    "Web Designer",
    "Software Engineering Student",
    "JavaScript Developer"
    ],
    typeSpeed:60,
    backSpeed:40,
    loop:true
    });
    
    // scroll animation
    const sections = document.querySelectorAll(".reveal");
    
    window.addEventListener("scroll", () => {
    sections.forEach(sec => {
    let top = sec.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
    sec.classList.add("active");
    }
    });
    });
    
    // theme toggle
    document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("light");
    });