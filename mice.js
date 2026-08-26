const menuBtn=document.getElementById("menuBtn");
const navbar=document.getElementById("navbar");

menuBtn.addEventListener("click",()=>navbar.classList.toggle("active"));

document.querySelectorAll("#navbar a").forEach(link=>{
    link.addEventListener("click",()=>navbar.classList.remove("active"));
});

document.getElementById("year").textContent=new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit",function(event){
    event.preventDefault();

    const name=document.getElementById("name").value.trim();
    const phone=document.getElementById("phone").value.trim();
    const course=document.getElementById("course").value;
    const message=document.getElementById("message").value.trim();

    if(!name || !phone || !course){
        alert("Please fill all required details.");
        return;
    }

    const whatsappNumber="917463925598";
    const text=
        "Hello MICE Computer Centre,%0A%0A"+
        "I want information about admission.%0A%0A"+
        "Name: "+encodeURIComponent(name)+"%0A"+
        "Mobile: "+encodeURIComponent(phone)+"%0A"+
        "Course: "+encodeURIComponent(course)+"%0A"+
        "Message: "+encodeURIComponent(message);

    window.open("https://wa.me/"+whatsappNumber+"?text="+text,"_blank");
    this.reset();
});

const cards=document.querySelectorAll(".course-card,.why-card,.about-box,.contact-box");
const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";
        }
    });
},{threshold:.12});

cards.forEach(card=>{
    card.style.opacity="0";
    card.style.transform="translateY(25px)";
    card.style.transition="opacity .6s ease,transform .6s ease";
    observer.observe(card);
});
