/* ==========================================================================
   NOVA SPACE — Data & Interactive Observatory Engine
   ========================================================================== */

const celestialData = [
    {
        id: "sun",
        name: "The Sun",
        type: "star",
        tagline: "G-Type Main-Sequence Star",
        distance: "0 AU (Center)",
        diameter: "1,392,700 km",
        temp: "5,500°C (Surface)",
        moons: "0",
        dayLength: "25.4 Earth days",
        gravity: "274 m/s²",
        atmosphere: "73% Hydrogen, 25% Helium",
        gradient: "radial-gradient(circle at 35% 35%, #fff7cc, #ffb703 55%, #fb5607 100%)",
        shadow: "0 0 40px rgba(255, 183, 3, 0.7)",
        description: "The gravitational anchor of our Solar System, containing 99.86% of all known mass in the system and generating energy via thermonuclear fusion."
    },
    {
        id: "mercury",
        name: "Mercury",
        type: "terrestrial",
        tagline: "Scorched Cratered World",
        distance: "57.9M km",
        diameter: "4,879 km",
        temp: "167°C (Mean)",
        moons: "0",
        dayLength: "58.6 Earth days",
        gravity: "3.7 m/s²",
        atmosphere: "Trace Exosphere (O₂, Na, H₂)",
        orbitRadius: 68,
        size: 10,
        speed: 0.032,
        angle: 0.5,
        gradient: "radial-gradient(circle at 30% 30%, #d6d3d1, #78716c 65%, #292524 100%)",
        shadow: "inset -14px -14px 28px rgba(0,0,0,0.85)",
        description: "The smallest and innermost planet in the Solar System. Its heavily cratered surface resembles Earth's Moon and experiences extreme thermal swings."
    },
    {
        id: "venus",
        name: "Venus",
        type: "terrestrial",
        tagline: "Supercritical Greenhouse",
        distance: "108.2M km",
        diameter: "12,104 km",
        temp: "464°C",
        moons: "0",
        dayLength: "243 Earth days",
        gravity: "8.87 m/s²",
        atmosphere: "96.5% CO₂, 3.5% N₂",
        orbitRadius: 96,
        size: 14,
        speed: 0.024,
        angle: 2.1,
        gradient: "radial-gradient(circle at 30% 30%, #fde68a, #d97706 65%, #78350f 100%)",
        shadow: "inset -16px -16px 30px rgba(0,0,0,0.8)",
        description: "Shrouded in thick sulfuric acid clouds, Venus traps heat in a runaway greenhouse effect, making it hotter than Mercury despite being twice as far from the Sun."
    },
    {
        id: "earth",
        name: "Earth",
        type: "terrestrial",
        tagline: "Oceanic Biosphere",
        distance: "149.6M km",
        diameter: "12,742 km",
        temp: "15°C",
        moons: "1 (Luna)",
        dayLength: "23h 56m",
        gravity: "9.81 m/s²",
        atmosphere: "78% N₂, 21% O₂, 1% Ar",
        orbitRadius: 130,
        size: 15,
        speed: 0.018,
        angle: 3.9,
        gradient: "radial-gradient(circle at 30% 30%, #60a5fa, #1d4ed8 55%, #065f46 80%, #090d16 100%)",
        shadow: "inset -16px -16px 30px rgba(0,0,0,0.8), 0 0 18px rgba(59,130,246,0.4)",
        description: "Our home world and the only astronomical object known to harbor life, protected by a dynamic magnetosphere and 71% liquid water coverage."
    },
    {
        id: "mars",
        name: "Mars",
        type: "terrestrial",
        tagline: "The Rust Frontier",
        distance: "227.9M km",
        diameter: "6,779 km",
        temp: "-65°C",
        moons: "2 (Phobos, Deimos)",
        dayLength: "24h 37m",
        gravity: "3.72 m/s²",
        atmosphere: "95% CO₂, 2.6% N₂",
        orbitRadius: 164,
        size: 12,
        speed: 0.014,
        angle: 5.2,
        gradient: "radial-gradient(circle at 30% 30%, #fca5a5, #dc2626 60%, #450a0a 100%)",
        shadow: "inset -14px -14px 28px rgba(0,0,0,0.85)",
        description: "Home to Olympus Mons, the tallest volcano in the Solar System, and ancient river valleys hinting at a warmer, wetter past."
    },
    {
        id: "jupiter",
        name: "Jupiter",
        type: "gas-giant",
        tagline: "Colossus of Storms",
        distance: "778.5M km",
        diameter: "139,820 km",
        temp: "-110°C",
        moons: "95 (Io, Europa, Ganymede...)",
        dayLength: "9h 55m",
        gravity: "24.79 m/s²",
        atmosphere: "90% Hydrogen, 10% Helium",
        orbitRadius: 212,
        size: 26,
        speed: 0.009,
        angle: 1.1,
        gradient: "repeating-linear-gradient(15deg, #fed7aa 0%, #d97706 14%, #9a3412 28%, #fde68a 42%, #7c2d12 58%)",
        shadow: "inset -20px -20px 36px rgba(0,0,0,0.82)",
        description: "More than twice as massive as all other planets combined, featuring banded ammonia clouds and the centuries-old Great Red Spot anticyclone."
    },
    {
        id: "saturn",
        name: "Saturn",
        type: "gas-giant",
        tagline: "Jewel of the Ecliptic",
        distance: "1.43B km",
        diameter: "116,460 km",
        temp: "-140°C",
        moons: "146 (Titan, Enceladus...)",
        dayLength: "10h 33m",
        gravity: "10.44 m/s²",
        atmosphere: "96% Hydrogen, 3% Helium",
        orbitRadius: 260,
        size: 22,
        speed: 0.0065,
        angle: 4.4,
        hasRing: true,
        gradient: "radial-gradient(circle at 35% 35%, #fef08a, #ca8a04 65%, #422006 100%)",
        shadow: "inset -18px -18px 34px rgba(0,0,0,0.82)",
        description: "Adorned with an expansive system of icy rings spanning 282,000 km across, alongside cryo-volcanic moon Enceladus and hazy Titan."
    },
    {
        id: "uranus",
        name: "Uranus",
        type: "ice-giant",
        tagline: "Tilted Cyan World",
        distance: "2.87B km",
        diameter: "50,724 km",
        temp: "-195°C",
        moons: "28 (Titania, Oberon...)",
        dayLength: "17h 14m",
        gravity: "8.69 m/s²",
        atmosphere: "83% H₂, 15% He, 2.3% Methane",
        orbitRadius: 300,
        size: 17,
        speed: 0.0045,
        angle: 2.8,
        gradient: "radial-gradient(circle at 30% 30%, #a5f3fc, #06b6d4 65%, #164e63 100%)",
        shadow: "inset -16px -16px 30px rgba(0,0,0,0.82)",
        description: "Rotating nearly on its side at a 98-degree axial tilt, Uranus experiences 42-year-long polar seasons and possesses a faint vertical ring system."
    },
    {
        id: "neptune",
        name: "Neptune",
        type: "ice-giant",
        tagline: "Supersonic Azure Giant",
        distance: "4.50B km",
        diameter: "49,244 km",
        temp: "-200°C",
        moons: "16 (Triton...)",
        dayLength: "16h 06m",
        gravity: "11.15 m/s²",
        atmosphere: "80% H₂, 19% He, 1.5% Methane",
        orbitRadius: 334,
        size: 16,
        speed: 0.0032,
        angle: 0.2,
        gradient: "radial-gradient(circle at 30% 30%, #60a5fa, #2563eb 65%, #1e1b4b 100%)",
        shadow: "inset -16px -16px 30px rgba(0,0,0,0.85)",
        description: "The outermost major planet, whipped by supersonic winds exceeding 2,100 km/h and orbited by captured Kuiper Belt object Triton."
    }
];

const missionsData = [
    {
        name: "Artemis III Lunar Landing",
        agency: "NASA / ESA",
        status: "Upcoming",
        target: "Lunar South Pole",
        launch: "2026",
        summary: "Returning humanity to the lunar surface to prospect water-ice deposits in permanently shadowed craters."
    },
    {
        name: "Europa Clipper",
        agency: "NASA JPL",
        status: "Active",
        target: "Jupiter / Europa",
        launch: "2024",
        summary: "Conducting 49 close flybys of Jupiter's icy moon Europa to determine if its subsurface ocean can support life."
    },
    {
        name: "James Webb Deep Field",
        agency: "NASA / ESA / CSA",
        status: "Active",
        target: "Sun-Earth L2",
        launch: "2021",
        summary: "Infrared observatory peering back over 13.5 billion years to witness the earliest galaxies and exoplanet atmospheres."
    },
    {
        name: "Dragonfly Rotorcraft",
        agency: "NASA APL",
        status: "Upcoming",
        target: "Saturn / Titan",
        launch: "2028",
        summary: "A nuclear-powered dual-quadcopter designed to fly across Titan's organic sand dunes and prebiotic chemistry sites."
    },
    {
        name: "Cassini-Huygens",
        agency: "NASA / ESA / ASI",
        status: "Completed",
        target: "Saturn System",
        launch: "1997–2017",
        summary: "Orbited Saturn for 13 years, landing the Huygens probe on Titan and discovering hydrothermal plumes on Enceladus."
    },
    {
        name: "Voyager Interstellar",
        agency: "NASA JPL",
        status: "Active",
        target: "Interstellar Medium",
        launch: "1977",
        summary: "Twin spacecraft operating beyond the heliopause over 24 billion km from Earth, sampling galactic cosmic rays."
    }
];

const astronautsData = [
    {
        name: "Cmdr. Elena Vance",
        role: "Mission Commander",
        initials: "EV",
        color: "linear-gradient(135deg, #00e5ff, #0284c7)",
        bio: "Veteran test pilot with 410 days in low-Earth orbit and lead flight strategist for lunar gateway docking.",
        evas: "6 EVAs",
        hours: "9,840 hrs"
    },
    {
        name: "Dr. Kenji Takahashi",
        role: "Astrophysics Specialist",
        initials: "KT",
        color: "linear-gradient(135deg, #a855f7, #6d28d9)",
        bio: "Lead spectrometer payload operator and deep-space radiation shielding researcher.",
        evas: "3 EVAs",
        hours: "6,120 hrs"
    },
    {
        name: "Maj. Amara Okafor",
        role: "Lunar Excursion Pilot",
        initials: "AO",
        color: "linear-gradient(135deg, #f59e0b, #b45309)",
        bio: "Autonomous descent systems engineer specializing in hazardous south-pole terrain navigation.",
        evas: "4 EVAs",
        hours: "7,450 hrs"
    },
    {
        name: "Dr. Lukas Lindqvist",
        role: "Exobiology Officer",
        initials: "LL",
        color: "linear-gradient(135deg, #10b981, #047857)",
        bio: "Specialist in extremophile biosignatures, ice-core sampling, and closed-loop life support.",
        evas: "2 EVAs",
        hours: "4,900 hrs"
    }
];

const galleryData = [
    {
        title: "Pillars of Creation (NGC 6611)",
        category: "nebula",
        instrument: "NIRCam Infrared Composite",
        description: "Towering columns of interstellar hydrogen gas and dust 6,500 light-years away in the Eagle Nebula where new stars ignite.",
        background: "radial-gradient(circle at 30% 70%, #f59e0b 0%, #9a3412 30%, #1e1b4b 70%, #030712 100%)"
    },
    {
        title: "Andromeda Core (M31)",
        category: "galaxy",
        instrument: "Wide Field Optical Array",
        description: "Our nearest major galactic neighbor containing roughly one trillion stars, approaching the Milky Way at 110 km/s.",
        background: "radial-gradient(ellipse at center, #fef08a 0%, #60a5fa 28%, #312e81 60%, #020617 95%)"
    },
    {
        title: "Valles Marineris Canyon",
        category: "surface",
        instrument: "Mars Reconnaissance Orbiter",
        description: "A tectonic rift system stretching over 4,000 km across the Martian equator and plunging up to 7 km deep.",
        background: "linear-gradient(135deg, #450a0a 0%, #b91c1c 45%, #f97316 75%, #1c1917 100%)"
    },
    {
        title: "Orion Molecular Cloud",
        category: "nebula",
        instrument: "Sub-Millimeter Spectrograph",
        description: "A stellar nursery visible to the naked eye, illuminated by the ultraviolet radiation of young Trapezium cluster stars.",
        background: "radial-gradient(circle at 65% 40%, #ec4899 0%, #7e22ce 40%, #0f172a 85%)"
    },
    {
        title: "Sombrero Galaxy (M104)",
        category: "galaxy",
        instrument: "Hubble Space Telescope",
        description: "Notable for its brilliant white bulbous core encircled by thick, symmetrical dust lanes in the constellation Virgo.",
        background: "radial-gradient(ellipse 80% 30% at 50% 50%, #fffbeb 0%, #38bdf8 35%, #090d16 75%)"
    },
    {
        title: "Enceladus South Polar Plumes",
        category: "surface",
        instrument: "Cassini Imaging Subsystem",
        description: "Geysers of water vapor, ice particles, and organic molecules erupting from tiger-stripe fractures into Saturn's E-ring.",
        background: "radial-gradient(circle at 50% 85%, #e0f2fe 0%, #0284c7 35%, #020617 80%)"
    }
];

const newsData = [
    {
        date: "DEC 09, 2026",
        title: "JWST Detects Dimethyl Sulfide Signatures on Temperate Super-Earth",
        summary: "Atmospheric transmission spectroscopy reveals intriguing carbon-bearing molecules in the habitable zone of K2-18b.",
        fullText: "Using high-resolution near-infrared spectroscopy, astronomers have confirmed abundant methane and carbon dioxide alongside tentative indicators of dimethyl sulfide in the atmosphere of a Hycean exoplanet candidate 120 light-years away. Follow-up transit observations are scheduled for Q1 2027."
    },
    {
        date: "DEC 04, 2026",
        title: "Solar Cycle 25 Peaks With X9.2 Coronal Mass Ejection",
        summary: "Geomagnetic storms trigger vivid auroras down to mid-latitudes while orbital satellites enter safe-mode protocols.",
        fullText: "Active sunspot region AR3892 unleashed an X9.2-class solar flare early Tuesday, hurling a fast-moving coronal mass ejection toward Earth. Space weather forecasters recorded G4 geomagnetic conditions, providing breathtaking auroral displays without disrupting primary power grids."
    },
    {
        date: "NOV 27, 2026",
        title: "Europa Clipper Completes Trajectory Correction Burn",
        summary: "Deep-space propulsion telemetry confirms nominal velocity gain ahead of upcoming Mars gravity assist.",
        fullText: "Flight controllers at Jet Propulsion Laboratory verified a 14-minute main engine burn, placing Europa Clipper squarely on its resonant corridor toward the Jovian system. All nine science instruments passed post-launch thermal vacuum diagnostics."
    }
];

/* ==========================================================================
   1. Animated Starfield Canvas
   ========================================================================== */
function initStarfield() {
    const canvas = document.getElementById("starfield");
    const ctx = canvas.getContext("2d");
    let width, height, stars = [];

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        stars = Array.from({ length: Math.min(260, Math.floor((width * height) / 6000)) }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: Math.random() * 1.6 + 0.3,
            alpha: Math.random(),
            delta: (Math.random() * 0.015 + 0.003) * (Math.random() < 0.5 ? 1 : -1),
            driftX: (Math.random() - 0.5) * 0.08,
            driftY: (Math.random() - 0.5) * 0.08
        }));
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (const s of stars) {
            s.alpha += s.delta;
            if (s.alpha <= 0.15 || s.alpha >= 1) s.delta *= -1;
            s.x = (s.x + s.driftX + width) % width;
            s.y = (s.y + s.driftY + height) % height;

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220, 240, 255, ${s.alpha})`;
            ctx.fill();
        }
        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", resize);
    resize();
    animate();
}

/* ==========================================================================
   2. Interactive Solar System Simulator
   ========================================================================== */
function initSolarSystem() {
    const stage = document.getElementById("solarStage");
    const hud = document.getElementById("solarHud");
    const toggleOrbitBtn = document.getElementById("toggleOrbitBtn");
    const toggleLabelsBtn = document.getElementById("toggleLabelsBtn");
    const speedSlider = document.getElementById("speedSlider");

    let isPaused = false;
    let speedMultiplier = 1;
    const orbitingPlanets = celestialData.filter(p => p.orbitRadius);
    const nodes = [];

    // Sun click handler
    const sunEl = stage.querySelector(".sun");
    sunEl.addEventListener("click", () => openPlanetModal(celestialData[0]));
    sunEl.addEventListener("mouseenter", () => {
        hud.innerHTML = `<strong>The Sun</strong> • Surface Temp: 5,500°C • Diameter: 1,392,700 km • Click for full star telemetry`;
    });

    orbitingPlanets.forEach(planet => {
        // Create orbit ring
        const ring = document.createElement("div");
        ring.className = "orbit-ring";
        ring.dataset.planet = planet.id;
        stage.appendChild(ring);

        // Create planet node
        const node = document.createElement("div");
        node.className = "planet-node";
        node.style.width = `${planet.size}px`;
        node.style.height = `${planet.size}px`;
        node.style.background = planet.gradient;

        if (planet.hasRing) {
            const saturnRing = document.createElement("div");
            saturnRing.className = "saturn-ring";
            node.appendChild(saturnRing);
        }

        const label = document.createElement("span");
        label.className = "planet-label";
        label.textContent = planet.name;
        node.appendChild(label);

        node.addEventListener("mouseenter", () => {
            ring.classList.add("highlight");
            hud.innerHTML = `<strong>${planet.name}</strong> • Distance: ${planet.distance} • Temp: ${planet.temp} • Moons: ${planet.moons}`;
        });

        node.addEventListener("mouseleave", () => {
            ring.classList.remove("highlight");
        });

        node.addEventListener("click", () => openPlanetModal(planet));

        stage.appendChild(node);
        nodes.push({ planet, node, ring });
    });

    function updatePositions() {
        const rect = stage.getBoundingClientRect();
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const scale = Math.min(rect.width, rect.height) / 740;

        nodes.forEach(item => {
            const r = item.planet.orbitRadius * scale;
            item.ring.style.width = `${r * 2}px`;
            item.ring.style.height = `${r * 2}px`;

            if (!isPaused) {
                item.planet.angle += item.planet.speed * speedMultiplier;
            }

            const x = cx + Math.cos(item.planet.angle) * r;
            const y = cy + Math.sin(item.planet.angle) * r;
            item.node.style.left = `${x}px`;
            item.node.style.top = `${y}px`;
        });

        requestAnimationFrame(updatePositions);
    }

    toggleOrbitBtn.addEventListener("click", () => {
        isPaused = !isPaused;
        toggleOrbitBtn.textContent = isPaused ? "Resume Orbits" : "Pause Orbits";
        toggleOrbitBtn.classList.toggle("active", !isPaused);
    });

    toggleLabelsBtn.addEventListener("click", () => {
        stage.classList.toggle("hide-labels");
        const hidden = stage.classList.contains("hide-labels");
        toggleLabelsBtn.textContent = hidden ? "Show Labels" : "Hide Labels";
    });

    speedSlider.addEventListener("input", e => {
        speedMultiplier = parseFloat(e.target.value);
    });

    updatePositions();
}

/* ==========================================================================
   3. Render Planets Catalog + Search & Filtering
   ========================================================================== */
function renderPlanets(filterType = "all", searchQuery = "") {
    const grid = document.getElementById("planetsGrid");
    const planetsOnly = celestialData.filter(p => p.type !== "star");

    const filtered = planetsOnly.filter(p => {
        const matchesType = filterType === "all" || p.type === filterType;
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch = !q ||
            p.name.toLowerCase().includes(q) ||
            p.tagline.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q);
        return matchesType && matchesSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="color: var(--text-secondary); grid-column: 1/-1;">No celestial worlds match your current telemetry filter.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(planet => `
        <article class="planet-card" data-id="${planet.id}">
            <div class="planet-visual">
                <span class="planet-type-badge">${planet.type.replace("-", " ")}</span>
                <div class="planet-sphere" style="background: ${planet.gradient}; box-shadow: ${planet.shadow};">
                    ${planet.hasRing ? '<div class="saturn-ring"></div>' : ''}
                </div>
            </div>
            <div class="planet-info">
                <h3>${planet.name}</h3>
                <p class="planet-tagline">${planet.tagline}</p>
                <div class="planet-mini-stats">
                    <div class="mini-stat"><span>DISTANCE</span>${planet.distance}</div>
                    <div class="mini-stat"><span>MEAN TEMP</span>${planet.temp}</div>
                    <div class="mini-stat"><span>DIAMETER</span>${planet.diameter}</div>
                    <div class="mini-stat"><span>MOONS</span>${planet.moons.split(" ")[0]}</div>
                </div>
            </div>
        </article>
    `).join("");

    grid.querySelectorAll(".planet-card").forEach(card => {
        card.addEventListener("click", () => {
            const planet = celestialData.find(p => p.id === card.dataset.id);
            if (planet) openPlanetModal(planet);
        });
    });
}

/* ==========================================================================
   4. Render Missions, Astronauts, Gallery & News
   ========================================================================== */
function renderMissions(statusFilter = "all") {
    const grid = document.getElementById("missionsGrid");
    const filtered = statusFilter === "all"
        ? missionsData
        : missionsData.filter(m => m.status === statusFilter);

    grid.innerHTML = filtered.map(m => `
        <div class="mission-card">
            <div class="mission-top">
                <span class="mission-agency">${m.agency}</span>
                <span class="status-badge status-${m.status}">${m.status}</span>
            </div>
            <h3>${m.name}</h3>
            <p>${m.summary}</p>
            <div class="mission-meta">
                <span>Target: <strong>${m.target}</strong></span>
                <span>Window: <strong>${m.launch}</strong></span>
            </div>
        </div>
    `).join("");
}

function renderAstronauts() {
    const grid = document.getElementById("astronautsGrid");
    grid.innerHTML = astronautsData.map(a => `
        <div class="astronaut-card">
            <div class="astronaut-avatar" style="background: ${a.color};">${a.initials}</div>
            <div class="astronaut-role">${a.role}</div>
            <h3>${a.name}</h3>
            <p class="astronaut-bio">${a.bio}</p>
            <div class="astronaut-stats">
                <span><strong>${a.evas}</strong> Spacewalks</span>
                <span><strong>${a.hours}</strong> Flight</span>
            </div>
        </div>
    `).join("");
}

function renderGallery(category = "all") {
    const grid = document.getElementById("galleryGrid");
    const filtered = category === "all"
        ? galleryData
        : galleryData.filter(item => item.category === category);

    grid.innerHTML = filtered.map((item, idx) => `
        <div class="gallery-item" data-idx="${idx}">
            <div class="gallery-art" style="background: ${item.background};"></div>
            <div class="gallery-overlay">
                <span class="gallery-cat">${item.category} • ${item.instrument}</span>
                <h3>${item.title}</h3>
            </div>
        </div>
    `).join("");

    grid.querySelectorAll(".gallery-item").forEach(el => {
        el.addEventListener("click", () => {
            const item = filtered[parseInt(el.dataset.idx, 10)];
            openCustomModal(`
                <div style="height: 240px; border-radius: 14px; margin-bottom: 22px; background: ${item.background};"></div>
                <span class="section-tag">${item.category.toUpperCase()} • ${item.instrument}</span>
                <h2 style="margin-bottom: 12px;">${item.title}</h2>
                <p style="color: var(--text-secondary); line-height: 1.7;">${item.description}</p>
            `);
        });
    });
}

function renderNews() {
    const grid = document.getElementById("newsGrid");
    grid.innerHTML = newsData.map((n, idx) => `
        <article class="news-card">
            <div>
                <div class="news-date">${n.date}</div>
                <h3>${n.title}</h3>
                <p>${n.summary}</p>
            </div>
            <button class="read-more-btn" data-idx="${idx}">Read Transmission →</button>
        </article>
    `).join("");

    grid.querySelectorAll(".read-more-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const article = newsData[parseInt(btn.dataset.idx, 10)];
            openCustomModal(`
                <span class="section-tag">OBSERVATORY DISPATCH • ${article.date}</span>
                <h2 style="margin-bottom: 16px;">${article.title}</h2>
                <p style="color: var(--text-secondary); line-height: 1.8; font-size: 1rem;">${article.fullText}</p>
            `);
        });
    });
}

/* ==========================================================================
   5. Modal Engine & Telemetry Popups
   ========================================================================== */
const modalBackdrop = document.getElementById("detailModal");
const modalBody = document.getElementById("modalBody");
const modalCloseBtn = document.getElementById("modalCloseBtn");

function openCustomModal(htmlContent) {
    modalBody.innerHTML = htmlContent;
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
}

function openPlanetModal(planet) {
    openCustomModal(`
        <div class="modal-planet-header">
            <div class="planet-sphere" style="width: 110px; height: 110px; flex-shrink: 0; background: ${planet.gradient}; box-shadow: ${planet.shadow};">
                ${planet.hasRing ? '<div class="saturn-ring"></div>' : ''}
            </div>
            <div>
                <span class="section-tag">${planet.type.toUpperCase()}</span>
                <h2 style="font-size: 2rem; margin-bottom: 4px;">${planet.name}</h2>
                <p style="color: var(--accent-cyan); font-size: 0.95rem;">${planet.tagline}</p>
            </div>
        </div>
        <p style="color: var(--text-secondary); line-height: 1.7;">${planet.description}</p>
        <div class="modal-telemetry-grid">
            <div class="telemetry-box"><span>Distance from Sun</span><strong>${planet.distance}</strong></div>
            <div class="telemetry-box"><span>Equatorial Diameter</span><strong>${planet.diameter}</strong></div>
            <div class="telemetry-box"><span>Mean Temperature</span><strong>${planet.temp}</strong></div>
            <div class="telemetry-box"><span>Surface Gravity</span><strong>${planet.gravity}</strong></div>
            <div class="telemetry-box"><span>Rotation Period</span><strong>${planet.dayLength}</strong></div>
            <div class="telemetry-box"><span>Known Moons</span><strong>${planet.moons}</strong></div>
        </div>
        <div class="telemetry-box">
            <span>Atmospheric Composition</span>
            <strong style="color: var(--text-primary); font-family: var(--font-sans);">${planet.atmosphere}</strong>
        </div>
    `);
}

function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
}

modalCloseBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", e => {
    if (e.target === modalBackdrop) closeModal();
});
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeModal();
});

/* ==========================================================================
   6. Navigation, Counters, Filters & Live Telemetry
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initStarfield();
    initSolarSystem();
    renderPlanets();
    renderMissions();
    renderAstronauts();
    renderGallery();
    renderNews();

    // Navbar scroll effect & mobile menu
    const navbar = document.getElementById("navbar");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");

    window.addEventListener("scroll", () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    });

    mobileMenuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => navLinks.classList.remove("active"));
    });

    // Hero stat counters
    document.querySelectorAll(".stat-val").forEach(el => {
        const target = parseInt(el.dataset.target, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 45));
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                el.textContent = target + (target > 50 ? "+" : "");
                clearInterval(timer);
            } else {
                el.textContent = current;
            }
        }, 30);
    });

    // Planet Search & Filter Pills
    let activePlanetFilter = "all";
    let activePlanetSearch = "";

    document.getElementById("planetSearch").addEventListener("input", e => {
        activePlanetSearch = e.target.value;
        renderPlanets(activePlanetFilter, activePlanetSearch);
    });

    document.getElementById("planetFilters").addEventListener("click", e => {
        if (!e.target.classList.contains("pill")) return;
        document.querySelectorAll("#planetFilters .pill").forEach(p => p.classList.remove("active"));
        e.target.classList.add("active");
        activePlanetFilter = e.target.dataset.filter;
        renderPlanets(activePlanetFilter, activePlanetSearch);
    });

    // Mission Filter Pills
    document.getElementById("missionFilters").addEventListener("click", e => {
        if (!e.target.classList.contains("pill")) return;
        document.querySelectorAll("#missionFilters .pill").forEach(p => p.classList.remove("active"));
        e.target.classList.add("active");
        renderMissions(e.target.dataset.status);
    });

    // Gallery Filter Pills
    document.getElementById("galleryFilters").addEventListener("click", e => {
        if (!e.target.classList.contains("pill")) return;
        document.querySelectorAll("#galleryFilters .pill").forEach(p => p.classList.remove("active"));
        e.target.classList.add("active");
        renderGallery(e.target.dataset.cat);
    });

    // Live Telemetry Button
    document.getElementById("launchTelemetryBtn").addEventListener("click", () => {
        openCustomModal(`
            <span class="section-tag">DEEP SPACE NETWORK • LIVE STATUS</span>
            <h2 style="margin-bottom: 12px;">Orbital Telemetry Link</h2>
            <p style="color: var(--text-secondary); margin-bottom: 20px;">Real-time downlink metrics from Goldstone, Madrid, and Canberra tracking stations.</p>
            <div class="modal-telemetry-grid">
                <div class="telemetry-box"><span>ISS Altitude</span><strong>418.4 km</strong></div>
                <div class="telemetry-box"><span>Orbital Velocity</span><strong>27,580 km/h</strong></div>
                <div class="telemetry-box"><span>Solar Wind Speed</span><strong>432 km/s</strong></div>
                <div class="telemetry-box"><span>Voyager 1 Distance</span><strong>166.2 AU</strong></div>
            </div>
            <p style="font-size: 0.85rem; color: #34d399;">● All Deep Space Network transponders locked and nominal.</p>
        `);
    });

    // Newsletter Subscription
    document.getElementById("newsletterForm").addEventListener("submit", e => {
        e.preventDefault();
        const emailInput = document.getElementById("newsletterEmail");
        const feedback = document.getElementById("newsletterFeedback");
        feedback.textContent = `Coordinates locked! Telemetry alerts routed to ${emailInput.value}.`;
        emailInput.value = "";
    });
});