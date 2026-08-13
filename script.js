/* =====================================================
   GOLDEN CROWN ACADEMY
   MAIN JAVASCRIPT
===================================================== */


/* =====================================================
   MOBILE MENU
===================================================== */

const menuToggle =
    document.getElementById("menuToggle");

const navbar =
    document.getElementById("navbar");


if(menuToggle && navbar){

    menuToggle.addEventListener(
        "click",
        function(){

            navbar.classList.toggle("show");


            if(navbar.classList.contains("show")){

                menuToggle.innerHTML = "✕";

            }else{

                menuToggle.innerHTML = "☰";

            }

        }
    );

}


/* =====================================================
   CLOSE MENU AFTER NAVIGATION
===================================================== */

const navLinks =
    document.querySelectorAll(
        ".navbar a"
    );


navLinks.forEach(
    function(link){

        link.addEventListener(
            "click",
            function(){

                if(navbar){

                    navbar.classList.remove(
                        "show"
                    );

                }


                if(menuToggle){

                    menuToggle.innerHTML =
                        "☰";

                }

            }
        );

    }
);


/* =====================================================
   CURRENT YEAR
===================================================== */

const year =
    document.getElementById("year");


if(year){

    year.textContent =
        new Date().getFullYear();

}


/* =====================================================
   SCROLL REVEAL ANIMATION
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".reveal"
    );


const revealObserver =
    new IntersectionObserver(

        function(entries){

            entries.forEach(
                function(entry){

                    if(
                        entry.isIntersecting
                    ){

                        entry.target.classList.add(
                            "show"
                        );

                        revealObserver.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },

        {
            threshold:0.12
        }

    );


revealElements.forEach(
    function(element){

        revealObserver.observe(
            element
        );

    }
);


/* =====================================================
   CONTACT FORM
===================================================== */

const contactForm =
    document.getElementById(
        "contactForm"
    );


if(contactForm){

    contactForm.addEventListener(
        "submit",
        function(event){

            event.preventDefault();


            const name =
                document.getElementById(
                    "name"
                ).value.trim();


            const phone =
                document.getElementById(
                    "phone"
                ).value.trim();


            const classLevel =
                document.getElementById(
                    "classLevel"
                ).value;


            const messageBox =
                document.getElementById(
                    "formMessage"
                );


            if(
                name === "" ||
                phone === "" ||
                classLevel === ""
            ){

                messageBox.textContent =
                    "Please complete all required fields.";

                messageBox.style.color =
                    "#c0392b";

                return;

            }


            messageBox.textContent =
                "Thank you, " +
                name +
                ". Your enquiry has been received. Please call the school to complete your admission enquiry.";

            messageBox.style.color =
                "#16803c";


            contactForm.reset();

        }
    );

}


/* =====================================================
   ACTIVE NAVIGATION WHILE SCROLLING
===================================================== */

const sections =
    document.querySelectorAll(
        "section[id]"
    );


const sectionObserver =
    new IntersectionObserver(

        function(entries){

            entries.forEach(
                function(entry){

                    if(
                        entry.isIntersecting
                    ){

                        const id =
                            entry.target.getAttribute(
                                "id"
                            );


                        navLinks.forEach(
                            function(link){

                                link.classList.remove(
                                    "active"
                                );


                                if(
                                    link.getAttribute(
                                        "href"
                                    ) === "#" + id
                                ){

                                    link.classList.add(
                                        "active"
                                    );

                                }

                            }
                        );

                    }

                }
            );

        },

        {
            threshold:0.35
        }

    );


sections.forEach(
    function(section){

        sectionObserver.observe(
            section
        );

    }
);


/* =====================================================
   HEADER SHADOW
===================================================== */

const header =
    document.querySelector(
        ".header"
    );


window.addEventListener(
    "scroll",
    function(){

        if(!header){

            return;

        }


        if(window.scrollY > 20){

            header.style.boxShadow =
                "0 5px 25px rgba(0,0,0,.18)";

        }else{

            header.style.boxShadow =
                "0 4px 20px rgba(0,0,0,.10)";

        }

    }
);


