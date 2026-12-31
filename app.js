// 1. DICCIONARIO DE TRADUCCIONES
const traducciones = {
    es: {
        nav_escucha: "Escucha aquí",
        nav_disco: "Discografía",
        nav_universo: "El Universo",
        hero_desc: "Un viaje sonoro entre la luz y el abismo",
        music_titulo: "Discografía",
        music_hint: "Haz clic para explorar cada álbum",
        cap_01: "CAPÍTULO 01",
        cap_02: "CAPÍTULO 02",
        cap_03: "CAPÍTULO 03",
        album_tracks: "12 canciones",
        card_astera: "<strong class=\"album-desc-name\">✦ Astera ✦</strong><span>Un escape mágico y fantástico lejos de la realidad.</span>",
        card_hush: "<strong class=\"album-desc-name\">✦ Hush ✦</strong><span>Un espacio oscuro y metafórico que explora el trauma, la soledad y las heridas ocultas.</span>",
        card_gravity: "<strong class=\"album-desc-name\">✦ Gravity ✦</strong><span>El aterrizaje en el mundo real; una mirada madura y segura frente a la belleza y crueldad de la vida.</span>",
        listen_titulo: "Escucha aquí",
        social_titulo: "Redes sociales",
        lore_titulo: "El Universo de AMADA",
        lore_p1: "AMADA es una artista virtual nacida como un proyecto musical de narrativa continua.<br>Cada álbum es un capítulo que sigue la historia del anterior.",
        lore_p2: "Su universo mezcla una estética femenina, juvenil, soñadora y ligeramente inquietante con un sonido dark\u2011pop y dream\u2011pop.",
        lore_p3: "Melodías pegadizas, ritmos marcados, vocales expresivas y producción pop moderna, manteniendo una identidad reconocible en cada era.",
        footer_copy: "© 2026 AMADA. Todos los derechos reservados."
    },
    en: {
        nav_escucha: "Listen here",
        nav_disco: "Discography",
        nav_universo: "The Universe",
        hero_desc: "A sonic journey between light and the abyss",
        music_titulo: "Discography",
        music_hint: "Click to explore each album",
        cap_01: "CHAPTER 01",
        cap_02: "CHAPTER 02",
        cap_03: "CHAPTER 03",
        album_tracks: "12 tracks",
        card_astera: "<strong class=\"album-desc-name\">✦ Astera ✦</strong><span>A magical, fantastical escape far from reality.</span>",
        card_hush: "<strong class=\"album-desc-name\">✦ Hush ✦</strong><span>A dark, metaphorical space exploring trauma, loneliness, and hidden wounds.</span>",
        card_gravity: "<strong class=\"album-desc-name\">✦ Gravity ✦</strong><span>The landing in the real world; a mature, confident gaze facing life's beauty and cruelty.</span>",
        listen_titulo: "Listen here",
        social_titulo: "Social Media",
        lore_titulo: "AMADA's Universe",
        lore_p1: "AMADA is a virtual artist born as a musical project with a continuous narrative.<br>Each album is a chapter that continues the story of the previous one.",
        lore_p2: "Her universe blends a feminine, youthful, dreamy, and slightly eerie aesthetic with a dark\u2011pop and dream\u2011pop sound.",
        lore_p3: "Catchy melodies, punchy rhythms, expressive vocals, and modern pop production, maintaining a recognizable identity in every era.",
        footer_copy: "© 2026 AMADA. All rights reserved."
    }
};

// 2. SELECCIONAR ELEMENTOS
const btnEs = document.getElementById("btn-es");
const btnEn = document.getElementById("btn-en");
const langSwitch = document.querySelector(".lang-switch");
const elementosATraducir = document.querySelectorAll("[data-tr]");

// 3. FUNCIÓN PARA CAMBIAR IDIOMA
function aplicarFuenteTilde() {
    document.querySelectorAll("#listen h2, #music h2, #lore h2, .menu a").forEach((el) => {
        el.innerHTML = el.textContent.replace(/([íÍ])/g, '<span class="accent-i">$1</span>');
    });
}

function cambiarIdioma(idioma) {
    document.documentElement.lang = idioma;
    document.title = "AMADA ✦ Virtual Artist";
    // Cambiar los textos
    elementosATraducir.forEach((elemento) => {
        const clave = elemento.getAttribute("data-tr");
        elemento.innerHTML = traducciones[idioma][clave];
    });
    aplicarFuenteTilde();

    // Cambiar el estilo del interruptor deslizante y el tooltip
    if (idioma === "en") {
        btnEn.classList.add("active");
        btnEn.classList.remove("inactive");
        btnEs.classList.add("inactive");
        btnEs.classList.remove("active");
        if (langSwitch) {
            langSwitch.classList.add("is-en");
            langSwitch.setAttribute("data-tooltip", "Cambiar a Español");
            langSwitch.setAttribute("aria-label", "Cambiar a Español");
        }
    } else {
        btnEs.classList.add("active");
        btnEs.classList.remove("inactive");
        btnEn.classList.add("inactive");
        btnEn.classList.remove("active");
        if (langSwitch) {
            langSwitch.classList.remove("is-en");
            langSwitch.setAttribute("data-tooltip", "Switch to English");
            langSwitch.setAttribute("aria-label", "Switch to English");
        }
    }
}

// 4. DETECCIÓN AUTOMÁTICA DE IDIOMA + PERSISTENCIA EN LOCALSTORAGE
const LANG_STORAGE_KEY = "amada_lang";

function obtenerIdiomaInicial() {
    try {
        const guardado = localStorage.getItem(LANG_STORAGE_KEY);
        if (guardado === "es" || guardado === "en") {
            return guardado;
        }
    } catch (_) {
        // Ignorar si localStorage no está disponible (ej. modo privado estricto)
    }

    const navLang = (navigator.language || navigator.userLanguage || "").toLowerCase();
    return navLang.startsWith("es") ? "es" : "en";
}

function guardarIdioma(idioma) {
    try {
        localStorage.setItem(LANG_STORAGE_KEY, idioma);
    } catch (_) {
        // Ignorar si localStorage no está disponible
    }
}

// Escuchar los clics en el botón de idioma (alterna ES <-> EN y guarda la preferencia)
if (langSwitch) {
    langSwitch.addEventListener("click", () => {
        const nextLang = btnEn.classList.contains("active") ? "es" : "en";
        guardarIdioma(nextLang);
        cambiarIdioma(nextLang);
    });
}

// Aplicar idioma inicial al cargar la página
cambiarIdioma(obtenerIdiomaInicial());

// Pausar / reanudar video de fondo (mostrando amada-fondo2.jpeg al pausar)
const heroSection = document.getElementById("hero");
const heroVideo = document.querySelector(".hero-video");
const btnHeroVideo = document.getElementById("btn-hero-video");

function setHeroVideoPaused(paused) {
    if (!heroSection || !heroVideo || !btnHeroVideo) return;
    heroSection.classList.toggle("video-paused", paused);
    btnHeroVideo.setAttribute("aria-pressed", String(paused));
    const isEn = btnEn.classList.contains("active");
    const label = paused
        ? (isEn ? "Play video" : "Reproducir video")
        : (isEn ? "Pause video" : "Pausar video");
    btnHeroVideo.setAttribute("aria-label", label);
    btnHeroVideo.setAttribute("title", label);
    if (paused) {
        heroVideo.pause();
    } else {
        heroVideo.play().catch(() => {});
    }
}

if (heroVideo && btnHeroVideo) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setHeroVideoPaused(true);
    }

    btnHeroVideo.addEventListener("click", () => {
        const isPaused = heroSection.classList.contains("video-paused");
        setHeroVideoPaused(!isPaused);
    });
}

// 5. GIRO 3D CONTINUO A LA IZQUIERDA (NOMBRE -> TEXTO -> PORTADA -> NOMBRE) + AURA POR TARJETA
const albumCards = document.querySelectorAll(".album-card:not(.coming-soon)");
const hasHoverPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

albumCards.forEach((card) => {
    const inner = card.querySelector(".album-card-inner");
    const front = card.querySelector(".album-front");
    const back = card.querySelector(".album-back");
    const stages = [
        card.querySelector(".album-stage-title"),
        card.querySelector(".album-stage-desc"),
        card.querySelector(".album-stage-cover")
    ];
    let step = 0;
    let flipTimer = null;

    inner.addEventListener("transitionend", (e) => {
        if (e.propertyName === "transform") {
            card.classList.remove("is-flipping");
            clearTimeout(flipTimer);
        }
    });

    card.addEventListener("click", () => {
        step += 1;
        const stageIdx = step % stages.length;
        const nextStage = stages[stageIdx];
        const incomingFace = step % 2 === 0 ? front : back;

        // Activa will-change: transform solo durante el giro 3D
        card.classList.add("is-flipping");
        clearTimeout(flipTimer);
        flipTimer = setTimeout(() => card.classList.remove("is-flipping"), 720);

        // Oculta cualquier etapa previa en la cara entrante y coloca la siguiente
        Array.from(incomingFace.querySelectorAll(":scope > .album-stage")).forEach((child) => {
            child.hidden = true;
            card.appendChild(child);
        });
        nextStage.hidden = false;
        incomingFace.insertBefore(nextStage, incomingFace.firstChild);

        inner.style.setProperty("--flip-deg", `${step * -180}deg`);

        // Apaga el resplandor de las demás tarjetas y lo activa solo en la última clickeada si está abierta
        albumCards.forEach((c) => c.classList.remove("is-selected"));
        if (stageIdx !== 0) {
            card.classList.add("is-selected");
        }
    });

    // Seguimiento del cursor solo para variables CSS del foil (--mx, --my), sin mover el aura ambiental
    if (hasHoverPointer) {
        card.addEventListener("pointermove", (e) => {
            if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
            const rect = card.getBoundingClientRect();
            const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
            const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
            const angle = Math.atan2(y - 50, x - 50) * (180 / Math.PI) + 135;

            card.style.setProperty("--mx", `${x.toFixed(1)}%`);
            card.style.setProperty("--my", `${y.toFixed(1)}%`);
            card.style.setProperty("--holo-angle", `${angle.toFixed(1)}deg`);
        });

        card.addEventListener("pointerleave", () => {
            card.style.setProperty("--mx", "50%");
            card.style.setProperty("--my", "50%");
            card.style.setProperty("--holo-angle", "135deg");
        });
    }
});

// 6. ESTELA DE ESTRELLAS BRILLANTES (BRILLANTINA) QUE SIGUE AL CURSOR (PC) Y DESTELLO AL TOCAR (MÓVIL)
(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    const canvas = document.createElement("canvas");
    canvas.className = "sparkle-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    const colors = ["#b178d2", "#ffaee1", "#a6f3fe", "#FFF0A6"];
    const touchColors = colors;
    const particles = [];
    const maxParticles = 140;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null;
    let lastX = null;
    let lastY = null;

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener("resize", resize);

    function spawnSparkle(x, y, burst = false) {
        if (particles.length >= maxParticles) {
            particles.shift();
        }
        const isStar = Math.random() < 0.52;
        const speed = burst ? 0.6 + Math.random() * 1.8 : 0.15 + Math.random() * 0.6;
        const angle = Math.random() * Math.PI * 2;
        particles.push({
            x: x + (Math.random() - 0.5) * (burst ? 14 : 16),
            y: y + (Math.random() - 0.5) * (burst ? 14 : 16),
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed + (burst ? 0.15 : 0.35),
            drag: 0.985,
            gravity: 0.018,
            size: isStar ? 2.8 + Math.random() * 4.5 : 1 + Math.random() * 2,
            isStar,
            color: colors[Math.floor(Math.random() * colors.length)],
            life: 0,
            maxLife: 34 + Math.random() * 34,
            rotation: Math.random() * Math.PI,
            rotSpeed: (Math.random() - 0.5) * 0.08,
            twinklePhase: Math.random() * Math.PI * 2,
            twinkleSpeed: 0.22 + Math.random() * 0.28
        });
    }

    // Destello delicado para móvil reutilizando exactamente las mismas estrellas de 4 puntas de PC
    function spawnTouchBurst(x, y) {
        const count = 5 + Math.floor(Math.random() * 3); // 5 a 7 estrellitas
        const baseAngle = Math.random() * Math.PI * 2;

        for (let i = 0; i < count; i++) {
            if (particles.length >= maxParticles) {
                particles.shift();
            }
            const angle = baseAngle + (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
            const speed = 0.45 + Math.random() * 0.85;
            const isStar = i < count - 1 || Math.random() < 0.7;
            particles.push({
                x: x + Math.cos(angle) * (4 + Math.random() * 6),
                y: y + Math.sin(angle) * (4 + Math.random() * 6),
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                drag: 0.955,
                gravity: 0.01,
                size: isStar ? 3.2 + Math.random() * 4.2 : 1.4 + Math.random() * 1.6,
                isStar,
                color: touchColors[Math.floor(Math.random() * touchColors.length)],
                life: 0,
                maxLife: 32 + Math.random() * 14,
                rotation: Math.random() * Math.PI,
                rotSpeed: (Math.random() - 0.5) * 0.07,
                twinklePhase: Math.random() * Math.PI * 2,
                twinkleSpeed: 0.24 + Math.random() * 0.24
            });
        }
    }

    function drawFourPointStar(x, y, outerR, rotation) {
        const innerR = outerR * 0.28;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? outerR : innerR;
            const a = (i * Math.PI) / 4;
            const px = Math.cos(a) * r;
            const py = Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    function animate() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.life += 1;
            if (p.life >= p.maxLife) {
                particles.splice(i, 1);
                continue;
            }

            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity; // caída suave tipo brillantina
            p.vx *= p.drag;
            p.vy *= p.drag < 0.98 ? p.drag : 1;
            p.rotation += p.rotSpeed;

            const progress = p.life / p.maxLife;
            const fade = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;
            const twinkle = 0.55 + 0.45 * Math.sin(p.life * p.twinkleSpeed + p.twinklePhase);
            const alpha = Math.max(0, fade * twinkle);
            const scale = 0.65 + 0.35 * twinkle;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = p.isStar ? 10 : 6;

            if (p.isStar) {
                drawFourPointStar(p.x, p.y, p.size * scale, p.rotation);
            } else {
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * scale, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }

        if (particles.length > 0) {
            rafId = requestAnimationFrame(animate);
        } else {
            rafId = null;
        }
    }

    function ensureLoop() {
        if (!rafId) {
            rafId = requestAnimationFrame(animate);
        }
    }

    if (hasFinePointer) {
        window.addEventListener("pointermove", (e) => {
            if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
            const dx = lastX === null ? 99 : e.clientX - lastX;
            const dy = lastY === null ? 99 : e.clientY - lastY;
            const dist = Math.hypot(dx, dy);

            if (dist >= 6) {
                const count = Math.min(3, Math.max(1, Math.floor(dist / 14)));
                for (let i = 0; i < count; i++) {
                    spawnSparkle(e.clientX, e.clientY, false);
                }
                lastX = e.clientX;
                lastY = e.clientY;
                ensureLoop();
            }
        }, { passive: true });
    }

    window.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "touch") {
            spawnTouchBurst(e.clientX, e.clientY);
            ensureLoop();
            return;
        }
        if (!hasFinePointer) return;
        if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
        for (let i = 0; i < 9; i++) {
            spawnSparkle(e.clientX, e.clientY, true);
        }
        ensureLoop();
    }, { passive: true });
})();

// 7. BRILLOS DE ESTRELLAS EN LOS TÍTULOS DE SECCIÓN
(() => {
    const headings = document.querySelectorAll("#listen h2, #music h2, #lore h2");
    const sparkleLayout = [
        { x: "-14px", y: "18%", size: "11px", color: "#ffaee1", star: true, dur: "2.4s", delay: "0s" },
        { x: "-4px", y: "82%", size: "3.5px", color: "#FFF0A6", star: false, dur: "1.9s", delay: "0.7s" },
        { x: "18%", y: "-8px", size: "8px", color: "#a6f3fe", star: true, dur: "2.8s", delay: "0.4s" },
        { x: "48%", y: "-10px", size: "3px", color: "#ffffff", star: false, dur: "2.1s", delay: "1.1s" },
        { x: "78%", y: "-6px", size: "9px", color: "#b178d2", star: true, dur: "2.6s", delay: "1.5s" },
        { x: "calc(100% + 14px)", y: "22%", size: "12px", color: "#a6f3fe", star: true, dur: "2.5s", delay: "0.3s" },
        { x: "calc(100% + 6px)", y: "80%", size: "8px", color: "#FFF0A6", star: true, dur: "2.2s", delay: "1.2s" },
        { x: "30%", y: "calc(100% + 6px)", size: "3px", color: "#ffaee1", star: false, dur: "2.3s", delay: "0.9s" },
        { x: "68%", y: "calc(100% + 5px)", size: "8px", color: "#FFF0A6", star: true, dur: "2.7s", delay: "1.8s" }
    ];

    headings.forEach((heading) => {
        const wrap = document.createElement("span");
        wrap.className = "title-sparkle-wrap";
        heading.parentNode.insertBefore(wrap, heading);
        wrap.appendChild(heading);

        sparkleLayout.forEach((s) => {
            const el = document.createElement("span");
            el.className = s.star ? "title-sparkle" : "title-sparkle title-sparkle-dot";
            el.setAttribute("aria-hidden", "true");
            if (s.star) el.textContent = "✦";
            el.style.setProperty("--sx", s.x);
            el.style.setProperty("--sy", s.y);
            el.style.setProperty("--ss", s.size);
            el.style.setProperty("--sc", s.color);
            el.style.setProperty("--sd", s.dur);
            el.style.setProperty("--sdelay", s.delay);
            wrap.appendChild(el);
        });
    });
})();

// 8. BRILLANTINA SUTIL EN EL FONDO (COLORES DE LOS 3 ÁLBUMES)
(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = document.createElement("canvas");
    canvas.className = "bg-glitter-canvas";
    canvas.setAttribute("aria-hidden", "true");
    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");
    const albumColors = ["#b178d2", "#ffaee1", "#a6f3fe", "#FFF0A6"];
    let specks = [];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function createSpecks(width, height) {
        const count = Math.min(95, Math.max(40, Math.floor((width * height) / 17000)));
        specks = Array.from({ length: count }, () => {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.05 + Math.random() * 0.1;
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                size: 2.4 + Math.random() * 2.2,
                color: albumColors[Math.floor(Math.random() * albumColors.length)],
                baseAlpha: 0.16 + Math.random() * 0.34,
                twinkleSpeed: 0.008 + Math.random() * 0.018,
                phase: Math.random() * Math.PI * 2,
                driftX: Math.cos(angle) * speed,
                driftY: Math.sin(angle) * speed
            };
        });
    }

    function drawMiniStar(x, y, r) {
        const inner = r * 0.28;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? r : inner;
            const angle = (i * Math.PI) / 4;
            const px = x + Math.cos(angle) * rad;
            const py = y + Math.sin(angle) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }

    function render(tick) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < specks.length; i++) {
            const s = specks[i];
            if (!prefersReducedMotion) {
                s.x += s.driftX;
                s.y += s.driftY;
                if (s.y < -6) s.y = h + 6;
                if (s.y > h + 6) s.y = -6;
                if (s.x < -6) s.x = w + 6;
                if (s.x > w + 6) s.x = -6;
            }

            const twinkle = prefersReducedMotion
                ? 0.75
                : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tick * s.twinkleSpeed + s.phase));

            ctx.save();
            ctx.globalAlpha = s.baseAlpha * twinkle;
            ctx.fillStyle = s.color;
            ctx.shadowColor = s.color;
            ctx.shadowBlur = 6;
            drawMiniStar(s.x, s.y, s.size);
            ctx.restore();
        }
    }

    function resize() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createSpecks(w, h);
        render(0);
    }

    resize();
    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
        let tick = 0;
        function loop() {
            tick += 1;
            render(tick);
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }
})();

// 9. MINI CASCADA DE BRILLANTINA DESDE LA FRASE DEL HERO
(() => {
    const canvas = document.querySelector(".desc-cascade-canvas");
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    const cascadeColors = ["#b178d2", "#ffaee1", "#a6f3fe", "#FFF0A6"];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let drops = [];

    function makeDrop(randomY = false) {
        const isStar = Math.random() < 0.35;
        return {
            x: 12 + Math.random() * Math.max(10, w - 24),
            y: randomY ? Math.random() * h : Math.random() * 10,
            size: isStar ? 2.0 + Math.random() * 2.0 : 0.8 + Math.random() * 1.2,
            isStar,
            color: cascadeColors[Math.floor(Math.random() * cascadeColors.length)],
            vy: 0.28 + Math.random() * 0.42,
            swayAmp: 0.12 + Math.random() * 0.22,
            swaySpeed: 0.02 + Math.random() * 0.03,
            twinkleSpeed: 0.04 + Math.random() * 0.05,
            phase: Math.random() * Math.PI * 2,
            baseAlpha: 0.45 + Math.random() * 0.45
        };
    }

    function initDrops() {
        const count = Math.min(46, Math.max(24, Math.floor(w / 10)));
        drops = Array.from({ length: count }, () => makeDrop(true));
    }

    function drawStar(x, y, r) {
        const inner = r * 0.28;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? r : inner;
            const a = (i * Math.PI) / 4;
            const px = x + Math.cos(a) * rad;
            const py = y + Math.sin(a) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }

    function render(tick) {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < drops.length; i++) {
            const d = drops[i];
            if (!prefersReducedMotion) {
                d.y += d.vy;
                d.x += Math.sin(tick * d.swaySpeed + d.phase) * d.swayAmp;
                if (d.y > h) {
                    drops[i] = makeDrop(false);
                    continue;
                }
            }

            const progress = Math.min(1, Math.max(0, d.y / (h || 1)));
            // Aparece suave arriba y se desvanece al caer
            const verticalFade = progress < 0.12 ? progress / 0.12 : Math.pow(1 - progress, 1.35);
            const twinkle = prefersReducedMotion
                ? 0.8
                : 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(tick * d.twinkleSpeed + d.phase));
            const alpha = d.baseAlpha * verticalFade * twinkle;
            if (alpha <= 0.015) continue;

            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = d.color;
            ctx.shadowColor = d.color;
            ctx.shadowBlur = d.isStar ? 7 : 4;

            if (d.isStar) {
                drawStar(d.x, d.y, d.size);
            } else {
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        w = rect.width;
        h = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        initDrops();
        render(0);
    }

    resize();
    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
        let tick = 0;
        function loop() {
            tick += 1;
            render(tick);
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }
})();

// 10. BRILLANTINA SUTIL EN EL HEADER (MISMO ESTILO QUE EL FONDO)
(() => {
    const canvas = document.querySelector(".header-glitter-canvas");
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = canvas.getContext("2d");
    const albumColors = ["#b178d2", "#ffaee1", "#a6f3fe", "#FFF0A6"];
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let specks = [];

    function createSpecks() {
        const count = Math.min(14, Math.max(7, Math.floor((w * h) / 7000)));
        specks = Array.from({ length: count }, () => {
            const angle = Math.random() * Math.PI * 2;
            const speed = 0.05 + Math.random() * 0.09;
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                size: 2.4 + Math.random() * 1.8,
                color: albumColors[Math.floor(Math.random() * albumColors.length)],
                baseAlpha: 0.2 + Math.random() * 0.35,
                twinkleSpeed: 0.008 + Math.random() * 0.018,
                phase: Math.random() * Math.PI * 2,
                driftX: Math.cos(angle) * speed,
                driftY: Math.sin(angle) * speed
            };
        });
    }

    function drawMiniStar(x, y, r) {
        const inner = r * 0.28;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const rad = i % 2 === 0 ? r : inner;
            const angle = (i * Math.PI) / 4;
            const px = x + Math.cos(angle) * rad;
            const py = y + Math.sin(angle) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }

    function render(tick) {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < specks.length; i++) {
            const s = specks[i];
            if (!prefersReducedMotion) {
                s.x += s.driftX;
                s.y += s.driftY;
                if (s.y < -4) s.y = h + 4;
                if (s.y > h + 4) s.y = -4;
                if (s.x < -4) s.x = w + 4;
                if (s.x > w + 4) s.x = -4;
            }

            const twinkle = prefersReducedMotion
                ? 0.75
                : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(tick * s.twinkleSpeed + s.phase));

            ctx.save();
            ctx.globalAlpha = s.baseAlpha * twinkle;
            ctx.fillStyle = s.color;
            ctx.shadowColor = s.color;
            ctx.shadowBlur = 6;
            drawMiniStar(s.x, s.y, s.size);
            ctx.restore();
        }
    }

    function resize() {
        const rect = canvas.getBoundingClientRect();
        w = rect.width;
        h = rect.height;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        createSpecks();
        render(0);
    }

    resize();
    window.addEventListener("resize", resize);

    if (!prefersReducedMotion) {
        let tick = 0;
        function loop() {
            tick += 1;
            render(tick);
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }
})();

// 11. MINI AVATAR INTERACTIVO (4 PEINADOS + BOCAS + BURBUJA DE DIÁLOGO CADA 2 CLICS)
(() => {
    const avatarEl = document.getElementById("mini-avatar");
    const baseImg = document.getElementById("avatar-base");
    const mouthImg = document.getElementById("avatar-mouth");
    const bubbleEl = document.getElementById("avatar-bubble");
    if (!avatarEl || !baseImg || !mouthImg) return;

    const hairs = [
        "image/avatar/1.webp",
        "image/avatar/2.webp",
        "image/avatar/3.webp",
        "image/avatar/4.webp"
    ];
    // null = boca original del dibujo; boca1 y boca2 = bocas superpuestas
    const mouths = [
        null,
        "image/avatar/boca1.webp",
        "image/avatar/boca2.webp"
    ];

    const bubbleColors = ["#b178d2", "#ffaee1", "#a6f3fe"];
    const phrases = [
        {
            es: "¿A qué suena el silencio?",
            en: "What does silence sound like?"
        },
        {
            es: "Estoy afinando una melodía nueva",
            en: "I'm tuning a new melody"
        },
        {
            es: "Entre luces y sombras, mi voz te encontrará.",
            en: "Through light and shadows, my voice will find you"
        },
        {
            es: "¿Ya escuchaste Hush?",
            en: "Have you listened to Hush yet?"
        },
        {
            es: "En Astera las estrellas nunca duermen",
            en: "In Astera, the stars never sleep"
        },
        {
            es: "Guardo mis mejores secretos dentro de Hush",
            en: "I keep my best secrets hidden inside Hush"
        },
        {
            es: "A veces siento que algo me atrae hacia tu mundo",
            en: "Sometimes I feel something pulling me toward your world"
        },
        {
            es: "¿Me escuchas bien desde el otro lado de la pantalla?",
            en: "Can you hear me clearly from the other side of the screen?"
        },
        {
            es: "The world doesn't look like a fairytale... ♪",
            en: "The world doesn't look like a fairytale... ♪"
        },
        {
            es: "I don't know why we never tried... ♪",
            en: "I don't know why we never tried... ♪"
        },
        {
            es: "Come inside, the door is open... ♪",
            en: "Come inside, the door is open... ♪"
        },
        {
            es: "Every picture tells a story... ♪",
            en: "Every picture tells a story... ♪"
        },
        {
            es: "La\u2011la\u2011lie... ♪",
            en: "La\u2011la\u2011lie... ♪"
        },
        {
            es: "Shhh...",
            en: "Shhh..."
        }
    ];

    // Precargar y decodificar imágenes para cambios instantáneos y sincronizados
    const preloadMap = new Map();
    [...hairs, ...mouths.filter(Boolean)].forEach((src) => {
        const img = new Image();
        img.src = src;
        preloadMap.set(src, img);
    });

    let currentHair = 0;
    let currentMouth = 0;
    let clickCount = 0;
    let lastPhraseIdx = -1;
    let colorIdx = 0;
    let hideTimer = null;
    let autoTimer = null;

    function resetAutoBubbleTimer() {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = setInterval(() => {
            if (!document.hidden) {
                showRandomBubble();
            }
        }, 10000);
    }

    function getActiveLang() {
        return btnEn && btnEn.classList.contains("active") ? "en" : "es";
    }

    function showRandomBubble() {
        if (!bubbleEl) return;

        let nextPhraseIdx = lastPhraseIdx;
        while (nextPhraseIdx === lastPhraseIdx) {
            nextPhraseIdx = Math.floor(Math.random() * phrases.length);
        }
        lastPhraseIdx = nextPhraseIdx;

        const lang = getActiveLang();
        const color = bubbleColors[colorIdx % bubbleColors.length];
        colorIdx += 1;

        bubbleEl.style.setProperty("--bubble-color", color);
        bubbleEl.textContent = phrases[lastPhraseIdx][lang];
        bubbleEl.classList.add("is-visible");
        bubbleEl.setAttribute("aria-hidden", "false");

        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            bubbleEl.classList.remove("is-visible");
            bubbleEl.setAttribute("aria-hidden", "true");
        }, 4500);

        resetAutoBubbleTimer();
    }

    function refreshBubbleLang() {
        if (bubbleEl && bubbleEl.classList.contains("is-visible") && lastPhraseIdx >= 0) {
            bubbleEl.textContent = phrases[lastPhraseIdx][getActiveLang()];
        }
    }

    if (langSwitch) langSwitch.addEventListener("click", refreshBubbleLang);

    function applyAvatar(hairIdx, mouthIdx) {
        baseImg.src = hairs[hairIdx];
        if (mouths[mouthIdx]) {
            mouthImg.src = mouths[mouthIdx];
            mouthImg.hidden = false;
        } else {
            mouthImg.hidden = true;
        }

        avatarEl.classList.remove("is-popping");
        void avatarEl.offsetWidth;
        avatarEl.classList.add("is-popping");
    }

    function randomizeAvatar() {
        clickCount += 1;

        let nextHair = currentHair;
        let nextMouth = currentMouth;

        // Asegura que siempre cambie al menos peinado o boca
        while (nextHair === currentHair && nextMouth === currentMouth) {
            nextHair = Math.floor(Math.random() * hairs.length);
            nextMouth = Math.floor(Math.random() * mouths.length);
        }

        currentHair = nextHair;
        currentMouth = nextMouth;

        const targetHairSrc = hairs[currentHair];
        const preloadedHair = preloadMap.get(targetHairSrc);

        // Si el peinado ya está listo en memoria, cambia ambos al mismo tiempo; si no, espera a que cargue
        if (preloadedHair && preloadedHair.complete && preloadedHair.naturalWidth > 0) {
            applyAvatar(currentHair, currentMouth);
        } else if (preloadedHair) {
            preloadedHair.addEventListener("load", () => applyAvatar(currentHair, currentMouth), { once: true });
        } else {
            applyAvatar(currentHair, currentMouth);
        }

        if (clickCount % 2 === 0) {
            showRandomBubble();
        }
    }

    document.addEventListener("click", randomizeAvatar);
    resetAutoBubbleTimer();
})();

// 12. BARRA DE PROGRESO DE SCROLL LUMINOSA CON ESTRELLITA + HEADER TRANSLÚCIDO + BURBUJA DESLIZANTE (SCROLLSPY)
(() => {
    const progressWrap = document.getElementById("scroll-progress");
    const headerEl = document.querySelector("header");
    const mainNav = document.querySelector(".main-nav");
    const navPill = document.getElementById("nav-pill");
    const navLinks = Array.from(document.querySelectorAll(".menu a[href^='#']"));
    const trackedSections = navLinks
        .map((link) => ({
            link,
            section: document.querySelector(link.getAttribute("href"))
        }))
        .filter((item) => item.section);

    let activeLink = null;
    let clickLockTimer = null;
    let isClickLocked = false;
    let ticking = false;

    function movePillTo(link) {
        activeLink = link;
        navLinks.forEach((a) => a.classList.toggle("is-active", a === link));

        if (!navPill || !mainNav) return;
        if (!link) {
            navPill.classList.remove("is-visible");
            return;
        }

        const navRect = mainNav.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        const offsetX = linkRect.left - navRect.left;
        const offsetY = linkRect.top - navRect.top;

        navPill.style.width = `${linkRect.width.toFixed(1)}px`;
        navPill.style.height = `${linkRect.height.toFixed(1)}px`;
        navPill.style.transform = `translate3d(${offsetX.toFixed(1)}px, ${offsetY.toFixed(1)}px, 0)`;
        navPill.classList.add("is-visible");
    }

    function detectActiveSection() {
        if (trackedSections.length === 0) return null;

        const scrollTop = window.scrollY;
        const focalY = scrollTop + window.innerHeight * 0.35;
        const firstTop = trackedSections[0].section.offsetTop;

        // En la portada (Hero), antes de llegar a la primera sección, ocultar la burbuja
        if (focalY < firstTop) {
            return null;
        }

        // Si el usuario llegó al final de la página, resaltar la última sección
        if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 24) {
            return trackedSections[trackedSections.length - 1].link;
        }

        let current = trackedSections[0].link;
        for (let i = 0; i < trackedSections.length; i++) {
            if (trackedSections[i].section.offsetTop <= focalY) {
                current = trackedSections[i].link;
            }
        }
        return current;
    }

    function updateOnScroll() {
        const scrollTop = window.scrollY;
        if (progressWrap) {
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
            progressWrap.style.setProperty("--scroll-progress", progress.toFixed(4));
            progressWrap.classList.toggle("is-active", scrollTop > 0);
        }

        if (headerEl) {
            headerEl.classList.toggle("is-scrolled", scrollTop > 12);
        }

        if (!isClickLocked) {
            const detected = detectActiveSection();
            if (detected !== activeLink) {
                movePillTo(detected);
            }
        }

        ticking = false;
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(updateOnScroll);
        }
    }

    // Al hacer clic en un enlace del menú, deslizar la burbuja de inmediato
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            isClickLocked = true;
            movePillTo(link);
            clearTimeout(clickLockTimer);
            clickLockTimer = setTimeout(() => {
                isClickLocked = false;
                requestUpdate();
            }, 700);
        });
    });

    // Al hacer clic en el logo (ir al Hero), ocultar la burbuja
    const logoLinks = document.querySelectorAll(".logo, .footer-logo");
    logoLinks.forEach((logo) => {
        logo.addEventListener("click", () => {
            isClickLocked = true;
            movePillTo(null);
            clearTimeout(clickLockTimer);
            clickLockTimer = setTimeout(() => {
                isClickLocked = false;
                requestUpdate();
            }, 700);
        });
    });

    // Recalcular posición y ancho al redimensionar o cambiar de idioma (ES / EN)
    function recalcPill() {
        if (activeLink) {
            movePillTo(activeLink);
        }
    }

    if (langSwitch) {
        langSwitch.addEventListener("click", () => {
            requestAnimationFrame(recalcPill);
        });
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(recalcPill);
    }

    updateOnScroll();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", () => {
        requestUpdate();
        recalcPill();
    }, { passive: true });
})();