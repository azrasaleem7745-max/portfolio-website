
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});



document.querySelectorAll(".links a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if(target){
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});




const bars = document.querySelectorAll(".progress-bar");

window.addEventListener("scroll", () => {

    const skillSection = document.querySelector("#skills");
    const sectionTop = skillSection.offsetTop - window.innerHeight + 100;

    if(window.scrollY > sectionTop){

        document.querySelector(".html").style.width = "95%";
        document.querySelector(".css").style.width = "90%";
        document.querySelector(".js").style.width = "80%";
    }

});




const form = document.querySelector(".contact form");

form.addEventListener("submit", function(e){

    const name = form.querySelector("input[name='name']").value.trim();
    const email = form.querySelector("input[name='email']").value.trim();
    const message = form.querySelector("textarea").value.trim();

    if(name === "" || email === "" || message === ""){
        alert("Please fill all fields");
        e.preventDefault();
    }

});