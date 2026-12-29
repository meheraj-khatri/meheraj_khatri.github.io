"use strict";

document.addEventListener("DOMContentLoaded", () => {

    // ======================================
    // ACTIVE NAVIGATION
    // ======================================

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach((link) => {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

            link.setAttribute("aria-current", "page");

        } else {

            link.classList.remove("active");

            link.removeAttribute("aria-current");

        }

    });


    // ======================================
    // AUTOMATIC COPYRIGHT YEAR
    // ======================================

    const currentYear = new Date().getFullYear();

    document.querySelectorAll(".year").forEach((element) => {

        element.textContent = currentYear;

    });


    // ======================================
    // PROJECT FILTERS
    // ======================================

    const filterButtons =
        document.querySelectorAll(".filter-btn");

    const projectCards =
        document.querySelectorAll(".project-card");

    function filterProjects(selectedCategory) {

        filterButtons.forEach((button) => {

            const isActive =
                button.dataset.filter === selectedCategory;

            button.classList.toggle("active", isActive);

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });

        projectCards.forEach((card) => {

            const categories =
                (card.dataset.category || "").split(" ");

            const shouldShow =
                selectedCategory === "all" ||
                categories.includes(selectedCategory);

            card.hidden = !shouldShow;

        });

    }

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            filterProjects(button.dataset.filter);

        });

    });


    // ======================================
    // HANDLE DIRECT PROJECT LINKS
    // ======================================

    function revealLinkedProject() {

        const hash = window.location.hash;

        if (!hash) {
            return;
        }

        const target = document.getElementById(
            hash.substring(1)
        );

        if (!target) {
            return;
        }

        if (target.classList.contains("project-card")) {

            filterProjects("all");

            target.scrollIntoView({
                block: "start"
            });

        }

    }

    window.addEventListener(
        "hashchange",
        revealLinkedProject
    );

    revealLinkedProject();


    // ======================================
    // PROJECT FILTER KEYBOARD SHORTCUT
    // ======================================

    document.addEventListener("keydown", (event) => {

        if (
            event.key === "Escape" &&
            filterButtons.length > 0
        ) {

            filterProjects("all");

        }

    });


    // ======================================
    // CONSOLE MESSAGE
    // ======================================

    console.log(
        "%cMK. / PORTFOLIO",
        "color: #a5adff; font-size: 20px; font-weight: bold;"
    );

    console.log(
        "%cSoftware Engineering | AI Systems | Research",
        "color: #bef264; font-size: 13px;"
    );

    console.log(
        "GitHub: https://github.com/meherajkhatri"
    );

});