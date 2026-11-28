(function () {
    const componentes = {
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

    document.addEventListener("DOMContentLoaded", () => {
        const wrapper = document.getElementById("pcx-wrapper");
        const stage = document.getElementById("pcx-stage");
        const core = document.getElementById("pcx-core");
        const btnToggle = document.getElementById("pcx-btn-toggle");
        const infoBox = document.getElementById("pcx-info-box");
        const infoTitle = document.getElementById("pcx-info-title");
        const infoDesc = document.getElementById("pcx-info-desc");
        const infoCta = document.getElementById("pcx-info-cta");

        if (!wrapper || !stage) return;

        let isOpen = false;
        let activePart = null;

        function actualizarEstado() {
            wrapper.classList.toggle("is-open", isOpen);
            stage.classList.toggle("is-open", isOpen);

            if (isOpen) {
                btnToggle.innerHTML = '<i class="fa-solid fa-compress"></i> Volver a armar PC';
            } else {
                btnToggle.innerHTML = '<i class="fa-solid fa-expand"></i> Explorar componentes';
                limpiarFoco();
            }
        }

        function limpiarFoco() {
            activePart = null;
            stage.classList.remove("has-focus");
            document.querySelectorAll(".pcx-part").forEach(p => p.classList.remove("is-focused"));
            document.querySelectorAll(".pcx-pill").forEach(p => p.classList.remove("active"));
            infoBox.classList.remove("visible");
        }

        function seleccionarPieza(key) {
            if (!isOpen) {
                isOpen = true;
                actualizarEstado();
            }

            if (activePart === key) {
                limpiarFoco();
                return;
            }

            activePart = key;
            stage.classList.add("has-focus");

            document.querySelectorAll(".pcx-part").forEach(p => {
                p.classList.toggle("is-focused", p.dataset.part === key);
            });
            document.querySelectorAll(".pcx-pill").forEach(p => {
                p.classList.toggle("active", p.dataset.part === key);
            });

            const data = componentes[key];
            if (data) {
                infoTitle.textContent = data.titulo;
                infoDesc.textContent = data.desc;
                infoCta.textContent = data.btnTexto;
                infoCta.href = data.btnLink;
                if (data.btnLink.startsWith("http")) {
                    infoCta.setAttribute("target", "_blank");
                    infoCta.setAttribute("rel", "noopener noreferrer");
                } else {
                    infoCta.removeAttribute("target");
                }
                infoBox.classList.add("visible");
            }
        }

        core.addEventListener("click", () => {
            isOpen = !isOpen;
            actualizarEstado();
        });

        btnToggle.addEventListener("click", () => {
            isOpen = !isOpen;
            actualizarEstado();
        });

        document.querySelectorAll(".pcx-part, .pcx-pill").forEach(el => {
            el.addEventListener("click", (e) => {
                e.stopPropagation();
                seleccionarPieza(el.dataset.part);
            });
        });
    });
})();