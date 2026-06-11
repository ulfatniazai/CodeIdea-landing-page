// ===============================
// SMOOTH SCROLL NAVIGATION (IMPROVED)
// ===============================

const navItems = document.querySelectorAll(".nav-links li");

navItems.forEach(item => {
    item.addEventListener("click", () => {
        const target = item.innerText.toLowerCase();

        const section = document.querySelector(`.${target}`);

        if (section) {
            section.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


// ===============================
// HERO BUTTON SCROLL
// ===============================

const primaryBtn = document.querySelector(".primary");

primaryBtn.addEventListener("click", () => {
    document.querySelector(".features").scrollIntoView({
        behavior: "smooth"
    });
});


// ===============================
// ACTIVE NAV HIGHLIGHT ON SCROLL
// (Professional UX feature)
// ===============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.classList[0];
        }
    });

    navItems.forEach(item => {
        item.classList.remove("active");

        if (item.innerText.toLowerCase() === current) {
            item.classList.add("active");
        }
    });
});


// ===============================
// SCROLL REVEAL ANIMATION (SMOOTHER)
// ===============================

const revealElements = document.querySelectorAll(
    ".feature, .box, .testimonial"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all 0.6s ease-out";
    revealObserver.observe(el);
});


// ===============================
// NAVBAR BLUR ON SCROLL (MODERN EFFECT)
// ===============================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.position = "fixed";
        navbar.style.top = "0";
        navbar.style.width = "100%";
        navbar.style.background = "rgba(10, 10, 20, 0.7)";
        navbar.style.backdropFilter = "blur(12px)";
        navbar.style.zIndex = "1000";
        navbar.style.transition = "0.3s";
    } else {
        navbar.style.position = "relative";
        navbar.style.background = "transparent";
    }
});


// ===============================
// BUTTON PRESS ANIMATION (UI FEEL)
// ===============================

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("mousedown", () => {
        btn.style.transform = "scale(0.96)";
    });

    btn.addEventListener("mouseup", () => {
        btn.style.transform = "scale(1)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });
});


// ===============================
// SIMPLE FLOATING BACKGROUND EFFECT
// ===============================

const createFloatingCircle = () => {
    const circle = document.createElement("div");

    circle.style.position = "absolute";
    circle.style.width = "20px";
    circle.style.height = "20px";
    circle.style.borderRadius = "50%";
    circle.style.background = "rgba(0, 212, 255, 0.2)";
    circle.style.left = Math.random() * window.innerWidth + "px";
    circle.style.top = window.innerHeight + "px";
    circle.style.zIndex = "0";

    document.body.appendChild(circle);

    let position = window.innerHeight;

    const float = setInterval(() => {
        position -= 2;
        circle.style.top = position + "px";

        if (position < -50) {
            clearInterval(float);
            circle.remove();
        }
    }, 20);
};

// Create floating elements every 2 seconds
setInterval(createFloatingCircle, 2000);


// ===============================
// OPTIONAL: SIMPLE HERO FADE-IN EFFECT
// ===============================

window.addEventListener("load", () => {
    document.querySelector(".hero-content").style.opacity = "0";
    document.querySelector(".hero-content").style.transform = "translateY(30px)";

    setTimeout(() => {
        document.querySelector(".hero-content").style.transition = "1s ease";
        document.querySelector(".hero-content").style.opacity = "1";
        document.querySelector(".hero-content").style.transform = "translateY(0)";
    }, 200);
});