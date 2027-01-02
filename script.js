document.documentElement.classList.add('js-ready');

const projects = [
    {
        id: 'plts-ongrid-gku1-itera',
        title: 'PLTS On-Grid Rooftop GKU1 ITERA (178,56 kWp)',
        category: 'power',
        categoryLabel: 'Power & PLTS',
        summary: 'Perancangan terpadu PLTS atap 288 modul Trina 620 Wp (178,56 kWp DC / 150 kW AC) pada AutoCAD 2027, simulasi PVsyst 7.4.8 (261.243 kWh/tahun, PR 82,63%), dan analisis aliran daya ETAP 21 pada 3 skenario operasi.',
        tech: ['PVsyst 7.4.8', 'ETAP 21', 'AutoCAD 2027', 'Huawei 50KTL-M3', 'Trina 620 Wp'],
        image: 'assets/images/projects/plts-gku1-etap-siang.png',
        imageAlt: 'Diagram satu garis ETAP 21 PLTS On-Grid Rooftop GKU1 ITERA 178,56 kWp saat kondisi siang dengan ekspor daya ke jaringan PLN 20 kV',
        width: 1098,
        height: 702,
        repoUrl: 'https://github.com/achmad-rufi/PLTS-OnGrid-Rooftop-GKU1-ITERA',
        docUrl: 'https://github.com/achmad-rufi/PLTS-OnGrid-Rooftop-GKU1-ITERA/tree/main/documentation',
        docNote: 'Dokumentasi PDF AutoCAD 2D/3D/SLD, laporan PVsyst 7.4.8, dan hasil simulasi ETAP 21 tersedia di folder documentation/ pada repositori ini.'
    },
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
        docUrl: 'https://github.com/achmad-rufi/IoT_Railway_Monitoring/tree/main/documentation',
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
        docUrl: 'https://github.com/achmad-rufi/RC_Boat_TX_RX/tree/main/documentation',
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
        docUrl: 'https://github.com/achmad-rufi/engineering-portfolio/tree/main/documentation',
        docNote: 'Rangkuman teknis tersedia di indeks engineering-portfolio.'
    },
    {
        id: 'portable-ph-iot',
        title: 'Meteran pH Portabel IoT (KKN)',
        category: 'iot',
        categoryLabel: 'IoT & Embedded',
        summary: 'Perangkat ukur pH dan tinggi air tambak berbasis ESP32, sensor pH, sensor ultrasonik, layar LCD I2C, relay 2-kanal, dan modem seluler SIM800L yang terintegrasi dengan web monitoring KKN Desa Margo Lestari.',
        tech: ['ESP32', 'Sensor pH', 'Ultrasonik', 'SIM800L', 'Web IoT'],
        image: 'assets/images/projects/ph-monitor-hardware.jpg',
        imageAlt: 'Foto prototipe perangkat keras meteran pH dan ketinggian air portabel berbasis ESP32, SIM800L, modul relay 2-kanal, sensor ultrasonik HC-SR04, baterai 18650, dan modul sensor pH',
        imageFit: 'contain',
        width: 876,
        height: 1280,
        gallery: [
            {
                label: 'Foto Hardware',
                src: 'assets/images/projects/ph-monitor-hardware.jpg',
                alt: 'Foto prototipe perangkat keras meteran pH dan ketinggian air portabel berbasis ESP32, SIM800L, modul relay 2-kanal, sensor ultrasonik HC-SR04, baterai 18650, dan modul sensor pH',
                width: 876,
                height: 1280,
                caption: 'Perakitan perangkat keras: ESP32, modul GSM SIM800L, modul relay 2-kanal, sensor ultrasonik HC-SR04, modul sensor pH, dan catu daya baterai 18650.'
            },
            {
                label: 'Skematik Rangkaian',
                src: 'assets/images/projects/ph-monitor-schematic.png',
                alt: 'Skematik rangkaian meteran pH portabel IoT berbasis ESP32 dan SIM800L',
                width: 2000,
                height: 827,
                caption: 'Skematik koneksi pin ESP32 dengan sensor pH, sensor ultrasonik, relay 2-kanal, LCD I2C, dan SIM800L.'
            }
        ],
        repoUrl: 'https://github.com/achmad-rufi/Portable-tool-for-measuring-pH-and-IOT-in-fish-ponds',
        repoLabel: 'Repo Hardware',
        docUrl: 'https://www.itera.ac.id/bantu-pembudidaya-ikan-mahasiswa-itera-rancang-alat-pantau-ph-dan-ketinggian-air-otomatis/',
        docLabel: 'Dokumentasi (ITERA)',
        secondaryRepoUrl: 'https://github.com/KKN-MARGOLESTARI-T31/Web-IoT-Monitoring-pH-dan-Ketinggian-Air',
        secondaryRepoLabel: 'Repo Web Monitoring (KKN)',
        docNote: 'Dokumentasi liputan resmi ITERA, foto hardware, skematik rangkaian di folder hardware/, serta repositori web monitoring KKN Desa Margo Lestari.'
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
        docUrl: 'https://github.com/achmad-rufi/Making-arduino-minimum-system/tree/main/documentation',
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
        docUrl: 'https://github.com/achmad-rufi/Control-Relay-for-pc/tree/main/documentation',
        docNote: 'Skematik tersedia di hardware/schematic.png dan folder documentation/ disiapkan untuk foto perakitan.'
    },
    {
        id: 'buku-kas-pwa',
        title: 'Buku Kas: Pencatat Keuangan & Jadwal PWA',
        category: 'automation',
        categoryLabel: 'Otomasi & Web',
        summary: 'Aplikasi PWA personal (Next.js 15, TypeScript) dan Android TWA untuk pencatatan pengeluaran bulanan (foto struk, suara, manual via Gemini API) serta jadwal & to-do tersinkron ke Google Drive, Sheets, dan Calendar dengan ekspor .xlsx.',
        tech: ['Next.js 15', 'TypeScript', 'Gemini API', 'Google APIs', 'Android TWA'],
        image: 'assets/images/projects/buku-kas-dashboard-pengeluaran.png',
        imageAlt: 'Antarmuka dashboard pengeluaran bulanan Buku Kas dengan ringkasan total pengeluaran, transaksi terbesar, dan grafik donut kategori',
        imageFit: 'contain',
        width: 819,
        height: 964,
        gallery: [
            {
                label: 'Dashboard Kas',
                src: 'assets/images/projects/buku-kas-dashboard-pengeluaran.png',
                alt: 'Antarmuka dashboard pengeluaran bulanan Buku Kas dengan ringkasan total pengeluaran, transaksi terbesar, dan grafik donut kategori',
                width: 819,
                height: 964,
                caption: 'Dashboard pengeluaran bulanan: ringkasan total bulan berjalan, rata-rata harian, transaksi terbesar, dan grafik donut kategori.'
            },
            {
                label: 'Input Pengeluaran',
                src: 'assets/images/projects/buku-kas-modal-input.png',
                alt: 'Modal catat pengeluaran baru pada Buku Kas dengan pilihan Foto Struk, Bicara Suara, dan Ketik Manual',
                width: 827,
                height: 958,
                caption: 'Modal pencatatan pengeluaran baru dengan tiga mode input: foto struk, suara Bahasa Indonesia, dan ketik manual.'
            },
            {
                label: 'Jadwal & To-Do',
                src: 'assets/images/projects/buku-kas-dashboard-jadwal.png',
                alt: 'Antarmuka dashboard Jadwal dan To-Do Buku Kas menampilkan agenda hari ini, tautan Drive dan Calendar, serta daftar kegiatan',
                width: 804,
                height: 950,
                caption: 'Dashboard Jadwal & To-Do dengan agenda hari ini, tautan Sheet/Drive/Calendar, filter tab, dan check-in harian.'
            },
            {
                label: 'Edit & Calendar',
                src: 'assets/images/projects/buku-kas-edit-jadwal-calendar.png',
                alt: 'Form edit jadwal dan pengingat Google Calendar di Buku Kas dengan pilihan hari pengulangan, jumlah minggu semester, dan menit pengingat',
                width: 679,
                height: 950,
                caption: 'Form detail jadwal dengan konfigurasi pengulangan semester/mingguan dan pengingat Google Calendar sebelum acara.'
            }
        ],
        repoUrl: 'https://github.com/achmad-rufi/pencatat-keuangan',
        docUrl: 'https://github.com/achmad-rufi/pencatat-keuangan#dokumentasi-antarmuka',
        docNote: 'Tersedia 4 tangkapan layar antarmuka di panel detail ini serta dokumentasi teknis di docs/images/ pada repositori GitHub (repositori bersifat privat untuk penggunaan pribadi tanpa tautan live app publik).'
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
        docUrl: 'https://github.com/achmad-rufi/ESP32-C3-RC-Boxer-Controller/tree/main/documentation',
        docNote: 'Folder documentation/ telah disiapkan pada repositori ini untuk unggahan foto perakitan.'
    },
    {
        id: 'railway-crossing-plc',
        title: 'Perlintasan Kereta Api Otomatis (FX5U & Vision)',
        category: 'automation',
        categoryLabel: 'Otomasi & Web',
        summary: 'Rancangan sistem perlintasan kereta api otomatis menggunakan PLC Mitsubishi FX5U, 4 sensor JAVS18-1022K, motor HOULE 180W, dan deteksi objek YOLO.',
        tech: ['Mitsubishi FX5U', 'JAVS18-1022K', 'YOLO', 'Otomasi'],
        image: null,
        imageAlt: '',
        width: 0,
        height: 0,
        repoUrl: 'https://github.com/achmad-rufi/engineering-portfolio',
        docUrl: 'https://github.com/achmad-rufi/engineering-portfolio/blob/main/docs/projects/08-railway-level-crossing-plc-vision.md',
        docNote: 'Dokumentasi arsitektur dan status pra-DED tersimpan di engineering-portfolio.'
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
        docUrl: 'https://github.com/achmad-rufi/esp32-mqtt-control/tree/main/documentation',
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
const dialogDocLink = document.getElementById('dialogDocLink');
const dialogRepoLink = document.getElementById('dialogRepoLink');
const dialogSecondaryRepoLink = document.getElementById('dialogSecondaryRepoLink');

let lastFocusedTrigger = null;

function openProjectModal(project, triggerElement) {
    if (!projectDialog || typeof projectDialog.showModal !== 'function') {
        window.open(project.docUrl || project.repoUrl, '_blank', 'noopener,noreferrer');
        return;
    }

    lastFocusedTrigger = triggerElement;
    dialogCategory.textContent = project.categoryLabel;
    dialogTitle.textContent = project.title;
    dialogDesc.textContent = project.summary;
    dialogDocNote.textContent = project.docNote;
    if (dialogDocLink) {
        dialogDocLink.href = project.docUrl || project.repoUrl;
        dialogDocLink.textContent = project.docLabel ? `Buka ${project.docLabel}` : 'Buka Dokumentasi';
    }
    dialogRepoLink.href = project.repoUrl;
    dialogRepoLink.textContent = project.repoLabel ? `Buka ${project.repoLabel}` : 'Buka Repositori GitHub';
    if (dialogSecondaryRepoLink) {
        if (project.secondaryRepoUrl) {
            dialogSecondaryRepoLink.href = project.secondaryRepoUrl;
            dialogSecondaryRepoLink.textContent = project.secondaryRepoLabel || 'Repositori Web Proyek';
            dialogSecondaryRepoLink.hidden = false;
        } else {
            dialogSecondaryRepoLink.hidden = true;
        }
    }

    dialogMedia.replaceChildren();
    const galleryItems = Array.isArray(project.gallery) && project.gallery.length > 0
        ? project.gallery
        : (project.image
            ? [{
                label: 'Dokumentasi',
                src: project.image,
                alt: project.imageAlt,
                width: project.width,
                height: project.height,
                caption: ''
            }]
            : []);

    if (galleryItems.length > 0) {
        const img = document.createElement('img');
        const captionEl = document.createElement('p');
        captionEl.className = 'dialog-media-caption';

        const applyMediaItem = (index) => {
            const current = galleryItems[index];
            img.src = current.src;
            img.alt = current.alt;
            img.width = current.width;
            img.height = current.height;
            if (current.caption) {
                captionEl.textContent = `${index + 1} / ${galleryItems.length} · ${current.caption}`;
                captionEl.hidden = false;
            } else {
                captionEl.textContent = '';
                captionEl.hidden = true;
            }
        };

        applyMediaItem(0);
        dialogMedia.append(img, captionEl);

        if (galleryItems.length > 1) {
            const nav = document.createElement('div');
            nav.className = 'dialog-gallery-nav';
            nav.setAttribute('role', 'group');
            nav.setAttribute('aria-label', 'Pilih tangkapan layar dokumentasi');

            const buttons = [];
            galleryItems.forEach((item, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = `dialog-gallery-btn${idx === 0 ? ' is-active' : ''}`;
                btn.textContent = item.label || `Gambar ${idx + 1}`;
                btn.setAttribute('aria-pressed', String(idx === 0));
                btn.addEventListener('click', () => {
                    applyMediaItem(idx);
                    buttons.forEach((otherBtn, otherIdx) => {
                        const active = otherIdx === idx;
                        otherBtn.classList.toggle('is-active', active);
                        otherBtn.setAttribute('aria-pressed', String(active));
                    });
                });
                buttons.push(btn);
                nav.appendChild(btn);
            });

            dialogMedia.appendChild(nav);
        }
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
        if (project.imageFit === 'contain') {
            img.className = 'is-contain';
        }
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

    const docLink = document.createElement('a');
    docLink.href = project.docUrl || project.repoUrl;
    docLink.target = '_blank';
    docLink.rel = 'noopener noreferrer';
    docLink.className = 'btn btn-secondary';
    docLink.textContent = project.docLabel || 'Dokumentasi';

    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'btn btn-secondary';
    repoLink.textContent = project.repoLabel || 'Repo GitHub';

    const detailBtn = document.createElement('button');
    detailBtn.type = 'button';
    detailBtn.className = 'btn btn-primary';
    detailBtn.textContent = 'Detail Teknis';
    detailBtn.addEventListener('click', () => openProjectModal(project, detailBtn));

    actions.append(detailBtn, docLink, repoLink);
    if (project.secondaryRepoUrl) {
        const secondaryRepoLink = document.createElement('a');
        secondaryRepoLink.href = project.secondaryRepoUrl;
        secondaryRepoLink.target = '_blank';
        secondaryRepoLink.rel = 'noopener noreferrer';
        secondaryRepoLink.className = 'btn btn-secondary btn-span';
        secondaryRepoLink.textContent = project.secondaryRepoLabel || 'Repo Proyek Terkait';
        actions.appendChild(secondaryRepoLink);
    }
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

// Subtle PCB circuit traces and signal pulses in page background with pause control
(function initCircuitBackground() {
    const canvas = document.getElementById('circuitCanvas');
    const toggleBtn = document.getElementById('motionToggle');
    if (!canvas || !toggleBtn) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
        toggleBtn.hidden = true;
        return;
    }

    const staticLayer = document.createElement('canvas');
    const staticCtx = staticLayer.getContext('2d');

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isPaused = motionQuery.matches;
    let rafId = 0;
    let lastTime = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let traces = [];
    let pulses = [];

    function mulberry32(seed) {
        let a = seed;
        return function () {
            let t = (a += 0x6d2b79f5);
            t = Math.imul(t ^ (t >>> 15), t | 1);
            t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }

    function buildCircuitLayout() {
        const rand = mulberry32(20261222);
        const step = 48;
        const cols = Math.max(6, Math.floor(width / step));
        const rows = Math.max(6, Math.floor(height / step));
        const traceCount = Math.min(22, Math.max(10, Math.floor((cols * rows) / 16)));

        traces = [];
        pulses = [];

        for (let i = 0; i < traceCount; i++) {
            let horizontal = rand() > 0.5;
            let cx = (Math.floor(rand() * (cols - 2)) + 1) * step;
            let cy = (Math.floor(rand() * (rows - 2)) + 1) * step;
            const points = [{ x: cx, y: cy }];
            const turns = 2 + Math.floor(rand() * 3);

            for (let s = 0; s < turns; s++) {
                const cells = 1 + Math.floor(rand() * 3);
                const sign = rand() > 0.5 ? 1 : -1;
                const dist = cells * step * sign;
                const chamfer = 18;

                let nx = cx;
                let ny = cy;

                if (horizontal) {
                    const targetX = cx + dist;
                    if (targetX < step || targetX > (cols - 1) * step) {
                        nx = cx - dist;
                    } else {
                        nx = targetX;
                    }
                    if (nx < step || nx > (cols - 1) * step) break;

                    if (s > 0 && Math.abs(nx - cx) > chamfer * 2 && rand() > 0.35) {
                        const diagY = cy + (rand() > 0.5 ? chamfer : -chamfer);
                        if (diagY >= step && diagY <= (rows - 1) * step) {
                            points.push({ x: cx + Math.sign(nx - cx) * chamfer, y: diagY });
                            cy = diagY;
                        }
                    }
                    points.push({ x: nx, y: cy });
                    cx = nx;
                } else {
                    const targetY = cy + dist;
                    if (targetY < step || targetY > (rows - 1) * step) {
                        ny = cy - dist;
                    } else {
                        ny = targetY;
                    }
                    if (ny < step || ny > (rows - 1) * step) break;

                    if (s > 0 && Math.abs(ny - cy) > chamfer * 2 && rand() > 0.35) {
                        const diagX = cx + (rand() > 0.5 ? chamfer : -chamfer);
                        if (diagX >= step && diagX <= (cols - 1) * step) {
                            points.push({ x: diagX, y: cy + Math.sign(ny - cy) * chamfer });
                            cx = diagX;
                        }
                    }
                    points.push({ x: cx, y: ny });
                    cy = ny;
                }

                horizontal = !horizontal;
            }

            if (points.length < 2) continue;

            const segs = [];
            let totalLen = 0;
            for (let k = 1; k < points.length; k++) {
                const dx = points[k].x - points[k - 1].x;
                const dy = points[k].y - points[k - 1].y;
                const d = Math.hypot(dx, dy);
                if (d > 2) {
                    segs.push({ from: points[k - 1], to: points[k], len: d, startD: totalLen, endD: totalLen + d });
                    totalLen += d;
                }
            }

            if (totalLen < 90) continue;
            traces.push({ points, segs, totalLen });
        }

        const pulseCount = Math.min(traces.length, 9);
        for (let i = 0; i < pulseCount; i++) {
            const trace = traces[i % traces.length];
            const tailLen = 54 + rand() * 26;
            const cycleLen = trace.totalLen + tailLen + 70;
            pulses.push({
                traceIndex: i % traces.length,
                dist: rand() * cycleLen,
                speed: 44 + rand() * 28,
                tailLen,
                cycleLen
            });
        }
    }

    function renderStaticTraces() {
        if (!staticCtx) return;
        staticLayer.width = canvas.width;
        staticLayer.height = canvas.height;
        staticCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        staticCtx.clearRect(0, 0, width, height);

        staticCtx.lineCap = 'round';
        staticCtx.lineJoin = 'round';

        traces.forEach((trace) => {
            staticCtx.beginPath();
            staticCtx.lineWidth = 1.25;
            staticCtx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
            trace.points.forEach((pt, idx) => {
                if (idx === 0) staticCtx.moveTo(pt.x, pt.y);
                else staticCtx.lineTo(pt.x, pt.y);
            });
            staticCtx.stroke();

            // Solder pads / vias at start and end
            [trace.points[0], trace.points[trace.points.length - 1]].forEach((pad) => {
                staticCtx.beginPath();
                staticCtx.arc(pad.x, pad.y, 2.8, 0, Math.PI * 2);
                staticCtx.fillStyle = '#0b0f14';
                staticCtx.fill();
                staticCtx.lineWidth = 1.25;
                staticCtx.strokeStyle = 'rgba(148, 163, 184, 0.28)';
                staticCtx.stroke();
            });
        });
    }

    function pointOnTrace(trace, distance) {
        const clamped = Math.max(0, Math.min(trace.totalLen, distance));
        for (let i = 0; i < trace.segs.length; i++) {
            const seg = trace.segs[i];
            if (clamped <= seg.endD) {
                const t = (clamped - seg.startD) / seg.len;
                return {
                    x: seg.from.x + (seg.to.x - seg.from.x) * t,
                    y: seg.from.y + (seg.to.y - seg.from.y) * t
                };
            }
        }
        return trace.points[trace.points.length - 1];
    }

    function drawPulsePolyline(trace, startD, endD, alphaScale) {
        const steps = 14;
        const span = endD - startD;
        if (span <= 0.5) return;

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        for (let i = 0; i < steps; i++) {
            const d0 = startD + (span * i) / steps;
            const d1 = startD + (span * (i + 1)) / steps;
            const progress = (i + 1) / steps;
            const eased = progress * progress;

            // Collect exact polyline points between d0 and d1 so corners bend cleanly
            const subPts = [pointOnTrace(trace, d0)];
            for (let s = 0; s < trace.segs.length; s++) {
                const segEnd = trace.segs[s].endD;
                if (segEnd > d0 && segEnd < d1) {
                    subPts.push(trace.segs[s].to);
                }
            }
            subPts.push(pointOnTrace(trace, d1));

            ctx.beginPath();
            subPts.forEach((pt, idx) => {
                if (idx === 0) ctx.moveTo(pt.x, pt.y);
                else ctx.lineTo(pt.x, pt.y);
            });
            ctx.strokeStyle = `rgba(56, 189, 248, ${(eased * 0.65 * alphaScale).toFixed(3)})`;
            ctx.lineWidth = 1.2 + eased * 1.1;
            ctx.stroke();
        }
    }

    function resizeCanvas() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildCircuitLayout();
        renderStaticTraces();
    }

    function drawFrame() {
        if (!width || !height) return;
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(staticLayer, 0, 0, width, height);

        pulses.forEach((p) => {
            const trace = traces[p.traceIndex];
            if (!trace) return;

            const startD = Math.max(0, p.dist - p.tailLen);
            const endD = Math.min(trace.totalLen, p.dist);

            if (endD > startD) {
                const fadeIn = Math.min(1, p.dist / 28);
                const fadeOut = Math.min(1, Math.max(0, (trace.totalLen + p.tailLen - p.dist) / 36));
                const envelope = fadeIn * fadeOut;

                if (envelope > 0.02) {
                    drawPulsePolyline(trace, startD, endD, envelope);

                    if (p.dist <= trace.totalLen) {
                        const head = pointOnTrace(trace, p.dist);
                        ctx.beginPath();
                        ctx.arc(head.x, head.y, 4.5, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(56, 189, 248, ${(0.18 * envelope).toFixed(3)})`;
                        ctx.fill();

                        ctx.beginPath();
                        ctx.arc(head.x, head.y, 2, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(125, 211, 252, ${(0.9 * envelope).toFixed(3)})`;
                        ctx.fill();
                    }
                }
            }

            // Subtle arrival ring on destination pad
            const arrivalOffset = p.dist - trace.totalLen;
            if (arrivalOffset >= 0 && arrivalOffset <= 32) {
                const t = arrivalOffset / 32;
                const endPad = trace.points[trace.points.length - 1];
                ctx.beginPath();
                ctx.arc(endPad.x, endPad.y, 3 + t * 5, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(56, 189, 248, ${((1 - t) * 0.45).toFixed(3)})`;
                ctx.lineWidth = 1.25;
                ctx.stroke();
            }
        });
    }

    function updateToggleLabel() {
        toggleBtn.textContent = isPaused ? 'Putar animasi' : 'Jeda animasi';
        toggleBtn.setAttribute('aria-pressed', String(isPaused));
    }

    function tick(now) {
        if (isPaused) return;
        const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
        lastTime = now;

        pulses.forEach((p) => {
            p.dist = (p.dist + p.speed * dt) % p.cycleLen;
        });

        drawFrame();
        rafId = window.requestAnimationFrame(tick);
    }

    function setPaused(nextPaused) {
        isPaused = nextPaused;
        lastTime = 0;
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
