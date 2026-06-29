/*===============================
BACK TO TOP
================================*/

.backTop{

    position:fixed;

    right:30px;

    bottom:30px;

    width:55px;

    height:55px;

    border:none;

    border-radius:50%;

    background:#2563EB;

    color:white;

    font-size:24px;

    cursor:pointer;

    opacity:0;

    visibility:hidden;

    transition:.35s;

    box-shadow:0 10px 25px rgba(37,99,235,.3);

    z-index:9999;

}

.backTop.active{

    opacity:1;

    visibility:visible;

}

.backTop:hover{

    background:#0A2342;

    transform:translateY(-5px);

}

/*====================================================
        HERO IMAGE FLOAT EFFECT
====================================================*/

const heroImage = document.querySelector(".hero-image img");

if(heroImage){

    let position = 0;

    function floatingAnimation(){

        position += 0.02;

        heroImage.style.transform =
        `translateY(${Math.sin(position) * 10}px)`;

        requestAnimationFrame(floatingAnimation);

    }

    floatingAnimation();

}

/*====================================================
        BUTTON RIPPLE EFFECT
====================================================*/

const buttons = document.querySelectorAll(
".primary-btn,.secondary-btn"
);

buttons.forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-4px) scale(1.03)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translateY(0) scale(1)";

    });

});

/*====================================================
        SERVICE CARD HOVER
====================================================*/

const serviceCards =
document.querySelectorAll(".service-card");

serviceCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.boxShadow =
        "0 25px 50px rgba(0,0,0,.15)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.boxShadow = "";

    });

});

/*====================================================
        PORTFOLIO CARD EFFECT
====================================================*/

const portfolioCards =
document.querySelectorAll(".portfolio-card");

portfolioCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform =
        "translateY(-15px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform =
        "translateY(0px)";

    });

});

/*====================================================
        NAVBAR ACTIVE LINK
====================================================*/

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop-120;

        if(pageYOffset>=sectionTop){

            current = section.getAttribute("class");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(

            current &&
            link.textContent
            .toLowerCase()
            .includes(current.split(" ")[0]
            .toLowerCase())

        ){

            link.classList.add("active");

        }

    });

});

/*====================================================
        CONTACT INPUT EFFECT
====================================================*/

const inputs =
document.querySelectorAll(
".contact-form input,.contact-form textarea"
);

inputs.forEach(input=>{

    input.addEventListener("focus",()=>{

        input.style.boxShadow =
        "0 0 15px rgba(37,99,235,.25)";

    });

    input.addEventListener("blur",()=>{

        input.style.boxShadow="none";

    });

});

/*====================================================
        NEWSLETTER VALIDATION
====================================================*/

const newsletter =
document.querySelector(".newsletter form");

if(newsletter){

    newsletter.addEventListener("submit",(e)=>{

        e.preventDefault();

        const email =
        newsletter.querySelector("input");

        const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(regex.test(email.value)){

            alert(
            "Thank you for subscribing!"
            );

            newsletter.reset();

        }

        else{

            alert(
            "Please enter a valid email address."
            );

        }

    });

}

/*====================================================
        RANDOM HERO TAG COLOR
====================================================*/

const heroTag =
document.querySelector(".hero-tag");

if(heroTag){

    const colors=[

        "#F4B400",

        "#22C55E",

        "#3B82F6",

        "#EC4899"

    ];

    let i=0;

    setInterval(()=>{

        heroTag.style.color=colors[i];

        i++;

        if(i>=colors.length){

            i=0;

        }

    },2500);

}