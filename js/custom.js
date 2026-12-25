/* ==========================================================================
   Sai Srinath Devarapalli — Developer Portfolio Scripts
   Lightweight, accessible vanilla JS with zero legacy plugin dependencies
   ========================================================================== */

(function () {
    "use strict";

    /* ----------------------------------------------------------------------
       Project Data (used by screenshot carousel modal)
       ---------------------------------------------------------------------- */
    const projectsData = {
        "inspectra": {
            title: "Inspectra — Code Review & Debugging Workspace",
            description:
                "A full-stack code review and debugging workspace designed to organize projects, code review activity, and development workflows.",
            technologies: ["ASP.NET Core", "React", "TypeScript", "MongoDB", "Python/FastAPI"],
            highlights: [
                "Developed an ASP.NET Core backend and React frontend.",
                "Worked with MongoDB-backed project data.",
                "Built project workflows, editor-oriented screens, and execution-history views.",
                "Developed dashboard components and integrated frontend/backend application workflows."
            ],
            screenshots: [
                { src: "img/portfolio/inspectra.png", alt: "Inspectra workspace dashboard showing projects and recent runs" },
                { src: "img/portfolio/inspectra-2.png", alt: "Inspectra project detail view with files and run history" },
                { src: "img/portfolio/inspectra-3.png", alt: "Inspectra code editor screen with integrated terminal output" }
            ],
            github: "https://github.com/srinath41/Inspectra",
            demo: null
        },
        "team-pm": {
            title: "Team Project Management System",
            description:
                "A full-stack project and task management web application with authentication, role-based access, and responsive dashboards.",
            technologies: ["ASP.NET Core", "React", "JWT", "MongoDB"],
            highlights: [
                "Developed project and task management functionality.",
                "Implemented Repository-Service-Controller architecture.",
                "Integrated JWT authentication and role-based authorization.",
                "Developed REST APIs for projects, tasks, and users.",
                "Built React dashboards with protected routes, Context API, filtering, and sorting."
            ],
            screenshots: [
                { src: "img/portfolio/PMSystem6.png", alt: "Team Project Management System projects overview dashboard" },
                { src: "img/portfolio/PMSystem5.png", alt: "Team Project Management System user management table" },
                { src: "img/portfolio/PMSystem2.png", alt: "Team Project Management System landing page" },
                { src: "img/portfolio/PMSystem3.png", alt: "Team Project Management System sign-in screen" },
                { src: "img/portfolio/PMSystem4.png", alt: "Team Project Management System registration view" },
                { src: "img/portfolio/PMSystem7.png", alt: "Team Project Management System task view" },
                { src: "img/portfolio/PMSystem8.png", alt: "Team Project Management System workflow view" }
            ],
            github: "https://github.com/srinath41/WebDev-Training-Capsitech",
            demo: null
        },
        "plant-disease": {
            title: "Plant Disease Detection & Treatment Suggestion System",
            description:
                "A deep learning web application that classifies plant leaf diseases across five crops and provides treatment and prevention suggestions.",
            technologies: ["Python", "TensorFlow", "Keras", "CNN", "OpenCV", "Flask"],
            highlights: [
                "Developed image classification workflows for Corn, Cotton, Grape, Potato, and Tomato.",
                "Used TensorFlow, Keras, and OpenCV for image processing and prediction.",
                "Integrated a JSON-based treatment and prevention suggestion component.",
                "Built a responsive web interface for image upload and result visualization."
            ],
            screenshots: [
                { src: "img/portfolio/PlantDoc.png", alt: "Plant Disease Detection System home interface" },
                { src: "img/portfolio/PlantDoc-4.png", alt: "Plant Disease Detection crop selection screen" },
                { src: "img/portfolio/PlantDoc-2.png", alt: "Plant Disease Detection upload workflow" },
                { src: "img/portfolio/PlantDoc-3.png", alt: "Plant Disease Detection leaf classification view" },
                { src: "img/portfolio/PlantDoc-5.png", alt: "Plant Disease Detection prediction screen" },
                { src: "img/portfolio/PlantDoc-6.png", alt: "Plant Disease Detection treatment suggestions" },
                { src: "img/portfolio/PlantDoc-7.png", alt: "Plant Disease Detection prevention guidance" },
                { src: "img/portfolio/PlantDoc-8.png", alt: "Plant Disease Detection diagnosis results" }
            ],
            github: "https://github.com/srinath41/Plant-Disease-Detection-System",
            demo: null
        },
        "little-lemon": {
            title: "Little Lemon Restaurant Application",
            description:
                "A Django-based restaurant web application featuring menu browsing, table reservations, and SQLite-backed data management.",
            technologies: ["Python", "Django", "HTML", "CSS", "SQLite"],
            highlights: [
                "Developed a Django-based restaurant application.",
                "Implemented menu and booking models using Django ORM.",
                "Created reservation workflows using ModelForms.",
                "Built responsive pages using Django templates and URL routing."
            ],
            screenshots: [
                { src: "img/portfolio/littlelemon.png", alt: "Little Lemon restaurant home page" },
                { src: "img/portfolio/littlelemon3.png", alt: "Little Lemon menu browsing page" },
                { src: "img/portfolio/littlelemon4.png", alt: "Little Lemon table booking form" }
            ],
            github: null,
            demo: "https://iamsrinathdev.pythonanywhere.com/"
        }
    };

    /* ----------------------------------------------------------------------
       Header Scroll State, Active Nav Link, Mobile Drawer
       ---------------------------------------------------------------------- */
    const header = document.getElementById("siteHeader");
    const navToggle = document.getElementById("navToggle");
    const navLinksWrap = document.getElementById("navLinks");
    const navLinks = Array.from(document.querySelectorAll('#navLinks a[href^="#"]'));
    const sections = navLinks
        .map(link => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

    function updateHeaderState() {
        if (!header) return;
        header.classList.toggle("scrolled", window.scrollY > 20);
    }

    function updateActiveNav() {
        const scrollPos = window.scrollY + (header ? header.offsetHeight + 48 : 110);
        let currentId = sections.length ? sections[0].id : "";

        for (const section of sections) {
            if (section.offsetTop <= scrollPos) {
                currentId = section.id;
            }
        }

        // If at very bottom, highlight last section
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && sections.length) {
            currentId = sections[sections.length - 1].id;
        }

        navLinks.forEach(link => {
            const isActive = link.getAttribute("href") === `#${currentId}`;
            link.classList.toggle("active", isActive);
            if (isActive) {
                link.setAttribute("aria-current", "true");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    }

    function closeMobileNav() {
        if (!navToggle || !navLinksWrap) return;
        navLinksWrap.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
    }

    if (navToggle && navLinksWrap) {
        navToggle.addEventListener("click", () => {
            const isOpen = navLinksWrap.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMobileNav);
        });

        document.addEventListener("click", e => {
            if (
                navLinksWrap.classList.contains("is-open") &&
                !navLinksWrap.contains(e.target) &&
                !navToggle.contains(e.target)
            ) {
                closeMobileNav();
            }
        });
    }

    window.addEventListener("scroll", () => {
        updateHeaderState();
        updateActiveNav();
    }, { passive: true });

    updateHeaderState();
    updateActiveNav();

    /* ----------------------------------------------------------------------
       Project Screenshot Carousel Modal
       ---------------------------------------------------------------------- */
    const projectModal = document.getElementById("projectModal");
    const projectModalClose = document.getElementById("projectModalClose");
    const carouselTrack = document.getElementById("carouselTrack");
    const carouselDots = document.getElementById("carouselDots");
    const carouselCounter = document.getElementById("carouselCounter");
    const carouselPrev = document.getElementById("carouselPrev");
    const carouselNext = document.getElementById("carouselNext");
    const modalTitle = document.getElementById("modalProjectTitle");
    const modalDesc = document.getElementById("modalProjectDesc");
    const modalTech = document.getElementById("modalProjectTech");
    const modalHighlights = document.getElementById("modalProjectHighlights");
    const modalGithub = document.getElementById("modalProjectGithub");
    const modalDemo = document.getElementById("modalProjectDemo");

    let currentSlides = [];
    let currentIndex = 0;
    let lastFocusedEl = null;

    function updateCarousel() {
        if (!carouselTrack) return;
        carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;

        if (carouselCounter) {
            carouselCounter.textContent = `${currentIndex + 1} / ${currentSlides.length}`;
        }

        if (carouselDots) {
            Array.from(carouselDots.children).forEach((dot, idx) => {
                dot.classList.toggle("active", idx === currentIndex);
            });
        }
    }

    function goToSlide(index) {
        if (!currentSlides.length) return;
        currentIndex = (index + currentSlides.length) % currentSlides.length;
        updateCarousel();
    }

    function openProjectModal(projectId, triggerEl) {
        const project = projectsData[projectId];
        if (!project || !projectModal) return;

        lastFocusedEl = triggerEl || document.activeElement;

        modalTitle.textContent = project.title;
        modalDesc.textContent = project.description;

        modalTech.innerHTML = "";
        project.technologies.forEach(tech => {
            const chip = document.createElement("span");
            chip.className = "stack-chip";
            chip.textContent = tech;
            modalTech.appendChild(chip);
        });

        modalHighlights.innerHTML = "";
        project.highlights.forEach(text => {
            const li = document.createElement("li");
            li.textContent = text;
            modalHighlights.appendChild(li);
        });

        if (project.github) {
            modalGithub.href = project.github;
            modalGithub.classList.remove("is-hidden");
        } else {
            modalGithub.classList.add("is-hidden");
        }

        if (project.demo) {
            modalDemo.href = project.demo;
            modalDemo.classList.remove("is-hidden");
        } else {
            modalDemo.classList.add("is-hidden");
        }

        currentSlides = project.screenshots || [];
        currentIndex = 0;
        carouselTrack.innerHTML = "";
        carouselDots.innerHTML = "";

        currentSlides.forEach((shot, i) => {
            const slide = document.createElement("div");
            slide.className = "carousel-slide";
            const img = document.createElement("img");
            img.src = shot.src;
            img.alt = shot.alt;
            img.loading = i === 0 ? "eager" : "lazy";
            slide.appendChild(img);
            carouselTrack.appendChild(slide);

            const dot = document.createElement("button");
            dot.type = "button";
            dot.className = "carousel-dot" + (i === 0 ? " active" : "");
            dot.setAttribute("aria-label", `View screenshot ${i + 1}`);
            dot.addEventListener("click", () => goToSlide(i));
            carouselDots.appendChild(dot);
        });

        const hasMultiple = currentSlides.length > 1;
        carouselPrev.classList.toggle("is-hidden", !hasMultiple);
        carouselNext.classList.toggle("is-hidden", !hasMultiple);
        carouselDots.classList.toggle("is-hidden", !hasMultiple);
        carouselCounter.classList.toggle("is-hidden", !hasMultiple);
        updateCarousel();

        projectModal.classList.add("is-open");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (projectModalClose) projectModalClose.focus();
    }

    function closeProjectModal() {
        if (!projectModal || !projectModal.classList.contains("is-open")) return;
        projectModal.classList.remove("is-open");
        projectModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
            lastFocusedEl.focus();
        }
    }

    document.querySelectorAll("[data-project-open]").forEach(btn => {
        btn.addEventListener("click", () => {
            openProjectModal(btn.getAttribute("data-project-open"), btn);
        });
    });

    if (projectModalClose) projectModalClose.addEventListener("click", closeProjectModal);
    if (carouselPrev) carouselPrev.addEventListener("click", () => goToSlide(currentIndex - 1));
    if (carouselNext) carouselNext.addEventListener("click", () => goToSlide(currentIndex + 1));

    if (projectModal) {
        projectModal.addEventListener("click", e => {
            if (e.target === projectModal) closeProjectModal();
        });

        let touchStartX = 0;
        const mediaEl = projectModal.querySelector(".modal-media");
        if (mediaEl) {
            mediaEl.addEventListener("touchstart", e => {
                touchStartX = e.touches[0].clientX;
            }, { passive: true });
            mediaEl.addEventListener("touchend", e => {
                const diff = touchStartX - e.changedTouches[0].clientX;
                if (Math.abs(diff) > 40) {
                    goToSlide(currentIndex + (diff > 0 ? 1 : -1));
                }
            }, { passive: true });
        }
    }

    /* ----------------------------------------------------------------------
       Local Certificate Preview Modal (for Wipro TalentNext scanned image)
       ---------------------------------------------------------------------- */
    const certModal = document.getElementById("certModal");
    const certModalClose = document.getElementById("certModalClose");
    const certModalImg = document.getElementById("certModalImg");
    const certModalTitle = document.getElementById("certModalTitle");
    const certModalSub = document.getElementById("certModalSub");
    let lastCertTrigger = null;

    function openCertModal(src, title, sub, triggerEl) {
        if (!certModal || !certModalImg) return;
        lastCertTrigger = triggerEl || document.activeElement;
        certModalImg.src = src;
        certModalImg.alt = title;
        certModalTitle.textContent = title;
        certModalSub.textContent = sub || "";
        certModal.classList.add("is-open");
        certModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (certModalClose) certModalClose.focus();
    }

    function closeCertModal() {
        if (!certModal || !certModal.classList.contains("is-open")) return;
        certModal.classList.remove("is-open");
        certModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastCertTrigger && typeof lastCertTrigger.focus === "function") {
            lastCertTrigger.focus();
        }
    }

    document.querySelectorAll("[data-cert-preview]").forEach(btn => {
        btn.addEventListener("click", () => {
            openCertModal(
                btn.getAttribute("data-cert-preview"),
                btn.getAttribute("data-cert-title"),
                btn.getAttribute("data-cert-sub"),
                btn
            );
        });
    });

    if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
    if (certModal) {
        certModal.addEventListener("click", e => {
            if (e.target === certModal) closeCertModal();
        });
    }

    document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
            closeProjectModal();
            closeCertModal();
            closeMobileNav();
        }
        if (projectModal && projectModal.classList.contains("is-open")) {
            if (e.key === "ArrowRight") goToSlide(currentIndex + 1);
            if (e.key === "ArrowLeft") goToSlide(currentIndex - 1);
        }
    });

    /* ----------------------------------------------------------------------
       Contact Form Submission (preserves existing Getform endpoint)
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("formStatus");
    const submitBtn = document.getElementById("contactSubmit");

    function showFormStatus(type, message) {
        if (!formStatus) return;
        formStatus.textContent = message;
        formStatus.className = `form-status is-visible form-status--${type}`;
    }

    if (contactForm) {
        contactForm.addEventListener("submit", async e => {
            e.preventDefault();
            if (formStatus) formStatus.className = "form-status";

            const formData = new FormData(contactForm);
            const name = String(formData.get("name") || "").trim();
            const email = String(formData.get("email") || "").trim();
            const message = String(formData.get("message") || "").trim();

            if (!name || name.length < 2) {
                showFormStatus("error", "Please enter your name (at least 2 characters).");
                return;
            }
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showFormStatus("error", "Please enter a valid email address.");
                return;
            }
            if (!message) {
                showFormStatus("error", "Please enter a message before sending.");
                return;
            }

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Sending...";
            }

            try {
                const response = await fetch("https://getform.io/f/bpjmkdxb", {
                    method: "POST",
                    body: formData,
                    headers: { Accept: "application/json" }
                });
                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }
                contactForm.reset();
                showFormStatus("success", "Message sent. Thank you for reaching out — I will get back to you soon.");
            } catch {
                showFormStatus("error", "Could not send your message right now. Please email me directly at devarapallisrinath8@gmail.com.");
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Send Message";
                }
            }
        });
    }
})();
