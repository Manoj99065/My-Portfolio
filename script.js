// ============================================================
// Portfolio – cube navigation, tabs, EmailJS contact form
// ============================================================
(() => {
    const navs = [...document.querySelectorAll('.nav-list li')];
    const cube = document.querySelector('.box');
    const sections = [...document.querySelectorAll('.section')];

    // Home (0) and Contact (4) share the front face of the cube.
    const faceOf = [0, 1, 2, 3, 0];
    let rotation = 0;

    function go(idx) {
        navs.forEach((nav, i) => {
            nav.classList.toggle('active', i === idx);
            nav.setAttribute('aria-current', i === idx ? 'page' : 'false');
        });

        sections.forEach((sec, i) => {
            sec.classList.toggle('active', i === idx);
            sec.inert = i !== idx; // keeps hidden faces out of tab order
        });

        // Rotate by the shortest path to the target face
        const target = -90 * faceOf[idx];
        let delta = (((target - rotation) % 360) + 360) % 360;
        if (delta > 180) delta -= 360;
        rotation += delta;
        cube.style.transform = `rotateY(${rotation}deg)`;

        sections[idx].scrollTop = 0;
    }

    navs.forEach((nav, idx) => {
        nav.tabIndex = 0;
        nav.setAttribute('role', 'button');
        nav.addEventListener('click', () => go(idx));
        nav.addEventListener('keydown', e => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                go(idx);
            }
        });
    });

    go(0);

    // ---------- Tab switcher (scoped to one section) ----------
    // Tabs and panels are matched by position *inside their own section*,
    // so Resume and Portfolio can never interfere with each other.
    function initTabs(sectionSelector) {
        const section = document.querySelector(sectionSelector);
        if (!section) return;

        const tabBox = section.querySelector('.tab-box');
        const lists = [...section.querySelectorAll('.tab-list')];
        const panels = [...section.querySelectorAll('.tab-grid')];

        function activate(idx) {
            lists.forEach((l, i) => {
                l.classList.toggle('active', i === idx);
                l.setAttribute('aria-selected', i === idx ? 'true' : 'false');
            });
            panels.forEach((p, i) => p.classList.toggle('active', i === idx));
        }

        lists.forEach((list, idx) => {
            list.tabIndex = 0;
            list.setAttribute('role', 'tab');
        });

        // One delegated listener per tab bar
        tabBox.addEventListener('click', e => {
            const tab = e.target.closest('.tab-list');
            if (tab) activate(lists.indexOf(tab));
        });
        tabBox.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            const tab = e.target.closest('.tab-list');
            if (!tab) return;
            e.preventDefault();
            activate(lists.indexOf(tab));
        });

        activate(0);
    }

    initTabs('#resume');
    initTabs('#portfolio');

    // ---------- Contact form (EmailJS) ----------
    const form = document.getElementById('contactForm');
    if (!form || !window.emailjs) return;

    emailjs.init('AncCPv9c4B94ULauL'); // public key – safe to expose

    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');

    function setStatus(message, type) {
        status.textContent = message;
        status.className = 'form-status ' + (type || '');
    }

    form.addEventListener('submit', event => {
        event.preventDefault();

        const originalHTML = button.innerHTML;
        button.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Sending...";
        button.disabled = true;
        setStatus('', '');

        emailjs
            .sendForm('service_z754x7p', 'template_e7t9ddq', form)
            .then(() => {
                setStatus('Message sent successfully. I will get back to you soon!', 'ok');
                form.reset();
            })
            .catch(error => {
                console.error('EmailJS error:', error);
                setStatus('Message failed to send. ' + (error.text || 'Please try again.'), 'err');
            })
            .finally(() => {
                button.innerHTML = originalHTML;
                button.disabled = false;
            });
    });
})();