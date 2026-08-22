/* =====================================================
   PORTFOLIO JAVASCRIPT
   Asif Nawaz
===================================================== */


/* =====================================================
   DOM READY
===================================================== */

document.addEventListener("DOMContentLoaded", () => {


    /* =================================================
       MOBILE MENU
    ================================================= */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");


    if (menuBtn && navLinks) {

        menuBtn.addEventListener("click", () => {

            navLinks.classList.toggle("open");

            const icon = menuBtn.querySelector("i");


            if (navLinks.classList.contains("open")) {

                icon.classList.remove("fa-bars");
                icon.classList.add("fa-xmark");

                menuBtn.setAttribute(
                    "aria-label",
                    "Close Menu"
                );

            } else {

                icon.classList.remove("fa-xmark");
                icon.classList.add("fa-bars");

                menuBtn.setAttribute(
                    "aria-label",
                    "Open Menu"
                );

            }

        });


        /* Close menu after clicking a link */

        document
            .querySelectorAll(".nav-links a")
            .forEach(link => {

                link.addEventListener("click", () => {

                    navLinks.classList.remove("open");

                    const icon =
                        menuBtn.querySelector("i");


                    icon.classList.remove("fa-xmark");

                    icon.classList.add("fa-bars");


                    menuBtn.setAttribute(
                        "aria-label",
                        "Open Menu"
                    );

                });

            });

    }



    /* =================================================
       TYPED JS
    ================================================= */

    const typingElement =
        document.getElementById("typing");


    if (typingElement && typeof Typed !== "undefined") {

        new Typed("#typing", {

            strings: [
                "Software Developer",
                "Web Developer",
                "Mobile App Developer",
                "Flutter Developer",
                "Frontend Developer",
                "UI/UX Enthusiast"
            ],

            typeSpeed: 60,

            backSpeed: 35,

            backDelay: 1500,

            loop: true,

            showCursor: true

        });

    }



    /* =================================================
       DARK / LIGHT MODE
    ================================================= */

    const themeToggle =
        document.getElementById("themeToggle");


    if (themeToggle) {

        const icon =
            themeToggle.querySelector("i");


        /* Load saved theme */

        const savedTheme =
            localStorage.getItem("theme");


        if (savedTheme === "light") {

            document.body.classList.add("light-mode");

            if (icon) {

                icon.classList.remove("fa-moon");

                icon.classList.add("fa-sun");

            }

        }


        /* Toggle theme */

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle(
                "light-mode"
            );


            const isLightMode =
                document.body.classList.contains(
                    "light-mode"
                );


            if (isLightMode) {

                if (icon) {

                    icon.classList.remove(
                        "fa-moon"
                    );

                    icon.classList.add(
                        "fa-sun"
                    );

                }

                localStorage.setItem(
                    "theme",
                    "light"
                );

            } else {

                if (icon) {

                    icon.classList.remove(
                        "fa-sun"
                    );

                    icon.classList.add(
                        "fa-moon"
                    );

                }

                localStorage.setItem(
                    "theme",
                    "dark"
                );

            }

        });

    }



    /* =================================================
       SCROLL REVEAL
    ================================================= */

    const revealElements =
        document.querySelectorAll(".reveal");


    if ("IntersectionObserver" in window) {

        const revealObserver =
            new IntersectionObserver(

                entries => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "show"
                            );

                            revealObserver.unobserve(
                                entry.target
                            );

                        }

                    });

                },

                {
                    threshold: 0.12
                }

            );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    } else {

        /* Fallback */

        revealElements.forEach(element => {

            element.classList.add("show");

        });

    }



    /* =================================================
       ACTIVE NAV LINK
    ================================================= */

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const navItems =
        document.querySelectorAll(
            ".nav-links a"
        );


    function updateActiveNav() {

        let current = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 180;

            const sectionHeight =
                section.offsetHeight;


            if (
                window.scrollY >= sectionTop &&
                window.scrollY <
                sectionTop + sectionHeight
            ) {

                current =
                    section.getAttribute("id");

            }

        });


        navItems.forEach(link => {

            link.classList.remove("active");


            if (
                link.getAttribute("href") ===
                "#" + current
            ) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNav,
        { passive: true }
    );


    updateActiveNav();



    /* =================================================
       PROFILE IMAGE ERROR CHECK
    ================================================= */

    const profileImage =
        document.querySelector(".profile-img");


    if (profileImage) {

        profileImage.addEventListener(
            "error",
            () => {

                console.warn(
                    "Profile image not found. Make sure profile.jpg is in the same folder as index.html."
                );

            }
        );

    }



    /* =================================================
       CERTIFICATE IMAGE EVENTS
    ================================================= */

    const certificateImage =
        document.getElementById(
            "certificateImage"
        );


    const certificateLoading =
        document.getElementById(
            "certificateLoading"
        );


    const certificateError =
        document.getElementById(
            "certificateError"
        );


    if (certificateImage) {


        certificateImage.addEventListener(
            "load",
            () => {

                if (certificateLoading) {

                    certificateLoading.style.display =
                        "none";

                }


                if (certificateError) {

                    certificateError.style.display =
                        "none";

                }


                certificateImage.style.display =
                    "block";

            }
        );


        certificateImage.addEventListener(
            "error",
            () => {

                if (certificateLoading) {

                    certificateLoading.style.display =
                        "none";

                }


                certificateImage.style.display =
                    "none";


                if (certificateError) {

                    certificateError.style.display =
                        "flex";

                }

            }
        );

    }

});



/* =====================================================
   CERTIFICATE MODAL
===================================================== */

function openCertificate(file) {

    const modal = document.getElementById("certificateModal");
    const image = document.getElementById("certificateImage");
    const loading = document.getElementById("certificateLoading");
    const error = document.getElementById("certificateError");

    if (!modal || !image) {
        console.error("Certificate modal not found.");
        return;
    }

    // Reset
    image.style.display = "none";
    image.removeAttribute("src");

    if (loading) {
        loading.style.display = "flex";
    }

    if (error) {
        error.style.display = "none";
    }

    // Open modal
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    // Create fresh image loading
    image.onload = function () {

        console.log("Certificate loaded:", file);

        if (loading) {
            loading.style.display = "none";
        }

        if (error) {
            error.style.display = "none";
        }

        image.style.display = "block";
    };

    image.onerror = function () {

        console.error("Certificate NOT FOUND:", file);

        if (loading) {
            loading.style.display = "none";
        }

        image.style.display = "none";

        if (error) {
            error.style.display = "flex";
        }
    };

    // Load image
    image.src = file;
}


/* =====================================================
   CLOSE CERTIFICATE
===================================================== */

function closeCertificate() {

    const modal = document.getElementById("certificateModal");
    const image = document.getElementById("certificateImage");
    const loading = document.getElementById("certificateLoading");
    const error = document.getElementById("certificateError");

    if (!modal) {
        return;
    }

    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");

    if (image) {
        image.onload = null;
        image.onerror = null;
        image.removeAttribute("src");
        image.style.display = "none";
    }

    if (loading) {
        loading.style.display = "none";
    }

    if (error) {
        error.style.display = "none";
    }

    document.body.style.overflow = "";
}


/* =====================================================
   CLICK OUTSIDE MODAL
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const modal = document.getElementById("certificateModal");

    if (modal) {

        modal.addEventListener("click", function (event) {

            if (event.target === modal) {
                closeCertificate();
            }

        });

    }

});


/* =====================================================
   ESCAPE KEY
===================================================== */

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        const modal = document.getElementById("certificateModal");

        if (
            modal &&
            modal.classList.contains("show")
        ) {

            closeCertificate();

        }

    }

});
// OPEN RESUME MODAL
function openResumeModal() {
    const modal = document.getElementById('resumeModal');
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden'; // Page scroll pause karne ke liye
    }
}

// CLOSE RESUME MODAL
function closeResumeModal() {
    const modal = document.getElementById('resumeModal');
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = 'auto'; // Page scroll resume karne ke liye
    }
}

// Close popup when clicking on dark backdrop outside container
window.addEventListener('click', function(e) {
    const modal = document.getElementById('resumeModal');
    if (e.target === modal) {
        closeResumeModal();
    }
});
function sendToWhatsApp(event) {
    event.preventDefault();

    const phoneNumber = "923700314065";

    const name = document.getElementById("waName").value.trim();
    const subject = document.getElementById("waSubject").value.trim();
    const message = document.getElementById("waMessage").value.trim();

    const fullText = `*Hi Asif, New Inquiry from Portfolio!* 🚀\n\n` +
                     `*Name:* ${name}\n` +
                     `*Subject:* ${subject}\n` +
                     `*Message:* ${message}`;

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(fullText)}`, "_blank");
}