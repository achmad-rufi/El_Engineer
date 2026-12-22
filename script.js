document.documentElement.classList.add('js-ready');

const projects = [
    {
        id: 'iot-railway-monitoring',
        title: 'IoT Railway Monitoring (LoRa)',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Akuisisi 2 kanal strain gauge pada ESP32-S3, pencatatan MicroSD dengan timestamp DS3231, dan transmisi LoRa SX1262 via Heltec HTIT-TX.',
        tech: ['ESP32-S3', 'LoRa SX1262', 'DS3231', 'MicroSD', 'UART'],
        image: 'assets/images/projects/iot-railway-wiring.png',
        imageAlt: 'Diagram wiring lengkap ESP32-S3 Controller ke modul strain gauge, RTC DS3231, MicroSD, dan Heltec HTIT-TX',
        width: 1536,
        height: 1024,
        repoUrl: 'https://github.com/achmad-rufi/IoT_Railway_Monitoring',
        docNote: 'Dokumentasi skematik dan foto hardware tersedia pada folder documentation/ dan hardware/assets/ di repositori.'
    },
    {
        id: 'rc-boat-tx-rx',
        title: 'RC Boat Wireless TX & RX',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Sistem kendali kapal RC dua arah berbasis ESP32, ESP32-C3, dan radio nRF24L01 dengan kontrol ESC, dua servo rudder, dan failsafe.',
        tech: ['ESP32', 'ESP32-C3', 'nRF24L01', 'ESC', 'Dual Servo'],
        image: 'assets/images/projects/rc-boat-field-test.jpg',
        imageAlt: 'Uji lapangan kapal RC di perairan menggunakan pemancar genggam nRF24L01',
        width: 1280,
        height: 1280,
        repoUrl: 'https://github.com/achmad-rufi/RC_Boat_TX_RX',
        docNote: 'Foto uji lapangan dan dokumentasi kabel tersedia pada folder docs/assets/ dan documentation/ di repositori.'
    },
    {
        id: 'power-protection-etap',
        title: 'Analisis Aliran Daya & Proteksi (ETAP)',
        category: 'power',
        categoryLabel: 'Power & PLTS',
        summary: 'Simulasi aliran daya, analisis rugi-rugi distribusi, dan koordinasi kurva waktu-arus (TCC) relai proteksi sebelum dan sesudah rekomendasi.',
        tech: ['ETAP', 'Load Flow', 'TCC Relay', 'Power Systems'],
        image: 'assets/images/projects/power-protection-tcc.png',
        imageAlt: 'Grafik perbandingan Time-Current Curve (TCC) koordinasi relai proteksi sebelum dan sesudah rekomendasi',
        width: 4800,
        height: 2040,
        repoUrl: 'https://github.com/achmad-rufi/engineering-portfolio',
        docNote: 'Rangkuman teknis tersedia di indeks engineering-portfolio.'
    },
    {
        id: 'portable-ph-iot',
        title: 'Meteran pH Portabel IoT (KKN)',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Perangkat ukur pH dan tinggi air tambak berbasis ESP32, sensor pH, sensor ultrasonik, layar LCD I2C, relay 2-kanal, dan modem seluler SIM800L.',
        tech: ['ESP32', 'Sensor pH', 'Ultrasonik', 'SIM800L', 'Relay'],
        image: 'assets/images/projects/ph-monitor-schematic.png',
        imageAlt: 'Skematik rangkaian meteran pH portabel IoT berbasis ESP32 dan SIM800L',
        width: 2000,
        height: 827,
        repoUrl: 'https://github.com/achmad-rufi/Portable-tool-for-measuring-pH-and-IOT-in-fish-ponds',
        docNote: 'Skematik dan catatan uji lapangan tersedia di folder hardware/ dan documentation/ pada repositori.'
    },
    {
        id: 'atmega328p-minsys',
        title: 'Desain PCB Sistem Minimum ATmega328P',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Perancangan skematik, layout PCB, serta model 3D sistem minimum mikrokontroler ATmega328P-PU di EasyEDA yang diintegrasikan dengan sensor PIR dan servo.',
        tech: ['ATmega328P-PU', 'EasyEDA', 'PCB Layout', 'PIR & Servo'],
        image: 'assets/images/projects/atmega328p-pcb.png',
        imageAlt: 'Tampilan layout PCB sistem minimum mikrokontroler ATmega328P-PU di EasyEDA',
        width: 301,
        height: 151,
        repoUrl: 'https://github.com/achmad-rufi/Making-arduino-minimum-system',
        docNote: 'File skematik, PCB layout, dan model 3D OBJ tersedia di folder hardware/ dan documentation/.'
    },
    {
        id: 'pc-relay-control',
        title: 'Pengendali Daya PC Jarak Jauh',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Rangkaian relay paralel tombol daya PC berbasis ESP32 untuk menyalakan komputer dari jarak jauh melalui aplikasi Blynk.',
        tech: ['ESP32', 'Relay Module', 'Blynk', 'Skematik'],
        image: 'assets/images/projects/pc-relay-schematic.png',
        imageAlt: 'Skematik pengawatan ESP32 dan modul relay untuk pengendali daya PC',
        width: 914,
        height: 499,
        repoUrl: 'https://github.com/achmad-rufi/Control-Relay-for-pc',
        docNote: 'Skematik tersedia di hardware/schematic.png dan folder documentation/ disiapkan untuk foto perakitan.'
    },
    {
        id: 'esp32-c3-rc-boxer',
        title: 'ESP32-C3 Wi-Fi RC Controller (Boxer Mode)',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Konversi mobil RC 2WD dengan ESP32-C3 Access Point dan dashboard kontrol WebSocket dual-stick real-time langsung dari browser.',
        tech: ['ESP32-C3', 'Wi-Fi AP', 'WebSocket', 'PWM'],
        image: null,
        imageAlt: '',
        width: 0,
        height: 0,
        repoUrl: 'https://github.com/achmad-rufi/ESP32-C3-RC-Boxer-Controller',
        docNote: 'Folder documentation/ telah disiapkan pada repositori ini untuk unggahan foto perakitan.'
    },
    {
        id: 'paksa-railway-sim',
        title: 'PAKSA: Simulator Perlintasan Kereta Api',
        category: 'automation',
        categoryLabel: 'Otomasi & Web',
        summary: 'Simulator replay SVG berbasis web untuk sistem perlintasan kereta api otomatis menggunakan PLC Mitsubishi FX5U dan sensor JAVS18-1022K.',
        tech: ['Mitsubishi FX5U', 'JAVS18-1022K', 'HTML/SVG', 'Otomasi'],
        image: null,
        imageAlt: '',
        width: 0,
        height: 0,
        repoUrl: 'https://github.com/achmad-rufi/PAKSA',
        docNote: 'Folder documentation/ telah disiapkan pada repositori ini untuk foto prototipe lapangan.'
    },
    {
        id: 'esp32-mqtt-web',
        title: 'ESP32 MQTT Control & Dashboard Web',
        category: 'automation',
        categoryLabel: 'Otomasi & Web',
        summary: 'Kendali LED jarak jauh pada ESP32 melalui broker HiveMQ MQTT dengan Last Will and Testament (LWT) dan dashboard WebSocket HTTPS.',
        tech: ['ESP32', 'MQTT HiveMQ', 'WebSocket', 'GitHub Pages'],
        image: null,
        imageAlt: '',
        width: 0,
        height: 0,
        repoUrl: 'https://github.com/achmad-rufi/esp32-mqtt-control',
        docNote: 'Folder documentation/ telah disiapkan pada repositori ini untuk foto rangkaian dan tangkapan layar dashboard.'
    }
];

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

function setMobileMenu(open) {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        setMobileMenu(!isOpen);
    });

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            setMobileMenu(false);
        });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            setMobileMenu(false);
            menuToggle.focus();
        }
    });
}

// Highlight active nav item while scrolling through sections
const observedSections = document.querySelectorAll('main section[id]');
if ('IntersectionObserver' in window && observedSections.length > 0) {
    const sectionObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const activeId = entry.target.getAttribute('id');
                navLinks.forEach((link) => {
                    const matches = link.getAttribute('href') === `#${activeId}`;
                    link.classList.toggle('is-active', matches);
                });
            });
        },
        { rootMargin: '-30% 0px -55% 0px' }
    );
    observedSections.forEach((sec) => sectionObserver.observe(sec));
}

// Project filtering, card rendering, and accessible detail dialog
const projectsGrid = document.getElementById('projectsGrid');
const projectsStatus = document.getElementById('projectsStatus');
const projectsEmpty = document.getElementById('projectsEmpty');
const projectsError = document.getElementById('projectsError');
const filterButtons = document.querySelectorAll('.filter-btn');
const resetFilterBtn = document.getElementById('resetFilterBtn');

const projectDialog = document.getElementById('projectDialog');
const dialogCloseBtn = document.getElementById('dialogCloseBtn');
const dialogCategory = document.getElementById('dialogCategory');
const dialogTitle = document.getElementById('dialogTitle');
const dialogMedia = document.getElementById('dialogMedia');
const dialogDesc = document.getElementById('dialogDesc');
const dialogTags = document.getElementById('dialogTags');
const dialogDocNote = document.getElementById('dialogDocNote');
const dialogRepoLink = document.getElementById('dialogRepoLink');

let lastFocusedTrigger = null;

function openProjectModal(project, triggerElement) {
    if (!projectDialog || typeof projectDialog.showModal !== 'function') {
        window.open(project.repoUrl, '_blank', 'noopener,noreferrer');
        return;
    }

    lastFocusedTrigger = triggerElement;
    dialogCategory.textContent = project.categoryLabel;
    dialogTitle.textContent = project.title;
    dialogDesc.textContent = project.summary;
    dialogDocNote.textContent = project.docNote;
    dialogRepoLink.href = project.repoUrl;

    dialogMedia.replaceChildren();
    if (project.image) {
        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.imageAlt;
        img.width = project.width;
        img.height = project.height;
        dialogMedia.appendChild(img);
    }

    dialogTags.replaceChildren();
    project.tech.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        dialogTags.appendChild(li);
    });

    projectDialog.showModal();
    dialogCloseBtn.focus();
}

if (projectDialog && dialogCloseBtn) {
    dialogCloseBtn.addEventListener('click', () => {
        projectDialog.close();
    });

    projectDialog.addEventListener('close', () => {
        if (lastFocusedTrigger) {
            lastFocusedTrigger.focus();
            lastFocusedTrigger = null;
        }
    });

    projectDialog.addEventListener('click', (event) => {
        if (event.target === projectDialog) {
            projectDialog.close();
        }
    });
}

function createProjectCard(project) {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.setAttribute('data-reveal', '');

    const media = document.createElement('div');
    media.className = 'project-media';
    if (project.image) {
        const img = document.createElement('img');
        img.src = project.image;
        img.alt = project.imageAlt;
        img.width = project.width;
        img.height = project.height;
        img.loading = 'lazy';
        media.appendChild(img);
    } else {
        const placeholder = document.createElement('p');
        placeholder.className = 'project-media-placeholder';
        placeholder.textContent = 'Dokumentasi foto disiapkan di folder documentation/ pada repo';
        media.appendChild(placeholder);
    }

    const body = document.createElement('div');
    body.className = 'project-body';

    const category = document.createElement('p');
    category.className = 'project-category';
    category.textContent = project.categoryLabel;

    const title = document.createElement('h3');
    title.textContent = project.title;

    const summary = document.createElement('p');
    summary.className = 'project-summary';
    summary.textContent = project.summary;

    const tagList = document.createElement('ul');
    tagList.className = 'tag-list';
    project.tech.slice(0, 4).forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        tagList.appendChild(li);
    });

    const actions = document.createElement('div');
    actions.className = 'project-actions';

    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'btn btn-secondary';
    repoLink.textContent = 'Buka Repo';

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'btn btn-primary';
    detailBtn.textContent = 'Detail Teknis';
    detailBtn.addEventListener('click', () => openProjectModal(project, detailBtn));

    actions.append(detailBtn, repoLink);
    body.append(category, title, summary, tagList, actions);
    card.append(media, body);
    return card;
}

function renderProjects(filterKey) {
    try {
        if (!projectsGrid || !projectsStatus || !projectsEmpty || !projectsError) return;
        projectsError.hidden = true;

        const filtered = filterKey === 'all'
            ? projects
            : projects.filter((item) => item.category === filterKey);

        projectsGrid.replaceChildren();

        if (filtered.length === 0) {
            projectsEmpty.hidden = false;
            projectsStatus.textContent = 'Menampilkan 0 proyek.';
            return;
        }

        projectsEmpty.hidden = true;
        projectsStatus.textContent = `Menampilkan ${filtered.length} dari ${projects.length} proyek terdokumentasi.`;
        filtered.forEach((proj) => {
            projectsGrid.appendChild(createProjectCard(proj));
        });
        observeReveals();
    } catch (error) {
        if (projectsError) projectsError.hidden = false;
        if (projectsStatus) projectsStatus.textContent = 'Terjadi kesalahan saat memuat daftar proyek.';
    }
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selected = button.dataset.filter || 'all';
        filterButtons.forEach((btn) => {
            const active = btn === button;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });
        renderProjects(selected);
    });
});

if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', () => {
        const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
        if (allBtn) allBtn.click();
    });
}

renderProjects('all');

// One-time scroll reveal respecting reduced motion
function observeReveals() {
    const targets = document.querySelectorAll('[data-reveal]:not(.is-visible)');
    if (targets.length === 0) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'));
        return;
    }

    const revealObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                obs.unobserve(entry.target);
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => revealObserver.observe(el));
}

observeReveals();

// Subtle hero oscilloscope waveform with pause control
(function initSignalWave() {
    const canvas = document.getElementById('signalCanvas');
    const toggleBtn = document.getElementById('signalToggle');
    if (!canvas || !toggleBtn) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        toggleBtn.hidden = true;
        return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isPaused = motionQuery.matches;
    let phase = 0;
    let rafId = 0;

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, Math.floor(rect.width * dpr));
        canvas.height = Math.max(1, Math.floor(rect.height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame() {
        const width = canvas.clientWidth;
        const height = canvas.clientHeight;
        if (!width || !height) return;

        ctx.clearRect(0, 0, width, height);

        const waves = [
            { amp: Math.min(26, height * 0.06), freq: 0.0085, speed: 1, yRatio: 0.62, color: 'rgba(56, 189, 248, 0.22)', line: 1.5 },
            { amp: Math.min(18, height * 0.04), freq: 0.014, speed: -0.65, yRatio: 0.72, color: 'rgba(100, 116, 139, 0.22)', line: 1 }
        ];

        waves.forEach((w) => {
            ctx.beginPath();
            ctx.strokeStyle = w.color;
            ctx.lineWidth = w.line;
            const centerY = height * w.yRatio;
            for (let x = 0; x <= width; x += 6) {
                const y = centerY + Math.sin(x * w.freq + phase * w.speed) * w.amp;
                if (x === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        });
    }

    function updateToggleLabel() {
        toggleBtn.textContent = isPaused ? 'Putar gelombang' : 'Jeda gelombang';
        toggleBtn.setAttribute('aria-pressed', String(isPaused));
    }

    function tick() {
        if (isPaused) return;
        phase += 0.018;
        drawFrame();
        rafId = window.requestAnimationFrame(tick);
    }

    function setPaused(nextPaused) {
        isPaused = nextPaused;
        if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
        }
        updateToggleLabel();
        drawFrame();
        if (!isPaused) {
            rafId = window.requestAnimationFrame(tick);
        }
    }

    resizeCanvas();
    window.addEventListener('resize', () => {
        resizeCanvas();
        drawFrame();
    });

    toggleBtn.addEventListener('click', () => {
        setPaused(!isPaused);
    });

    motionQuery.addEventListener('change', (e) => {
        setPaused(e.matches);
    });

    setPaused(isPaused);
})();

// Direct email copy and mailto draft composer
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');
const EMAIL_ADDRESS = 'achmad.123130048@student.itera.ac.id';

if (copyEmailBtn && copyFeedback) {
    copyEmailBtn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(EMAIL_ADDRESS);
                copyFeedback.textContent = 'Alamat email disalin ke clipboard.';
            } else {
                copyFeedback.textContent = `Salin manual: ${EMAIL_ADDRESS}`;
            }
        } catch (err) {
            copyFeedback.textContent = `Salin manual: ${EMAIL_ADDRESS}`;
        }
    });
}

const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameInput = document.getElementById('senderName');
        const emailInput = document.getElementById('senderEmail');
        const messageInput = document.getElementById('senderMessage');

        const nameVal = nameInput.value.trim();
        const emailVal = emailInput.value.trim();
        const messageVal = messageInput.value.trim();

        if (!nameVal || !emailVal || !messageVal) {
            formFeedback.textContent = 'Harap lengkapi nama, email, dan pesan terlebih dahulu.';
            if (!nameVal) nameInput.focus();
            else if (!emailVal) emailInput.focus();
            else messageInput.focus();
            return;
        }

        if (!emailInput.checkValidity()) {
            formFeedback.textContent = 'Format alamat email belum valid.';
            emailInput.focus();
            return;
        }

        const subject = encodeURIComponent(`Kontak Portofolio dari ${nameVal}`);
        const body = encodeURIComponent(`Nama: ${nameVal}\nEmail: ${emailVal}\n\nPesan:\n${messageVal}`);
        window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${subject}&body=${body}`;
        formFeedback.textContent = 'Aplikasi email Anda sedang dibuka dengan draf pesan tersebut.';
    });
}
