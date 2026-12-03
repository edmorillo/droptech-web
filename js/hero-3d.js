(function () {
    const TOTAL_FRAMES = 150;
    const PEAK_FRAME = 74; // Punto medio donde la PC queda abierta del todo
    const FRAMES_PATH = 'assets/img/pc-frames/frame_';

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
        const stage = document.getElementById('h3d-stage');
        const canvas = document.getElementById('h3d-canvas');
        const headerTop = document.getElementById('h3d-header-top');
        const footerIntro = document.getElementById('h3d-footer-intro');
        const hotspots = document.getElementById('h3d-hotspots');
        const hudBottom = document.getElementById('h3d-hud-bottom');
        const infoCard = document.getElementById('h3d-info-card');
        const infoTitle = document.getElementById('h3d-info-title');
        const infoDesc = document.getElementById('h3d-info-desc');
        const infoCta = document.getElementById('h3d-info-cta');
        const btnCloseCard = document.getElementById('h3d-close-card');

        if (!track || !sticky || !canvas) return;
        const ctx = canvas.getContext('2d', { alpha: false });

        const frames = new Array(TOTAL_FRAMES);
        const ready = new Array(TOTAL_FRAMES).fill(false);
        let canvasSized = false;

        function cargarFrame(i) {
            const img = new Image();
            const num = String(i + 1).padStart(3, '0');
            img.decoding = 'async';
            img.src = `${FRAMES_PATH}${num}.webp`;
            img.onload = () => {
                const marcarListo = () => {
                    ready[i] = true;
                    if (!canvasSized && img.naturalWidth > 0) {
                        canvas.width = img.naturalWidth;
                        canvas.height = img.naturalHeight;
                        canvasSized = true;
                    }
                    if (i === 0 && ultimoDibujado === -1) {
                        dibujarFrame(0);
                    }
                };
                if (img.decode) {
                    img.decode().then(marcarListo).catch(marcarListo);
                } else {
                    marcarListo();
                }
            };
            frames[i] = img;
        }

        // Prioridad: primero el cuadro 0 (portada) y el cuadro abierto, luego el resto
        cargarFrame(0);
        cargarFrame(PEAK_FRAME);
        for (let i = 1; i < TOTAL_FRAMES; i++) {
            if (i !== PEAK_FRAME) cargarFrame(i);
        }

        let targetFrame = 0;
        let currentFrame = 0;
        let ultimoDibujado = -1;
        let activePart = null;

        function buscarMasCercanoListo(idx) {
            if (ready[idx]) return idx;
            for (let offset = 1; offset < 15; offset++) {
                if (idx - offset >= 0 && ready[idx - offset]) return idx - offset;
                if (idx + offset < TOTAL_FRAMES && ready[idx + offset]) return idx + offset;
            }
            return -1;
        }

        function obtenerFondoPagina() {
            const bg = getComputedStyle(document.body).backgroundColor;
            if (!bg || bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') return '#070A0F';
            return bg;
        }
        const colorFondoWeb = obtenerFondoPagina();

        function dibujarFrame(index) {
            const deseado = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(index)));
            const idx = buscarMasCercanoListo(deseado);
            if (idx === -1 || idx === ultimoDibujado) return;
            const img = frames[idx];
            if (img && img.naturalWidth > 0) {
                if (!canvasSized) {
                    canvas.width = img.naturalWidth;
                    canvas.height = img.naturalHeight;
                    canvasSized = true;
                }
                // 1. Dibuja el fotograma al 100% de su brillo real (sin oscurecer piezas)
                ctx.globalCompositeOperation = 'source-over';
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                // 2. Pinta los negros del fondo con el color exacto de tu página
                ctx.globalCompositeOperation = 'lighten';
                ctx.fillStyle = colorFondoWeb;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                ctx.globalCompositeOperation = 'source-over';

                ultimoDibujado = idx;
            }
        }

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

        function actualizarPorScroll() {
            const rect = track.getBoundingClientRect();
            const scrollable = track.offsetHeight - sticky.offsetHeight;
            if (scrollable <= 0) return;

            const p = Math.max(0, Math.min(1, -rect.top / scrollable));

            // 1. Título arriba y Botones abajo se desvanecen rápido (0% -> 14%)
            const introOpacity = Math.max(0, 1 - (p / 0.14));
            const oculto = introOpacity < 0.06;

            if (headerTop) {
                headerTop.style.opacity = introOpacity;
                headerTop.style.transform = `translateY(${-p * 180}px)`;
                headerTop.classList.toggle('is-hidden', oculto);
            }

            if (footerIntro) {
                footerIntro.style.opacity = introOpacity;
                footerIntro.style.transform = `translateY(${p * 180}px)`;
                footerIntro.classList.toggle('is-hidden', oculto);
            }

            if (stage) {
                stage.classList.toggle('is-expanded', p > 0.12 && p < 0.9);
            }

            // 2. Línea de tiempo de los 150 frames: Desarma -> Pausa abierta -> Rearma
            if (p <= 0.36) {
                targetFrame = (p / 0.36) * PEAK_FRAME;
            } else if (p <= 0.66) {
                targetFrame = PEAK_FRAME;
            } else {
                const subP = (p - 0.66) / 0.34;
                targetFrame = PEAK_FRAME + subP * ((TOTAL_FRAMES - 1) - PEAK_FRAME);
            }

            // 3. Puntos y píldoras visibles mientras la PC está abierta
            const enZonaAbierta = (p >= 0.33 && p <= 0.68);
            hotspots.classList.toggle('is-visible', enZonaAbierta);
            hudBottom.classList.toggle('is-visible', enZonaAbierta);
            if (!enZonaAbierta && activePart !== null) {
                limpiarSeleccion();
            }
        }

        function animar() {
            const diff = targetFrame - currentFrame;
            if (Math.abs(diff) > 0.04) {
                currentFrame += diff * 0.16;
                dibujarFrame(currentFrame);
            } else if (ultimoDibujado !== Math.round(targetFrame)) {
                currentFrame = targetFrame;
                dibujarFrame(currentFrame);
            }
            requestAnimationFrame(animar);
        }

        window.addEventListener('scroll', actualizarPorScroll, { passive: true });
        window.addEventListener('resize', actualizarPorScroll);
        actualizarPorScroll();
        animar();
    });
})();