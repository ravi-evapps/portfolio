    // Structured Resume Skill Data
    const SKILL_DOMAINS = [
      {
        id: 'frontend',
        title: 'Frontend Engineering',
        icon: 'fa-solid fa-code',
        accent: 'emerald',
        description: 'Component-driven, responsive user interfaces built for speed and accessibility.',
        skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Angular', 'HTML5', 'CSS3', 'SCSS', 'Bootstrap', 'jQuery']
      },
      {
        id: 'backend',
        title: 'Backend & API Architecture',
        icon: 'fa-solid fa-gears',
        accent: 'amber',
        description: 'Scalable server-side logic, RESTful services, and secure authentication flows.',
        skills: ['Laravel (PHP)', 'REST APIs', 'Node.js', '.NET', 'Role-Based Access Control (RBAC)', 'Authentication']
      },
      {
        id: 'database',
        title: 'Database & SQL',
        icon: 'fa-solid fa-database',
        accent: 'sky',
        description: 'High-reliability relational data modeling, indexing, and query tuning.',
        skills: ['MySQL', 'SQL Query Optimization', 'Relational Schema Design', 'Migrations & Indexing']
      },
      {
        id: 'devops',
        title: 'Cloud & DevOps',
        icon: 'fa-brands fa-aws',
        accent: 'orange',
        description: 'Automated delivery pipelines, cloud hosting, and production release stability.',
        skills: ['AWS', 'Git', 'GitHub', 'CI/CD Release Workflows', 'Production Deployment & Hypercare']
      },
      {
        id: 'tools',
        title: 'State, Payments & Visualization',
        icon: 'fa-solid fa-chart-pie',
        accent: 'purple',
        description: 'Predictable client state, payment gateway integrations, and analytics UIs.',
        skills: ['Redux / Context API', 'NGRX', 'RxJS', 'Payment Gateways', 'Stripe', 'Paytm', 'Razorpay', 'D3.js', 'Vega Charts', 'Kendo UI', 'Agile/Scrum']
      }
    ];

    // Detailed Project Case Study Data
    const PROJECT_DETAILS = {
      medikallink: {
        title: 'MediKallink',
        category: 'Healthcare Operations Platform',
        summary: 'Healthcare platform streamlining medical operations. Engineered the Laravel backend, relational SQL database workflows, and secure multi-role login functionality.',
        tags: ['Laravel', 'PHP', 'MySQL', 'RBAC', 'REST APIs'],
        architecture: [
          'Engineered modular RESTful APIs in Laravel (PHP) to coordinate patient, clinical, and administrative workflows.',
          'Designed normalized MySQL relational schemas and transactional workflows to maintain strict data integrity across medical records.',
          'Implemented secure Role-Based Access Control (RBAC) and multi-role authentication separating doctors, staff, and system administrators.'
        ]
      },
      anymile: {
        title: 'AnyMile',
        category: 'End-to-End B2B Drone Delivery Platform',
        summary: 'End-to-end drone delivery platform for B2B operations. Built real-time order tracking modules using Angular and TypeScript.',
        tags: ['Angular', 'TypeScript', 'Real-Time Tracking', 'REST APIs'],
        architecture: [
          'Developed responsive, strongly typed Angular and TypeScript modules for B2B dispatch and logistics operators.',
          'Built real-time order tracking views providing live telemetry, delivery status transitions, and route visibility.',
          'Integrated asynchronous API polling/streams to ensure low-latency operational updates across active drone shipments.'
        ]
      },
      fairday: {
        title: 'FairDay',
        category: 'Employee Payroll & Workforce Monitoring Tool',
        summary: 'Employee payroll and monitoring tool. Integrated interactive data visualizations and reporting dashboards using D3.js, Vega Charts, and Kendo UI.',
        tags: ['D3.js', 'Vega Charts', 'Kendo UI', 'Analytics Dashboard'],
        architecture: [
          'Built interactive payroll breakdown charts and attendance analytics using D3.js and Vega Charts.',
          'Integrated enterprise Kendo UI data grids with sorting, filtering, and export capabilities for HR and finance teams.',
          'Streamlined complex workforce monitoring metrics into clean, actionable executive reporting views.'
        ]
      }
    };

    let entranceObserver = null;

    function observeEntranceElements(root = document) {
      const elements = root.querySelectorAll('[data-reveal]:not(.is-visible)');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
        elements.forEach(element => element.classList.add('is-visible'));
        return;
      }

      document.documentElement.classList.add('reveal-ready');
      if (!entranceObserver) {
        entranceObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
      }

      elements.forEach((element, index) => {
        element.style.setProperty('--reveal-delay', `${(index % 4) * 80}ms`);
        entranceObserver.observe(element);
      });
    }

    // Toast notification helper (never uses alert)
    function showToast(message) {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      toast.className = 'pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-2xl bg-slate-900 dark:bg-emerald-600 text-white text-xs sm:text-sm font-medium shadow-xl border border-slate-700 dark:border-emerald-400/40 transition-all duration-300';
      toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400 dark:text-white"></i><span>${message}</span>`;
      container.appendChild(toast);
      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
      }, 2800);
    }

    async function copyTextToClipboard(text) {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copied "${text}" to clipboard`);
          return;
        } catch (clipboardError) {
          // Use the fallback for browsers that deny clipboard permissions.
        }
      }

      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        if (!document.execCommand('copy')) {
          throw new Error('Clipboard copy was rejected.');
        }
        showToast(`Copied "${text}" to clipboard`);
      } catch (clipboardError) {
        showToast('Unable to copy the email. Please select and copy it manually.');
      } finally {
        textarea.remove();
      }
    }

    // Render Skill Cards
    function renderSkills(filter = 'all') {
      const grid = document.getElementById('skills-grid');
      const filtered = filter === 'all'
        ? SKILL_DOMAINS
        : SKILL_DOMAINS.filter(domain => domain.id === filter);

      const accentMap = {
        emerald: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
        amber: 'text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/25',
        sky: 'text-sky-600 dark:text-sky-400 bg-sky-500/10 border-sky-500/25',
        orange: 'text-orange-600 dark:text-orange-400 bg-orange-500/10 border-orange-500/25',
        purple: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/25'
      };

      grid.innerHTML = filtered.map(domain => `
        <div data-reveal="bottom" class="rounded-3xl p-6 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-emerald-500/40 transition-all shadow-sm flex flex-col justify-between">
          <div>
            <div class="flex items-center gap-3 mb-3">
              <span class="w-10 h-10 rounded-xl flex items-center justify-center border ${accentMap[domain.accent]}">
                <i class="${domain.icon}"></i>
              </span>
              <h3 class="font-display font-bold text-base text-slate-900 dark:text-white">${domain.title}</h3>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 mb-4 leading-relaxed">${domain.description}</p>
          </div>
          <div class="flex flex-wrap gap-2">
            ${domain.skills.map(skill => `
              <span class="font-mono text-xs px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/90 text-slate-800 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700/80">
                ${skill}
              </span>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    // Initialize Interactive Events on DOMContentLoaded
    document.addEventListener('DOMContentLoaded', () => {
      renderSkills('all');
      observeEntranceElements();

      // Skill Filter Button Listeners
      document.querySelectorAll('.skill-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          document.querySelectorAll('.skill-filter-btn').forEach(b => {
            b.setAttribute('aria-pressed', 'false');
            b.classList.remove('active', 'bg-emerald-600', 'text-white', 'shadow-md', 'shadow-emerald-600/20');
            b.classList.add('bg-white', 'dark:bg-slate-900', 'text-slate-700', 'dark:text-slate-300', 'border', 'border-slate-200', 'dark:border-slate-800');
          });
          btn.setAttribute('aria-pressed', 'true');
          btn.classList.add('active', 'bg-emerald-600', 'text-white', 'shadow-md', 'shadow-emerald-600/20');
          btn.classList.remove('bg-white', 'dark:bg-slate-900', 'text-slate-700', 'dark:text-slate-300', 'border', 'border-slate-200', 'dark:border-slate-800');
          renderSkills(btn.dataset.filter);
          observeEntranceElements(document.getElementById('skills-grid'));
        });
      });

      // Dark / Light Theme Toggle
      const htmlEl = document.documentElement;
      const themeToggle = document.getElementById('theme-toggle');
      const themeIcon = document.getElementById('theme-icon');

      function syncThemeIcon() {
        if (htmlEl.classList.contains('dark')) {
          themeIcon.className = 'fa-solid fa-sun text-sm';
          themeToggle.setAttribute('aria-label', 'Switch to light theme');
        } else {
          themeIcon.className = 'fa-solid fa-moon text-sm';
          themeToggle.setAttribute('aria-label', 'Switch to dark theme');
        }
      }
      syncThemeIcon();

      themeToggle.addEventListener('click', () => {
        htmlEl.classList.toggle('dark');
        syncThemeIcon();
        showToast(htmlEl.classList.contains('dark') ? 'Switched to Dark Mode' : 'Switched to Light Mode');
      });

      // Mobile Navigation Toggle
      const mobileMenuBtn = document.getElementById('mobile-menu-btn');
      const mobileMenu = document.getElementById('mobile-menu');
      function closeMobileMenu() {
        mobileMenu.classList.add('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
      }
      mobileMenuBtn.addEventListener('click', () => {
        const isOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
        if (isOpen) {
          closeMobileMenu();
          return;
        }
        mobileMenu.classList.remove('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileMenuBtn.setAttribute('aria-label', 'Close navigation menu');
        mobileMenuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      });
      document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
      });

      // Copy Email Triggers
      document.getElementById('copy-email-hero').addEventListener('click', () => copyTextToClipboard('msmnr29@gmail.com'));
      document.getElementById('copy-email-contact').addEventListener('click', () => copyTextToClipboard('msmnr29@gmail.com'));

      // Project Case Study Modal Logic
      const projectModal = document.getElementById('project-modal');
      const modalProjectBody = document.getElementById('modal-project-body');
      const modalProjectBadge = document.getElementById('modal-project-badge');
      let lastFocusedElement = null;

      function openModal(modal, focusSelector) {
        lastFocusedElement = document.activeElement;
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        modal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        modal.querySelector(focusSelector).focus();
      }

      function closeModal(modal) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        modal.setAttribute('aria-hidden', 'true');
        if (document.querySelector('[role="dialog"]:not(.hidden)') === null) {
          document.body.classList.remove('modal-open');
        }
        if (lastFocusedElement) {
          lastFocusedElement.focus();
          lastFocusedElement = null;
        }
      }

      document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', () => {
          const key = card.dataset.project;
          const data = PROJECT_DETAILS[key];
          if (!data) return;

          modalProjectBadge.textContent = data.category;
          modalProjectBody.innerHTML = `
            <div>
              <h3 class="font-display text-2xl font-bold text-slate-900 dark:text-white">${data.title}</h3>
              <p class="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">${data.summary}</p>
            </div>
            <div>
              <h4 class="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-3">Architecture & Engineering Highlights</h4>
              <ul class="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                ${data.architecture.map(item => `
                  <li class="flex items-start gap-2.5">
                    <i class="fa-solid fa-circle-check text-emerald-500 mt-1 text-xs"></i>
                    <span>${item}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
            <div>
              <h4 class="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">Technologies Used</h4>
              <div class="flex flex-wrap gap-2">
                ${data.tags.map(tag => `
                  <span class="font-mono text-xs px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700">${tag}</span>
                `).join('')}
              </div>
            </div>
          `;
          openModal(projectModal, '#close-project-modal');
        });
      });

      document.getElementById('close-project-modal').addEventListener('click', () => {
        closeModal(projectModal);
      });
      projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) {
          closeModal(projectModal);
        }
      });

      // Resume Modal Logic
      const resumeModal = document.getElementById('resume-modal');
      const openResumeBtns = [
        document.getElementById('open-resume-btn'),
        document.getElementById('open-resume-btn-2'),
        document.getElementById('mobile-resume-btn')
      ];
      openResumeBtns.forEach(btn => {
        if (btn) {
          btn.addEventListener('click', () => {
            closeMobileMenu();
            openModal(resumeModal, '#close-resume-modal');
          });
        }
      });

      document.getElementById('close-resume-modal').addEventListener('click', () => {
        closeModal(resumeModal);
      });
      resumeModal.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
          closeModal(resumeModal);
        }
      });
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const openDialog = document.querySelector('[role="dialog"]:not(.hidden)');
          if (openDialog) {
            closeModal(openDialog);
          } else {
            closeMobileMenu();
          }
        }
      });
      document.getElementById('print-resume-action').addEventListener('click', () => {
        window.print();
      });

      // Contact Form Submission (Triggers clean mailto + confirmation toast)
      document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('sender-name').value.trim();
        const email = document.getElementById('sender-email').value.trim();
        const subject = document.getElementById('sender-subject').value.trim();
        const message = document.getElementById('sender-message').value.trim();

        const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
        const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
        window.location.href = `mailto:msmnr29@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        showToast('Opening your email client with pre-filled message...');
      });
    });
