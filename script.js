document.addEventListener("DOMContentLoaded", () => {
    
    // ==========================================
    // 1. TYPEWRITER EFFECT (HERO SECTION)
    // ==========================================
    const words = ["Modern Web Dev", "UI Explorer", "Frontend Engineer"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typeSpeed = 100;
    const eraseSpeed = 50;
    const delayBetweenWords = 2000; 
    
    const typewriterElement = document.querySelector(".typewriter");

    function typeEffect() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let currentSpeed = isDeleting ? eraseSpeed : typeSpeed;

        if (!isDeleting && charIndex === currentWord.length) {
            currentSpeed = delayBetweenWords; 
            isDeleting = true;
        } 
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; 
            currentSpeed = 500; 
        }

        setTimeout(typeEffect, currentSpeed);
    }

    if (typewriterElement) {
        typeEffect();
    }


    // ==========================================
    // 2. SCROLL SPY (ACTIVE NAVBAR HIGHLIGHTER)
    // ==========================================
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".navbar nav ul li a");

    window.addEventListener("scroll", () => {
        let currentSectionId = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= (sectionTop - sectionHeight / 3)) {
                currentSectionId = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active-nav");
            if (link.getAttribute("href") === `#${currentSectionId}`) {
                link.classList.add("active-nav");
            }
        });
    });


    // ==========================================
    // 3. SECURE MESSAGE GATEWAY (FORM HANDLING)
    // ==========================================
    const contactForm = document.querySelector(".contact-form-block form");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault(); 

            const userName = document.getElementById("name").value;
            const userEmail = document.getElementById("email").value;
            const userMessage = document.getElementById("message").value;

            if (userName && userEmail && userMessage) {
                alert(`Thank you, ${userName}! Your message has been received. Attiq will get back to you soon.`);
                contactForm.reset();
            } else {
                alert("Please fill out all fields before sending.");
            }
        });
    }


    // ==========================================
    // 4. SKILLS ANIMATION (SCROLL TRIGGER - REPEATABLE)
    // ==========================================
    const skillsSection = document.getElementById("skills");
    const progressFills = document.querySelectorAll(".progress-fill");

    if (skillsSection && progressFills.length > 0) {
        const skillsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    progressFills.forEach(fill => {
                        const targetWidth = fill.getAttribute("data-target");
                        fill.style.width = targetWidth;
                    });
                } else {
                    progressFills.forEach(fill => {
                        fill.style.width = "0";
                    });
                }
            });
        }, {
            threshold: 0.15 
        });

        skillsObserver.observe(skillsSection);
    }


    // ==========================================
    // 5. MOBILE HAMBURGER MENU INTERACTION
    // ==========================================
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".navbar nav");
    const navLinksList = document.querySelectorAll(".navbar nav ul li a");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("is-active");
            navMenu.classList.toggle("is-open");
        });

        navLinksList.forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("is-active");
                navMenu.classList.remove("is-open");
            });
        });
    }


    // ==========================================
    // 6. DYNAMIC LOAD MORE PROJECTS ENGINE
    // ==========================================
    // Jitne bhi extra projects dikhane hain unka data is array me store karein.
    // Agar kisi project ki image nahi hogi to code handle karega aur button chupa dega.
    const extraProjects = [
        {
            title: "Neon Matrix Rain",
            description: "A high-octane, procedurally generated animation project featuring flowing code streams, fluid motion physics, and customizable glowing aesthetics.",
            imageSrc: "images/matrix-rain.PNG", // Agar image na ho to property khali chor dena ""
            glowClass: "dark-pink-glow",
            github: "https://github.com/attiqurrehmancoding-oss/Neon-Matrix-Rain",
            live: "https://neon-matrix-rain.vercel.app",
            tags: ["HTML5 Canvas", "CSS3", "JavaScript"]
        },
        {
            title: "Sine Wave Ribbon",
            description: "A hypnotic, rhythmic animation suite where light particles pulsate in perfect harmony with complex sine wave mathematical patterns.",
            imageSrc: "images/sine-wave-ribbon.PNG",
            glowClass: "dark-blue-glow",
            github: "https://github.com/attiqurrehmancoding-oss/Sine-Wave-Ribbon",
            live: "https://sine-wave-ribbon.vercel.app",
            tags: ["HTML5 Canvas", "CSS3", "JavaScript"]
        },
        {
            title: "Quantum Neural Engine",
            description: "An advanced visual simulation engine utilizing fluid flow-field algorithms to create stunning, responsive, and interactive particle animations.",
            imageSrc: "images/quantum-neural-engine.PNG",
            glowClass: "dark-cyan-glow",
            github: "https://github.com/attiqurrehmancoding-oss/Quantum-Fluid-Flow-Field",
            live: "https://quantum-flow-field.vercel.app",
            tags: ["HTML5 Canvas", "CSS3", "JavaScript"]
        }
        // Aap yahan mazeed 3 ya jitne chahein projects add kar sakte hain...
    ];

    let currentProjectIndex = 0;
    const cardsPerLoad = 3;
    const loadMoreBtn = document.getElementById("load-more-btn");
    const projectsGrid = document.getElementById("projects-grid");

    if (loadMoreBtn && projectsGrid) {
        loadMoreBtn.addEventListener("click", () => {
            let loadedThisTurn = 0;

            // Loop max 3 valid projects load karne ke liye chlegi
            while (loadedThisTurn < cardsPerLoad && currentProjectIndex < extraProjects.length) {
                const project = extraProjects[currentProjectIndex];

                // Strict Check: Card sirf tabhi banega agar valid image string majood ho
                if (project.imageSrc && project.imageSrc.trim() !== "") {
                    
                    // Tags HTML Generation
                    const tagsHTML = project.tags.map(tag => `<span class="tag">${tag}</span>`).join("");

                    // Card DOM Structure Generation
                    const cardElement = document.createElement("div");
                    cardElement.className = "project-card";
                    cardElement.innerHTML = `
                        <div class="project-img-container ${project.glowClass}">
                            <img src="${project.imageSrc}" alt="${project.title}" class="project-img">
                            <div class="project-overlay">
                                <a href="${project.github}" target="_blank" class="overlay-icon" title="GitHub Repository"><i class="fab fa-github"></i></a>
                                <a href="${project.live}" target="_blank" class="overlay-icon" title="Live Project"><i class="fas fa-external-link-alt"></i></a>
                            </div>
                        </div>
                        <div class="project-details">
                            <h3>${project.title}</h3>
                            <p>${project.description}</p>
                            <div class="project-tags">
                                ${tagsHTML}
                            </div>
                        </div>
                    `;

                    projectsGrid.appendChild(cardElement);
                    loadedThisTurn++;
                }

                currentProjectIndex++; // Array ke agle item par shift ho jao
            }

            // Agar array mukammal khatam ho chuki ho ya mazeed valid images wale links na hon to button hide krdo
            const structuralRemaining = extraProjects.slice(currentProjectIndex).some(p => p.imageSrc && p.imageSrc.trim() !== "");
            if (!structuralRemaining) {
                loadMoreBtn.style.display = "none";
            }
        });
    }

});