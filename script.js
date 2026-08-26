/* =====================================================
   RAKHI QUEST
   SHINCHAN EDITION
===================================================== */


let sisterName = "Sister";


/* =====================================================
   CREATE STARS
===================================================== */

function createStars(){

    const container =
        document.getElementById("stars");


    for(let i = 0; i < 100; i++){

        const star =
            document.createElement("div");


        star.className = "star";


        star.style.left =
            Math.random() * 100 + "%";


        star.style.top =
            Math.random() * 100 + "%";


        const size =
            Math.random() * 3 + 1;


        star.style.width =
            size + "px";


        star.style.height =
            size + "px";


        star.style.animationDelay =
            Math.random() * 3 + "s";


        container.appendChild(star);

    }

}


/* =====================================================
   PAGE NAVIGATION
===================================================== */

function goTo(pageNumber){

    document
        .querySelectorAll(".page")
        .forEach(page => {

            page.classList.remove("active");

        });


    const target =
        document.getElementById(
            "page" + pageNumber
        );


    if(target){

        target.classList.add("active");

    }


    window.scrollTo(0,0);

}


/* =====================================================
   LOGIN
===================================================== */

function login(){

    const username =
        document
        .getElementById("username")
        .value
        .trim();


    const password =
        document
        .getElementById("password")
        .value
        .trim();


    const message =
        document
        .getElementById("loginMessage");


    if(username === ""){

        message.style.color =
            "#ff5c83";


        message.innerText =
            "❌ Sister name required!";


        shakeLogin();

        return;

    }


    if(password === ""){

        message.style.color =
            "#ff5c83";


        message.innerText =
            "❌ Secret password required!";


        shakeLogin();

        return;

    }


    /*
        This is a FUN login.
        Any password is accepted.
    */


    sisterName = username;


    message.style.color =
        "#54dd83";


    message.innerText =
        "✓ Identity confirmed. Sister detected!";


    setTimeout(() => {

        updateName();

        goTo(2);

        showToast(
            "🪢 Welcome to Sister HQ!"
        );

    },1000);

}


/* =====================================================
   PASSWORD HINT
===================================================== */

function guestLogin(){

    const message =
        document
        .getElementById("loginMessage");


    message.style.color =
        "#ff71ca";


    message.innerText =
        "💡 Hint: Something you crave! 😂";


    document
        .getElementById("password")
        .value =
        "cravings";

}


/* =====================================================
   SHAKE LOGIN
===================================================== */

function shakeLogin(){

    const card =
        document.querySelector(
            ".login-card"
        );


    card.animate(

        [

            {
                transform:
                "translateX(0)"
            },

            {
                transform:
                "translateX(-10px)"
            },

            {
                transform:
                "translateX(10px)"
            },

            {
                transform:
                "translateX(-10px)"
            },

            {
                transform:
                "translateX(0)"
            }

        ],

        {

            duration:400

        }

    );

}


/* =====================================================
   UPDATE NAME
===================================================== */

function updateName(){

    document
        .getElementById("sisterName")
        .innerText =
        sisterName;


    document
        .getElementById("certificateName")
        .innerText =
        sisterName;

}


/* =====================================================
   TOAST
===================================================== */

function showToast(text){

    const toast =
        document.getElementById("toast");


    const toastText =
        document.getElementById(
            "toastText"
        );


    toastText.innerText =
        text;


    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    },2200);

}


/* =====================================================
   STORY PANEL MESSAGES
===================================================== */

function panelMessage(number){

    const popup =
        document.getElementById(
            "comicText"
        );


    const messages = {

        1:
        "And that's where the madness begins... 😂",

        2:
        "Shinchan has entered maximum chaos mode! 💥",

        3:
        "Sibling rule: fight first, laugh later. 😂❤️",

        4:
        "No matter what happens, brothers and sisters stick together. 🪢❤️"

    };


    popup.innerText =
        messages[number];


    document
        .getElementById("comicPopup")
        .scrollIntoView({

            behavior:"smooth",

            block:"center"

        });

}


/* =====================================================
   OPEN LETTER
===================================================== */

function openLetter(){

    const envelope =
        document.getElementById(
            "envelope"
        );


    const letter =
        document.getElementById(
            "realLetter"
        );


    envelope.style.display =
        "none";


    letter.style.display =
        "block";


    showToast(
        "💌 Secret message unlocked!"
    );

}


/* =====================================================
   PRINT CERTIFICATE
===================================================== */

function printCertificate(){

    window.print();

}


/* =====================================================
   KEYBOARD SHORTCUTS
===================================================== */

document.addEventListener(
    "keydown",
    function(event){

        /*
            ESC = go back to previous
            page where appropriate
        */

        if(event.key === "Escape"){

            goTo(1);

        }

    }
);


/* =====================================================
   START
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function(){

        createStars();

    }
);