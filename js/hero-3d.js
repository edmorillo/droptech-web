(function () {
    const TOTAL_FRAMES = 80;
    const PEAK_FRAME = 39; // Fotograma central donde la PC está totalmente abierta (índice 0 a 79)
    const FRAMES_PATH = 'assets/img/pc-frames/frame_'; // frame_001.webp ... frame_080.webp

    // Info de los 5 componentes interactivos
    const COMPONENTES = {
        gpu: {
            titulo: "Placa de Video (GPU)",
            desc: "Instalación, mantenimiento de thermal pads, pasta térmica de alta conductividad y asesoramiento para upgrades gamer.",
            btnTexto: "Consultar por WhatsApp",
            btnLink: "https://wa.me/5491140822356?text=Hola%20Lei,%20quiero%20consultar%20por%20mantenimiento%20o%20upgrade%20de%20Placa%20de%20Video."
        },
        cpu: {
            titulo: "Procesador & Refrigeración",
            desc: "Cambio de pasta térmica premium, instalación de coolers torre o watercooling y control de temperaturas bajo carga.",
            btnTexto: "Ver Precios de Taller",
            btnLink: "#precios"
        },
        ram: {
            titulo: "Memorias RAM RGB",
            desc: "Upgrades de 8GB, 16GB y 32GB en Dual Channel (DDR4 / DDR5) con configuración de perfiles XMP / EXPO.",
            btnTexto: "Ver Memorias en Stock",
            btnLink: "memorias.html"
        },
        ssd: {
            titulo: "Discos SSD NVMe M.2",
            desc: "Multiplicá la velocidad de arranque y carga de juegos. Incluye clonación de sistema o instalación limpia de Windows.",
            btnTexto: "Ver SSDs en Stock",
            btnLink: "memorias.html"
        },
        fuente: {
            titulo: "Fuente & Cable Management",
            desc: "Armado completo desde cero, fuentes certificadas 80 Plus y orden prolijo de cables para maximizar el flujo de aire.",
            btnTexto: "Pedir Armado a Medida",
            btnLink: "https://wa.me/5491140822356?text=Hola%20Lei,%20quiero%20cotizar%20el%20armado%20de%20una%20PC%20Gamer."
        }
    };

    document.addEventListener('DOMContentLoaded', () => {
        const track = document.getElementById('inicio');
        const sticky = document.getElementById('h3d-sticky');
        const canvas = document.getElementById('h3d-canvas');
        const intro = document.getElementById('h3d-intro');
        const scrollCue = document.getElementById('h3d-scroll-cue');
        const hotspots = document.getElementById('h3d-hotspots');
        const hudBottom = document.getElementById('h3d-hud-bottom');
        const infoCard = document.getElementById('h3d-info-card');
        const infoTitle = document.getElementById('h3d-info-title');
        const infoDesc = document.getElementById('h3d-info-desc');
        const infoCta = document.getElementById('h3d-info-cta');
        const btnCloseCard = document.getElementById('h3d-close-card');

        if (!track || !sticky || !canvas) return;
        const ctx = canvas.getContext('2d');

        // 1. Precarga de los 80 fotogramas WebP
        const frames = new Array(TOTAL_FRAMES);
        let firstReady = false;

        for (let i = 0; i < TOTAL_FRAMES; i++) {
            const img = new Image();
            const num = String(i + 1).padStart(3, '0');
            img.src = `${FRAMES_PATH}${num}.webp`;
            img.onload = () => {
                if (!firstReady && i === 0) {
                    firstReady = true;
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                    dibujarFrame(0);
                }
            };
            frames[i] = img;
        }

        let targetFrame = 0;
        let currentFrame = 0;
        let ultimoDibujado = -1;
        let activePart = null;

        function dibujarFrame(index) {
            const idx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
            if (idx === ultimoDibujado) return;
            const img = frames[idx];
            if (img && img.complete && img.naturalWidth > 0) {
                if (canvas.width !== img.naturalWidth) {
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                }
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                ultimoDibujado = idx;
            }
        }

        // 2. Selección interactiva de componentes
        function limpiarSeleccion() {
            activePart = null;
            hotspots.classList.remove('has-focus');
            document.querySelectorAll('.h3d-dot, .h3d-pill').forEach(el => el.classList.remove('is-active'));
            infoCard.classList.remove('is-open');
        }

        function seleccionarComponente(key) {
            if (activePart === key) {
                limpiarSeleccion();
                return;
            }
            activePart = key;
            hotspots.classList.add('has-focus');

            document.querySelectorAll('.h3d-dot, .h3d-pill').forEach(el => {
                el.classList.toggle('is-active', el.dataset.part === key);
            });

            const data = COMPONENTES[key];
            if (data) {
                infoTitle.textContent = data.titulo;
                infoDesc.textContent = data.desc;
                infoCta.textContent = data.btnTexto;
                infoCta.href = data.btnLink;
                if (data.btnLink.startsWith('http')) {
                    infoCta.setAttribute('target', '_blank');
                    infoCta.setAttribute('rel', 'noopener noreferrer');
                } else {
                    infoCta.removeAttribute('target');
                }
                infoCard.classList.add('is-open');
            }
        }

        document.querySelectorAll('.h3d-dot, .h3d-pill').forEach(el => {
            el.addEventListener('click', (e) => {
                e.stopPropagation();
                seleccionarComponente(el.dataset.part);
            });
        });

        if (btnCloseCard) {
            btnCloseCard.addEventListener('click', limpiarSeleccion);
        }

        // 3. Sincronización con el scroll (Ida -> Pausa interactiva -> Vuelta)
        function actualizarPorScroll() {
            const rect = track.getBoundingClientRect();
            const scrollable = track.offsetHeight - sticky.offsetHeight;
            if (scrollable <= 0) return;

            const p = Math.max(0, Math.min(1, -rect.top / scrollable));

            // Fase A: Intro visible al principio y se desvanece al bajar (0% -> 16%)
            const introOpacity = Math.max(0, 1 - (p / 0.16));
            intro.style.opacity = introOpacity;
            intro.style.transform = `translateY(${-p * 140}px)`;
            intro.classList.toggle('is-hidden', introOpacity < 0.08);
            scrollCue.style.opacity = Math.max(0, 1 - (p / 0.12));

            // Fase B: Línea de tiempo de los 80 frames
            // 0.00 - 0.38: Desarma (0 -> PEAK_FRAME)
            // 0.38 - 0.66: Pausa abierta con puntos interactivos
            // 0.66 - 1.00: Vuelve a armar (PEAK_FRAME -> 79)
            if (p <= 0.38) {
                targetFrame = (p / 0.38) * PEAK_FRAME;
            } else if (p <= 0.66) {
                targetFrame = PEAK_FRAME;
            } else {
                const subP = (p - 0.66) / 0.34;
                targetFrame = PEAK_FRAME + subP * ((TOTAL_FRAMES - 1) - PEAK_FRAME);
            }

            // Mostrar HUD interactivo solo cuando la PC está abierta
            const enZonaAbierta = (p >= 0.34 && p <= 0.68);
            hotspots.classList.toggle('is-visible', enZonaAbierta);
            hudBottom.classList.toggle('is-visible', enZonaAbierta);
            if (!enZonaAbierta && activePart !== null) {
                limpiarSeleccion();
            }
        }

        // Loop suave estilo Apple (interpolación)
        function animar() {
            currentFrame += (targetFrame - currentFrame) * 0.18;
            dibujarFrame(currentFrame);
            requestAnimationFrame(animar);
        }

        window.addEventListener('scroll', actualizarPorScroll, { passive: true });
        window.addEventListener('resize', actualizarPorScroll);
        actualizarPorScroll();
        animar();
    });
})();