/**
 * Main Interactive Script for Dr. Ashish Kumar Agrahari's Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavbarScroll();
    initTypingEffect();
    renderHeroStats();
    renderResearchInterests();
    renderSkills();
    renderExperiences();
    renderProjects();
    renderPublications();
    renderEducationAndGrants();
    renderAwardsAndTalks();
    renderEditorialAndMentorship();
    renderGallery();
    renderTestimonials();
    initPublicationFilters();
    initContactForm();
    initScrollTop();
    initIntersectionObserver();
});

/* -------------------------------------------------------------------------- */
/*  Theme Toggle (Dark / Light Mode)                                          */
/* -------------------------------------------------------------------------- */
function initThemeToggle() {
    const themeBtn = document.getElementById('theme-toggle');
    const storedTheme = localStorage.getItem('portfolio-theme') || 'dark';

    document.documentElement.setAttribute('data-theme', storedTheme);
    updateThemeIcon(storedTheme);

    themeBtn?.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeIcon(newTheme);
    });
}

function updateThemeIcon(theme) {
    const icon = document.querySelector('#theme-toggle i');
    if (!icon) return;
    icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

/* -------------------------------------------------------------------------- */
/*  Navbar Scroll & Mobile Menu                                               */
/* -------------------------------------------------------------------------- */
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
        highlightActiveNavLink();
    });

    hamburger?.addEventListener('click', () => {
        navMenu?.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
            hamburger?.classList.remove('active');
        });
    });
}

function highlightActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);

        if (scrollPos >= top && scrollPos < top + height) {
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            link?.classList.add('active');
        }
    });
}

/* -------------------------------------------------------------------------- */
/*  Typing Animation Effect                                                  */
/* -------------------------------------------------------------------------- */
function initTypingEffect() {
    const typingElement = document.getElementById('typing-text');
    if (!typingElement) return;

    const phrases = [
        "Senior Research Scientist",
        "Computational Structural Biophysicist",
        "Protein Engineering Specialist",
        "Molecular Dynamics Researcher",
        "Bioinformatics Software Developer"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

/* -------------------------------------------------------------------------- */
/*  Render Hero Stats                                                         */
/* -------------------------------------------------------------------------- */
function renderHeroStats() {
    const statsContainer = document.getElementById('hero-stats-container');
    if (!statsContainer || !portfolioData.personalInfo.stats) return;

    statsContainer.innerHTML = portfolioData.personalInfo.stats.map(stat => `
        <div class="stat-item">
            <div class="stat-number">${stat.number}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');
}

/* -------------------------------------------------------------------------- */
/*  Render Research Interests                                                 */
/* -------------------------------------------------------------------------- */
function renderResearchInterests() {
    const container = document.getElementById('research-interests-container');
    if (!container || !portfolioData.researchInterests) return;

    container.innerHTML = portfolioData.researchInterests.map(item => `
        <div class="card interest-card">
            <div class="interest-icon">
                <i class="${item.icon}"></i>
            </div>
            <div>
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
            </div>
        </div>
    `).join('');
}

/* -------------------------------------------------------------------------- */
/*  Render Skills                                                             */
/* -------------------------------------------------------------------------- */
function renderSkills() {
    const compContainer = document.getElementById('computational-skills-container');
    const softwareContainer = document.getElementById('software-badges-container');
    const progContainer = document.getElementById('programming-badges-container');
    const softContainer = document.getElementById('softskills-badges-container');

    if (compContainer && portfolioData.skills.computational) {
        compContainer.innerHTML = portfolioData.skills.computational.map(skill => `
            <div class="skill-bar-item">
                <div class="skill-info">
                    <span>${skill.name}</span>
                    <span>${skill.level}%</span>
                </div>
                <div class="skill-progress-bg">
                    <div class="skill-progress-fill" data-level="${skill.level}"></div>
                </div>
            </div>
        `).join('');
    }

    if (softwareContainer && portfolioData.skills.software) {
        softwareContainer.innerHTML = portfolioData.skills.software.map(sw => `
            <span class="tech-badge">
                <i class="fas fa-check-circle" style="color: var(--accent-teal);"></i>
                <strong>${sw.name}</strong> (${sw.category})
            </span>
        `).join('');
    }

    if (progContainer && portfolioData.skills.programming) {
        progContainer.innerHTML = portfolioData.skills.programming.map(p => `
            <span class="tech-badge">
                <i class="fas fa-code" style="color: var(--accent-cyan);"></i>
                <strong>${p.name}</strong> - ${p.category}
            </span>
        `).join('');
    }

    if (softContainer && portfolioData.skills.softSkills) {
        softContainer.innerHTML = portfolioData.skills.softSkills.map(s => `
            <span class="tech-badge">
                <i class="fas fa-user-check" style="color: var(--accent-indigo);"></i>
                ${s}
            </span>
        `).join('');
    }
}

/* -------------------------------------------------------------------------- */
/*  Render Experience Timeline                                                */
/* -------------------------------------------------------------------------- */
function renderExperiences() {
    const timelineContainer = document.getElementById('timeline-container');
    if (!timelineContainer || !portfolioData.experiences) return;

    timelineContainer.innerHTML = portfolioData.experiences.map(exp => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-content">
                <div class="timeline-header">
                    <div>
                        <h3 class="timeline-role">${exp.role}</h3>
                        <div class="timeline-institution">${exp.institution}</div>
                    </div>
                    <span class="timeline-period">${exp.period}</span>
                </div>
                <div class="timeline-body">
                    <ul>
                        ${exp.responsibilities.map(r => `<li>${r}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `).join('');
}

/* -------------------------------------------------------------------------- */
/*  Render Key Projects & IP                                                  */
/* -------------------------------------------------------------------------- */
function renderProjects() {
    const container = document.getElementById('projects-container');
    if (!container || !portfolioData.projects) return;

    container.innerHTML = portfolioData.projects.map(proj => `
        <div class="card project-card">
            <div class="project-img-container">
                <img src="${proj.image}" alt="${proj.title}" loading="lazy">
                <span class="project-type-badge">${proj.type}</span>
            </div>
            <h3 class="project-title">${proj.title}</h3>
            <p class="project-desc">${proj.description}</p>
            <ul class="project-features">
                ${proj.features.map(f => `<li><i class="fas fa-angle-right" style="color: var(--accent-teal);"></i> ${f}</li>`).join('')}
            </ul>
            <div class="project-tags">
                ${proj.tech.map(t => `<span class="project-tag">${t}</span>`).join('')}
            </div>
            <div class="project-footer">
                <a href="${proj.github}" target="_blank" class="btn btn-outline btn-sm">
                    <i class="fab fa-github"></i> Repository
                </a>
            </div>
        </div>
    `).join('');
}

/* -------------------------------------------------------------------------- */
/*  Render & Filter Publications                                              */
/* -------------------------------------------------------------------------- */
function renderPublications(filterCategory = 'all', searchQuery = '') {
    const container = document.getElementById('publications-list');
    if (!container || !portfolioData.publications) return;

    let filtered = portfolioData.publications;

    if (filterCategory !== 'all') {
        filtered = filtered.filter(p => p.category === filterCategory);
    }

    if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p => 
            p.title.toLowerCase().includes(query) ||
            p.authors.toLowerCase().includes(query) ||
            p.journal.toLowerCase().includes(query) ||
            p.year.toString().includes(query)
        );
    }

    if (filtered.length === 0) {
        container.innerHTML = `<p style="text-align: center; color: var(--text-muted); padding: 2rem;">No matching publications found.</p>`;
        return;
    }

    container.innerHTML = filtered.map(pub => `
        <div class="pub-item">
            <div class="pub-year">${pub.year}</div>
            <div>
                <h4 class="pub-title">${pub.title}</h4>
                <div class="pub-authors">${pub.authors}</div>
                <div class="pub-journal">${pub.journal} ${pub.volume ? `— ${pub.volume}` : ''} ${pub.note ? `<strong style="color:var(--accent-cyan)"> (${pub.note})</strong>` : ''}</div>
            </div>
            <div class="pub-link">
                ${pub.link && pub.link !== '#' ? `
                    <a href="${pub.link}" target="_blank" class="btn btn-outline btn-sm" title="View Article / DOI">
                        <i class="fas fa-external-link-alt"></i> Article
                    </a>
                ` : `<span style="font-size:0.85rem; color:var(--text-light); font-style:italic;">In Press/Prep</span>`}
            </div>
        </div>
    `).join('');
}

function initPublicationFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('pub-search');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const category = btn.getAttribute('data-filter');
            renderPublications(category, searchInput?.value || '');
        });
    });

    searchInput?.addEventListener('input', (e) => {
        const activeCategory = document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';
        renderPublications(activeCategory, e.target.value);
    });
}

/* -------------------------------------------------------------------------- */
/*  Render Education & Grants                                                 */
/* -------------------------------------------------------------------------- */
function renderEducationAndGrants() {
    const eduContainer = document.getElementById('education-container');
    const grantsContainer = document.getElementById('grants-container');

    if (eduContainer && portfolioData.education) {
        eduContainer.innerHTML = portfolioData.education.map(edu => `
            <div class="card edu-card">
                <div class="edu-icon"><i class="fas fa-user-graduate"></i></div>
                <div>
                    <h3 class="edu-degree">${edu.degree}</h3>
                    <div class="edu-school">${edu.institution} (${edu.period})</div>
                    <div class="edu-grade">${edu.grade}</div>
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.4rem;">${edu.details}</p>
                </div>
            </div>
        `).join('');
    }

    if (grantsContainer && portfolioData.grantsAndIp) {
        grantsContainer.innerHTML = portfolioData.grantsAndIp.map(grant => `
            <div class="card grant-card">
                <div class="edu-icon"><i class="fas fa-award"></i></div>
                <div>
                    <h3 class="edu-degree">${grant.title}</h3>
                    <div class="edu-school">${grant.agency} ${grant.year ? `(${grant.year})` : ''}</div>
                    ${grant.amount ? `<div class="edu-grade">${grant.amount} | ${grant.duration}</div>` : ''}
                    ${grant.registrationNo ? `<div class="edu-grade">Registration: ${grant.registrationNo}</div>` : ''}
                    <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 0.4rem;">${grant.projectTitle || grant.details}</p>
                </div>
            </div>
        `).join('');
    }
}

/* -------------------------------------------------------------------------- */
/*  Render Awards & Talks                                                     */
/* -------------------------------------------------------------------------- */
function renderAwardsAndTalks() {
    const awardsContainer = document.getElementById('awards-container');
    const talksContainer = document.getElementById('talks-container');

    if (awardsContainer && portfolioData.awards) {
        awardsContainer.innerHTML = portfolioData.awards.map(award => `
            <div class="award-item">
                <i class="fas fa-trophy award-icon"></i>
                <div>
                    <strong>${award.title}</strong> (${award.year})
                    <div style="font-size: 0.85rem; color: var(--text-muted);">${award.organization}</div>
                </div>
            </div>
        `).join('');
    }

    if (talksContainer && portfolioData.invitedTalks) {
        talksContainer.innerHTML = portfolioData.invitedTalks.map(talk => `
            <div class="talk-item">
                <h4 class="talk-title">${talk.title}</h4>
                <div class="talk-event"><i class="fas fa-chalkboard-teacher" style="color: var(--accent-teal);"></i> ${talk.event} — <em>${talk.date}</em></div>
            </div>
        `).join('');
    }
}

/* -------------------------------------------------------------------------- */
/*  Render Editorial Service & Mentorship                                     */
/* -------------------------------------------------------------------------- */
function renderEditorialAndMentorship() {
    const editorialContainer = document.getElementById('editorial-container');
    const mentorshipContainer = document.getElementById('mentorship-container');

    if (editorialContainer && portfolioData.editorialService) {
        editorialContainer.innerHTML = `
            <div style="margin-bottom: 1rem;">
                <strong style="color: var(--accent-cyan);">${portfolioData.editorialService.editorRole}</strong>
            </div>
            <div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 0.5rem;">Peer Reviewer for Prestigious Journals:</div>
            <div class="tech-badges-grid">
                ${portfolioData.editorialService.reviewerFor.map(journal => `
                    <span class="tech-badge"><i class="fas fa-journal-whills" style="color: var(--accent-teal);"></i> ${journal}</span>
                `).join('')}
            </div>
        `;
    }

    if (mentorshipContainer && portfolioData.mentorship) {
        mentorshipContainer.innerHTML = portfolioData.mentorship.map(m => `
            <div class="award-item">
                <i class="fas fa-user-friends" style="color: var(--accent-cyan); font-size: 1.2rem;"></i>
                <div>
                    <strong>${m.name}</strong>
                    <div style="font-size: 0.85rem; color: var(--text-muted);">${m.role} (${m.period})</div>
                </div>
            </div>
        `).join('');
    }
}

/* -------------------------------------------------------------------------- */
/*  Render Gallery & Lightbox                                                 */
/* -------------------------------------------------------------------------- */
function renderGallery() {
    const container = document.getElementById('gallery-container');
    if (!container || !portfolioData.gallery) return;

    container.innerHTML = portfolioData.gallery.map((item, index) => `
        <div class="gallery-item" onclick="openLightbox('${item.image}', '${item.title}', '${item.caption}')">
            <img src="${item.image}" alt="${item.title}" loading="lazy">
            <div class="gallery-overlay">
                <h4 style="color:#fff;">${item.title}</h4>
                <p style="color:var(--text-muted); font-size:0.85rem;">${item.caption}</p>
            </div>
        </div>
    `).join('');
}

window.openLightbox = function(src, title, caption) {
    const modal = document.getElementById('lightbox-modal');
    const img = document.getElementById('lightbox-img');
    const cap = document.getElementById('lightbox-caption');

    if (modal && img) {
        img.src = src;
        if (cap) cap.textContent = `${title} - ${caption}`;
        modal.classList.add('active');
    }
};

window.closeLightbox = function() {
    const modal = document.getElementById('lightbox-modal');
    if (modal) modal.classList.remove('active');
};

/* -------------------------------------------------------------------------- */
/*  Render Testimonials                                                       */
/* -------------------------------------------------------------------------- */
function renderTestimonials() {
    const container = document.getElementById('testimonials-container');
    if (!container || !portfolioData.testimonials) return;

    container.innerHTML = portfolioData.testimonials.map(t => `
        <div class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
            <p style="font-style: italic; color: var(--text-muted); margin-bottom: 1.5rem;">"${t.quote}"</p>
            <div>
                <strong style="color: var(--accent-cyan);">${t.author}</strong>
                <div style="font-size: 0.85rem; color: var(--text-light);">${t.title}</div>
                <div style="font-size: 0.8rem; color: var(--accent-teal);">${t.institution}</div>
            </div>
        </div>
    `).join('');
}

/* -------------------------------------------------------------------------- */
/*  Contact Form & Toast Notification                                        */
/* -------------------------------------------------------------------------- */
function initContactForm() {
    const form = document.getElementById('contact-form');
    form?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('contact-name')?.value;
        const email = document.getElementById('contact-email')?.value;
        const subject = document.getElementById('contact-subject')?.value;
        const message = document.getElementById('contact-message')?.value;

        if (!name || !email || !message) {
            showToast("Please complete all required fields.", "error");
            return;
        }

        // Open mailto link as static fallback
        const mailtoUri = `mailto:ashish07791@gmail.com,akagrah@clemson.edu?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
        window.location.href = mailtoUri;

        showToast("Thank you! Your message client has been opened to send your email.", "success");
        form.reset();
    });
}

function showToast(msg, type = "success") {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.innerHTML = `<i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i> ${msg}`;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

/* -------------------------------------------------------------------------- */
/*  Scroll to Top                                                             */
/* -------------------------------------------------------------------------- */
function initScrollTop() {
    const btn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            btn?.classList.add('visible');
        } else {
            btn?.classList.remove('visible');
        }
    });

    btn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

/* -------------------------------------------------------------------------- */
/*  Intersection Observer for Animations                                      */
/* -------------------------------------------------------------------------- */
function initIntersectionObserver() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate progress bars
                const fills = entry.target.querySelectorAll('.skill-progress-fill');
                fills.forEach(fill => {
                    const level = fill.getAttribute('data-level');
                    fill.style.width = `${level}%`;
                });
            }
        });
    }, { threshold: 0.2 });

    const skillsSection = document.getElementById('skills');
    if (skillsSection) observer.observe(skillsSection);
}
