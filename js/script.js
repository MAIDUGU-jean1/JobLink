document.addEventListener('DOMContentLoaded', () => {


  const jobsData = [
    {
      id: 1,
      title: "Frontend Developer",
      company: "Silicon Mountain Tech Solutions",
      category: "software",
      location: "Bamenda, Cameroon",
      type: "Full-time",
      salary: "150K – 250K FCFA",
      skills: ["React", "JavaScript", "CSS Grid"],
      posted: "2 days ago",
      logoText: "ST",
      description: "We are looking for a Frontend Developer to build clean, responsive user interfaces for client web applications. You will collaborate daily with our design and backend teams.",
      requirements: [
        "Strong proficiency in JavaScript (ES6+), HTML5, and CSS3",
        "Experience building and deploying responsive web apps",
        "Familiarity with REST APIs and Git version control"
      ]
    },
    {
      id: 2,
      title: "UI/UX Graphic Designer",
      company: "Pixel Craft Creative Studio",
      category: "design",
      location: "Douala, Cameroon",
      type: "Full-time",
      salary: "180K – 300K FCFA",
      skills: ["Figma", "UI Design", "Branding"],
      posted: "1 day ago",
      logoText: "PC",
      description: "Join our creative team in Douala designing compelling visual identities, website prototypes, and mobile app interfaces for West African brands.",
      requirements: [
        "Proven portfolio of web and mobile interface design",
        "Expert-level proficiency in Figma or Adobe XD",
        "Good understanding of user-centered design principles"
      ]
    },
    {
      id: 3,
      title: "Digital Marketing Assistant",
      company: "GrowthHub Marketing Agency",
      category: "marketing",
      location: "Yaoundé, Cameroon",
      type: "Contract / Remote",
      salary: "120K – 200K FCFA",
      skills: ["SEO", "Social Media", "Analytics"],
      posted: "3 days ago",
      logoText: "GH",
      description: "Help local businesses expand their online presence through strategic social media campaigns, content marketing, and SEO.",
      requirements: [
        "Experience managing Facebook, LinkedIn, and Instagram campaigns",
        "Basic understanding of Google Analytics and SEO tools",
        "Excellent written communication skills in English or French"
      ]
    },
    {
      id: 4,
      title: "Full Stack Software Engineer",
      company: "Kribi Logistics & Trade Tech",
      category: "software",
      location: "Remote / Kribi",
      type: "Full-time",
      salary: "350K – 500K FCFA",
      skills: ["Node.js", "Python", "SQL"],
      posted: "5 days ago",
      logoText: "KL",
      description: "Develop robust API services and web dashboards for supply chain logistics platforms across Central Africa.",
      requirements: [
        "2+ years experience with backend systems (Node.js or Python)",
        "Experience with relational databases (PostgreSQL or MySQL)",
        "Comfortable with agile methodologies and remote collaboration"
      ]
    }
  ];

  const talentData = [
    {
      id: 1,
      name: "Jean-Marc N.",
      role: "Frontend Web Developer",
      location: "Bamenda, Cameroon",
      status: "Available for work",
      skills: ["React", "JavaScript", "CSS3", "Tailwind"],
      image: "images/developer.png",
      bio: "Self-driven frontend developer with 2+ years building accessible web applications. Focused on performance, clean CSS architecture, and mobile-first layouts."
    },
    {
      id: 2,
      name: "Amaka Okafor",
      role: "UI/UX & Product Designer",
      location: "Buea, Cameroon",
      status: "Open to projects",
      skills: ["Figma", "User Research", "Wireframing", "Design Systems"],
      image: "images/designer.png",
      bio: "Passionate about creating intuitive digital experiences for African users. Skilled in wireframing, high-fidelity prototypes, and end-to-end product design."
    },
    {
      id: 3,
      name: "Emmanuel T.",
      role: "Growth & Digital Marketer",
      location: "Yaoundé, Cameroon",
      status: "Available full-time",
      skills: ["SEO", "Content Strategy", "Meta Ads", "Analytics"],
      image: "images/marketer.png",
      bio: "Helped 10+ early-stage startups grow customer acquisition through organic content marketing and targeted paid ad campaigns."
    }
  ];


  const siteHeader    = document.querySelector('.site-header');
  const mobileToggle  = document.getElementById('menuToggle');
  const navMenu       = document.getElementById('navMenu');
  const jobsGrid      = document.getElementById('jobsGrid');
  const filterPills   = document.querySelectorAll('.filter-pill');
  const categoryCards = document.querySelectorAll('.category-card');
  const searchInput   = document.getElementById('heroSearchInput');
  const searchBtn     = document.getElementById('heroSearchBtn');
  const modalOverlay  = document.getElementById('detailsModal');
  const modalContent  = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 20);
  });

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => navMenu.classList.remove('active'));
    });
  }

  function renderJobs(list) {
    if (!jobsGrid) return;

    if (list.length === 0) {
      jobsGrid.innerHTML = `
        <div style="
          grid-column: 1 / -1;
          text-align: center;
          padding: 3.5rem 1rem;
          background: var(--bg-surface);
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
        ">
          <svg style="width:44px;height:44px;color:var(--secondary-text);margin:0 auto 1rem;" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <h3 style="font-size:1.1rem;font-weight:700;color:var(--dark-text);margin-bottom:0.5rem;">No matching opportunities</h3>
          <p style="color:var(--secondary-text);font-size:0.9rem;">Try a different skill, role, or city.</p>
        </div>`;
      return;
    }

    jobsGrid.innerHTML = list.map(job => `
      <article class="job-card" data-id="${job.id}">
        <div>
          <div class="job-card-header">
            <div class="company-logo">${job.logoText}</div>
            <div class="job-meta">
              <h3 class="job-title">${job.title}</h3>
              <p class="company-name">${job.company}</p>
            </div>
          </div>
          <div class="job-details-row">
            <span class="job-detail-item">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              ${job.location}
            </span>
            <span class="job-detail-item">
              <svg width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"></rect><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"></path></svg>
              ${job.type}
            </span>
          </div>
          <div class="job-tags">
            ${job.skills.map(s => `<span class="job-tag">${s}</span>`).join('')}
          </div>
        </div>
        <div class="job-card-footer">
          <div class="job-salary">${job.salary}</div>
          <button class="btn btn-outline" onclick="openJobModal(${job.id})" style="padding:0.4rem 0.85rem;font-size:0.8125rem;">
            View Job
          </button>
        </div>
      </article>
    `).join('');
  }

  renderJobs(jobsData);

  let activeCategory = 'all';
  let searchQuery    = '';

  function applyFilters() {
    let results = jobsData;

    if (activeCategory !== 'all') {
      results = results.filter(j => j.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(j =>
        j.title.toLowerCase().includes(q) ||
        j.company.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.skills.some(s => s.toLowerCase().includes(q))
      );
    }

    renderJobs(results);
  }

  filterPills.forEach(pill => {
    pill.addEventListener('click', () => {
      filterPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.category;
      applyFilters();
    });
  });

  categoryCards.forEach(card => {
    card.addEventListener('click', () => {
      activeCategory = card.dataset.category;

      filterPills.forEach(p => {
        p.classList.toggle('active', p.dataset.category === activeCategory);
      });

      document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' });
      applyFilters();
    });
  });
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      applyFilters();
    });
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      document.getElementById('jobs')?.scrollIntoView({ behavior: 'smooth' });
      applyFilters();
    });
  }


  window.openJobModal = function (jobId) {
    const job = jobsData.find(j => j.id === jobId);
    if (!job || !modalOverlay || !modalContent) return;

    modalContent.innerHTML = `
      <div class="modal-header-info">
        <div class="company-logo" style="width:56px;height:56px;font-size:1.35rem;">${job.logoText}</div>
        <div>
          <h3 style="font-size:1.35rem;font-weight:700;color:var(--dark-text);line-height:1.2;">${job.title}</h3>
          <p style="font-size:0.9rem;color:var(--primary);font-weight:600;margin-top:0.2rem;">${job.company}</p>
        </div>
      </div>
      <div style="background:var(--bg-subtle);border:1px solid var(--border);border-radius:var(--radius-md);padding:0.85rem 1rem;margin-bottom:1.5rem;display:flex;flex-wrap:wrap;gap:1rem;font-size:0.85rem;color:var(--secondary-text);">
        <span><strong style="color:var(--dark-text);">Location:</strong> ${job.location}</span>
        <span><strong style="color:var(--dark-text);">Type:</strong> ${job.type}</span>
        <span><strong style="color:var(--dark-text);">Pay:</strong> <span style="color:var(--primary);font-weight:700;">${job.salary}</span></span>
      </div>
      <div class="modal-body-content">
        <h4>About the Role</h4>
        <p>${job.description}</p>
        <h4>Requirements</h4>
        <ul style="padding-left:1.25rem;color:var(--secondary-text);font-size:0.9rem;margin-top:0.5rem;">
          ${job.requirements.map(r => `<li style="margin-bottom:0.35rem;">${r}</li>`).join('')}
        </ul>
        <h4>Skills Needed</h4>
        <div class="job-tags" style="margin-top:0.5rem;">
          ${job.skills.map(s => `<span class="talent-skill-badge">${s}</span>`).join('')}
        </div>
      </div>
      <div style="display:flex;gap:0.75rem;border-top:1px solid var(--border);padding-top:1.25rem;margin-top:1.5rem;">
        <button class="btn btn-primary" onclick="alert('Apply flow — connect to application form or email.')" style="flex:1;">Apply Now</button>
        <button class="btn btn-outline" onclick="closeModal()">Close</button>
      </div>
    `;

    showModal();
  };

  window.openTalentModal = function (talentId) {
    const talent = talentData.find(t => t.id === talentId);
    if (!talent || !modalOverlay || !modalContent) return;

    modalContent.innerHTML = `
      <div class="modal-header-info">
        <div class="talent-avatar" style="padding:0;">
          <img src="${talent.image}" alt="${talent.name}" style="width:100%;height:100%;object-fit:cover;">
        </div>
        <div>
          <h3 style="font-size:1.3rem;font-weight:700;color:var(--dark-text);">${talent.name}</h3>
          <p style="color:var(--primary);font-weight:600;font-size:0.9rem;margin-top:0.15rem;">${talent.role}</p>
          <span class="talent-status" style="margin-top:0.35rem;"><span class="status-dot"></span>${talent.status}</span>
        </div>
      </div>
      <div class="modal-body-content">
        <h4>About</h4>
        <p>${talent.bio}</p>
        <h4>Location</h4>
        <p>${talent.location}</p>
        <h4>Skills</h4>
        <div class="talent-skills" style="margin-top:0.5rem;">
          ${talent.skills.map(s => `<span class="talent-skill-badge">${s}</span>`).join('')}
        </div>
      </div>
      <div style="display:flex;gap:0.75rem;border-top:1px solid var(--border);padding-top:1.25rem;margin-top:1.5rem;">
        <button class="btn btn-primary" onclick="alert('Message flow — connect to messaging or email system.')" style="flex:1;">
          Connect with ${talent.name.split(' ')[0]}
        </button>
        <button class="btn btn-outline" onclick="closeModal()">Close</button>
      </div>
    `;

    showModal();
  };

  function showModal() {
    modalOverlay.classList.add('active');
    modalOverlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  window.closeModal = function () {
    modalOverlay.classList.remove('active');
    modalOverlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll(
      '.section-header, .job-card, .talent-card, .step-card, .trust-feature-item, .category-card'
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    targets.forEach(el => {
      el.classList.add('reveal-on-scroll');
      observer.observe(el);
    });
  }

});