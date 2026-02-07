
// Custom Cursor
const cursorDot = document.querySelector('[data-cursor-dot]');
const cursorOutline = document.querySelector('[data-cursor-outline]');

window.addEventListener('mousemove', function (e) {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});

// Mobile Navigation
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');

    // Hamburger animation
    hamburger.classList.toggle('toggle');
});

links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// Smooth Scroll for Anchor Links (Polyfill-ish)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});


// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.project-card, .skill-category, .about-text, .education-card');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    revealObserver.observe(el);
});

// --- Backend Integration ---

// Fetch Projects
async function loadProjects() {
    try {
        const response = await fetch('/api/projects');
        if (!response.ok) return; // Fallback to static HTML if backend is down or not running

        const projects = await response.json();
        const projectsContainer = document.querySelector('.projects-grid');

        // If we got data, clear static HTML and render from API
        if (projects.length > 0) {
            projectsContainer.innerHTML = projects.map(project => `
                <article class="project-card">
                    <div class="project-content">
                        <div class="project-header">
                            <i class="${project.icon} project-icon"></i>
                            <h3>${project.title}</h3>
                        </div>
                        <p>${project.description}</p>
                        <div class="key-contribs">
                            <ul>
                                ${project.contributions.map(c => `<li>${c}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="tech-stack">
                            ${project.tech.map(t => `<span>${t}</span>`).join('')}
                        </div>
                    </div>
                </article>
            `).join('');

            // Re-apply animation observer to new elements
            document.querySelectorAll('.project-card').forEach(el => {
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
                revealObserver.observe(el);
            });
        }
    } catch (error) {
        console.log('Using static project data (Backend not reachable)');
    }
}

// Call loadProjects on load
document.addEventListener('DOMContentLoaded', loadProjects);

// Handle Contact Form (Mockup Interaction)
// We need to modify the HTML to actually have a form, currently it's just text.
// Let's assume we will update HTML to include a simple input field for email.
// For now, let's just make the "Get In Touch" button trigger a prompt for demo purposes
// since we didn't add a full form in HTML yet.

const contactLink = document.querySelector('.contact-link');
if (contactLink) {
    contactLink.addEventListener('click', async (e) => {
        e.preventDefault();
        const email = prompt("Enter your email to connect (Backend Demo):");
        if (email) {
            try {
                const res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, message: "User clicked contact link" })
                });
                const data = await res.json();
                alert(data.message);
            } catch (err) {
                alert("Thanks! (Backend offline)");
            }
        }
    });
}

