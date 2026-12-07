/**
 * ========================================
 * Mercado Central - Landing Page
 * Funcionalidades JavaScript
 * ========================================
 * 
 * 4.1 Función del botón de WhatsApp
 * 4.2 Función de mensajes automáticos
 * 4.3 Botón "Volver a arriba"
 * 4.4 Carrusel de imágenes
 * + Sección de Comercios (conectada a comercios.js)
 */

// ========================================
// Configuración general
// ========================================
const CONFIG = {
    // Número de WhatsApp (formato internacional sin + ni espacios)
    whatsappNumber: "525512345678",
    
    // Mensaje predeterminado al abrir WhatsApp
    whatsappMessage: "¡Hola! Me gustaría obtener más información sobre el Mercado Central.",
    
    // Intervalo entre mensajes automáticos (en milisegundos)
    intervaloMensajes: 8000,
    
    // Tiempo que permanece visible un mensaje (ms)
    duracionMensaje: 6000
};

// ========================================
// 4.1 Función para el botón de WhatsApp
// ========================================
function abrirWhatsApp(mensajePersonalizado = null) {
    const numero = CONFIG.whatsappNumber;
    const mensaje = encodeURIComponent(mensajePersonalizado || CONFIG.whatsappMessage);
    
    const esMovil = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    let url;
    if (esMovil) {
        url = `https://wa.me/${numero}?text=${mensaje}`;
    } else {
        url = `https://web.whatsapp.com/send?phone=${numero}&text=${mensaje}`;
    }
    
    window.open(url, "_blank");
}

document.addEventListener("DOMContentLoaded", () => {
    const btnWhatsApp = document.getElementById("btnWhatsApp");
    if (btnWhatsApp) {
        btnWhatsApp.addEventListener("click", () => {
            abrirWhatsApp();
        });
    }
});

// ========================================
// 4.2 Función para mensajes automáticos
// ========================================
const mensajesDisponibles = [
    {
        icono: "fas fa-info-circle",
        titulo: "¡Bienvenido!",
        texto: "Explora nuestras instalaciones y descubre todos los comercios del mercado.",
        tipo: "info"
    },
    {
        icono: "fab fa-whatsapp",
        titulo: "¿Necesitas ayuda?",
        texto: "Escríbenos por WhatsApp y te respondemos de inmediato.",
        tipo: "whatsapp",
        accion: true
    },
    {
        icono: "fas fa-clock",
        titulo: "Horario de hoy",
        texto: "Abrimos de 7:00 a 19:00. ¡Te esperamos!",
        tipo: "info"
    },
    {
        icono: "fas fa-map-marker-alt",
        titulo: "Fácil de llegar",
        texto: "Consulta el mapa interactivo para encontrar la mejor ruta.",
        tipo: "info"
    },
    {
        icono: "fas fa-store",
        titulo: "Más de 40 locales",
        texto: "Frutas, verduras, carnes, ropa, comida y mucho más.",
        tipo: "info"
    }
];

let indiceMensaje = 0;
let intervaloMensajesId = null;

function mostrarMensajeAutomatico(mensaje) {
    const contenedor = document.getElementById("mensajesAutomaticos");
    if (!contenedor) return;

    const div = document.createElement("div");
    div.className = `mensaje-auto ${mensaje.tipo === "whatsapp" ? "whatsapp-style" : ""}`;
    
    div.innerHTML = `
        <i class="${mensaje.icono}"></i>
        <div class="contenido">
            <strong>${mensaje.titulo}</strong>
            <p>${mensaje.texto}</p>
        </div>
        <button class="cerrar" aria-label="Cerrar">&times;</button>
    `;

    div.querySelector(".cerrar").addEventListener("click", () => {
        cerrarMensaje(div);
    });

    if (mensaje.accion) {
        div.style.cursor = "pointer";
        div.addEventListener("click", (e) => {
            if (e.target.classList.contains("cerrar")) return;
            abrirWhatsApp("¡Hola! Vi el mensaje en la página y quiero más información.");
        });
    }

    contenedor.appendChild(div);

    setTimeout(() => {
        if (div.parentElement) {
            cerrarMensaje(div);
        }
    }, CONFIG.duracionMensaje);
}

function cerrarMensaje(elemento) {
    elemento.style.animation = "slideOut 0.3s ease forwards";
    setTimeout(() => {
        elemento.remove();
    }, 300);
}

function iniciarMensajesAutomaticos() {
    setTimeout(() => {
        mostrarMensajeAutomatico(mensajesDisponibles[0]);
        indiceMensaje = 1;

        intervaloMensajesId = setInterval(() => {
            if (indiceMensaje >= mensajesDisponibles.length) {
                indiceMensaje = 0;
            }
            mostrarMensajeAutomatico(mensajesDisponibles[indiceMensaje]);
            indiceMensaje++;
        }, CONFIG.intervaloMensajes);
    }, 3000);
}

function detenerMensajesAutomaticos() {
    if (intervaloMensajesId) {
        clearInterval(intervaloMensajesId);
        intervaloMensajesId = null;
    }
}

// ========================================
// 4.3 Botón "Volver a arriba"
// ========================================
function inicializarBotonVolverArriba() {
    const btn = document.getElementById("btnVolverArriba");
    if (!btn) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            btn.classList.add("visible");
        } else {
            btn.classList.remove("visible");
        }
    });

    btn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

// ========================================
// 4.4 Carrusel de imágenes
// ========================================
function inicializarCarrusel() {
    const track = document.getElementById("carouselTrack");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const indicatorsContainer = document.getElementById("carouselIndicators");

    if (!track || !prevBtn || !nextBtn) return;

    const slides = track.querySelectorAll(".carousel-slide");
    const totalSlides = slides.length;
    let currentIndex = 0;
    let autoplayId = null;

    slides.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.className = "indicator" + (i === 0 ? " active" : "");
        dot.setAttribute("aria-label", `Ir a imagen ${i + 1}`);
        dot.addEventListener("click", () => irASlide(i));
        indicatorsContainer.appendChild(dot);
    });

    const indicators = indicatorsContainer.querySelectorAll(".indicator");

    function actualizarCarrusel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        indicators.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function irASlide(index) {
        currentIndex = index;
        actualizarCarrusel();
        reiniciarAutoplay();
    }

    function siguiente() {
        currentIndex = (currentIndex + 1) % totalSlides;
        actualizarCarrusel();
    }

    function anterior() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        actualizarCarrusel();
    }

    function iniciarAutoplay() {
        autoplayId = setInterval(siguiente, 5000);
    }

    function reiniciarAutoplay() {
        clearInterval(autoplayId);
        iniciarAutoplay();
    }

    nextBtn.addEventListener("click", () => {
        siguiente();
        reiniciarAutoplay();
    });

    prevBtn.addEventListener("click", () => {
        anterior();
        reiniciarAutoplay();
    });

    // Soporte táctil
    let startX = 0;
    let isDragging = false;

    track.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
        isDragging = true;
        clearInterval(autoplayId);
    }, { passive: true });

    track.addEventListener("touchend", (e) => {
        if (!isDragging) return;
        const endX = e.changedTouches[0].clientX;
        const diff = startX - endX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                siguiente();
            } else {
                anterior();
            }
        }
        isDragging = false;
        iniciarAutoplay();
    }, { passive: true });

    actualizarCarrusel();
    iniciarAutoplay();
}

// ========================================
// Funciones auxiliares
// ========================================
function actualizarEstadoHorario() {
    const badge = document.getElementById("statusHorario");
    if (!badge) return;

    const ahora = new Date();
    const dia = ahora.getDay();
    const hora = ahora.getHours();
    const minutos = ahora.getMinutes();
    const horaActual = hora + minutos / 60;

    let abierto = false;

    if (dia >= 1 && dia <= 6) {
        abierto = horaActual >= 7 && horaActual < 19;
    } else if (dia === 0) {
        abierto = horaActual >= 8 && horaActual < 15;
    }

    if (abierto) {
        badge.textContent = "Abierto ahora";
        badge.classList.remove("cerrado");
    } else {
        badge.textContent = "Cerrado ahora";
        badge.classList.add("cerrado");
    }
}

function inicializarMenuMovil() {
    const toggle = document.getElementById("menuToggle");
    const nav = document.querySelector(".nav");

    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
        const icon = toggle.querySelector("i");
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-times");
    });

    nav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            nav.classList.remove("active");
            const icon = toggle.querySelector("i");
            icon.classList.add("fa-bars");
            icon.classList.remove("fa-times");
        });
    });
}

function verificarVideo() {
    const video = document.getElementById("videoPresentacion");
    const placeholder = document.getElementById("videoPlaceholder");

    if (!video || !placeholder) return;

    video.addEventListener("loadeddata", () => {
        placeholder.style.display = "none";
    });

    video.addEventListener("error", () => {
        placeholder.style.display = "flex";
    });

    video.load();
}

// ========================================
// Sección de Comercios (conectada a comercios.js)
// ========================================
function inicializarComercios() {
    if (typeof CATEGORIAS === "undefined" || typeof LOCALES === "undefined") {
        console.warn("Datos de comercios no cargados. Asegúrate de incluir js/comercios.js");
        return;
    }

    renderizarFiltros();
    renderizarCategorias();
    configurarEventosComercios();
}

function renderizarFiltros() {
    const contenedor = document.getElementById("filtrosCategorias");
    if (!contenedor) return;

    CATEGORIAS.forEach(cat => {
        const btn = document.createElement("button");
        btn.className = "filtro-btn";
        btn.dataset.categoria = cat.id;
        btn.textContent = cat.nombre;
        contenedor.appendChild(btn);
    });
}

function renderizarCategorias() {
    const grid = document.getElementById("categoriasGrid");
    if (!grid) return;

    grid.innerHTML = CATEGORIAS.map(cat => `
        <div class="categoria-card" data-categoria="${cat.id}">
            <img src="${cat.imagen}" alt="${cat.nombre}" loading="lazy">
            <div class="info">
                <div class="icono-cat" style="background: ${cat.color}">
                    <i class="${cat.icono}"></i>
                </div>
                <h3>${cat.nombre}</h3>
                <p>${cat.descripcion}</p>
                <span class="cantidad">${cat.cantidad} comercio${cat.cantidad > 1 ? "s" : ""}</span>
            </div>
        </div>
    `).join("");
}

function mostrarLocalesPorCategoria(categoriaId) {
    const categoriasGrid = document.getElementById("categoriasGrid");
    const localesContainer = document.getElementById("localesContainer");
    const localesGrid = document.getElementById("localesGrid");
    const localesTitulo = document.getElementById("localesTitulo");

    if (!categoriasGrid || !localesContainer || !localesGrid) return;

    const categoria = CATEGORIAS.find(c => c.id === categoriaId);
    const locales = LOCALES.filter(l => l.categoria === categoriaId);

    categoriasGrid.style.display = "none";
    localesContainer.style.display = "block";

    localesTitulo.textContent = categoria 
        ? `${categoria.nombre} (${locales.length} local${locales.length !== 1 ? "es" : ""})` 
        : "Locales";

    if (locales.length === 0) {
        localesGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#666;">No hay locales registrados en esta categoría todavía.</p>`;
        return;
    }

    localesGrid.innerHTML = locales.map(local => `
        <div class="local-card" data-local-id="${local.id}">
            <img src="${local.imagen}" alt="${local.nombre}" loading="lazy">
            <div class="info">
                <h3>${local.nombre}</h3>
                <p class="local-numero"><i class="fas fa-map-marker-alt"></i> ${local.local}</p>
                <div class="productos-preview">
                    ${local.productos.slice(0, 3).map(p => `
                        <span class="producto-tag">${p.nombre}</span>
                    `).join("")}
                    ${local.productos.length > 3 ? `<span class="producto-tag">+${local.productos.length - 3} más</span>` : ""}
                </div>
                <span class="ver-productos">Ver productos y precios →</span>
            </div>
        </div>
    `).join("");
}

function volverACategorias() {
    document.getElementById("categoriasGrid").style.display = "grid";
    document.getElementById("localesContainer").style.display = "none";

    document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("active"));
    document.querySelector('.filtro-btn[data-categoria="todas"]')?.classList.add("active");
}

function abrirModalProductos(localId) {
    const local = LOCALES.find(l => l.id === localId);
    if (!local) return;

    const modal = document.getElementById("modalProductos");
    document.getElementById("modalImagen").src = local.imagen;
    document.getElementById("modalNombre").textContent = local.nombre;
    document.getElementById("modalLocal").innerHTML = `<i class="fas fa-store"></i> ${local.local}`;
    document.getElementById("modalTelefono").innerHTML = local.telefono !== "—" 
        ? `<i class="fas fa-phone"></i> ${local.telefono}` 
        : "";

    const productosGrid = document.getElementById("productosGrid");
    productosGrid.innerHTML = local.productos.map(p => `
        <div class="producto-card">
            <img src="${p.imagen}" alt="${p.nombre}" loading="lazy">
            <div class="detalle">
                <div class="nombre">${p.nombre}</div>
                <div class="precio">$${p.precio.toFixed(2)}</div>
            </div>
        </div>
    `).join("");

    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function cerrarModalProductos() {
    const modal = document.getElementById("modalProductos");
    modal.classList.remove("active");
    document.body.style.overflow = "";
}

function configurarEventosComercios() {
    // Filtros
    document.getElementById("filtrosCategorias")?.addEventListener("click", (e) => {
        const btn = e.target.closest(".filtro-btn");
        if (!btn) return;

        document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const cat = btn.dataset.categoria;
        if (cat === "todas") {
            volverACategorias();
        } else {
            mostrarLocalesPorCategoria(cat);
        }
    });

    // Clic en tarjeta de categoría
    document.getElementById("categoriasGrid")?.addEventListener("click", (e) => {
        const card = e.target.closest(".categoria-card");
        if (!card) return;
        mostrarLocalesPorCategoria(card.dataset.categoria);

        document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("active"));
        document.querySelector(`.filtro-btn[data-categoria="${card.dataset.categoria}"]`)?.classList.add("active");
    });

    // Volver a categorías
    document.getElementById("btnVolverCategorias")?.addEventListener("click", volverACategorias);

    // Clic en local → abrir modal
    document.getElementById("localesGrid")?.addEventListener("click", (e) => {
        const card = e.target.closest(".local-card");
        if (!card) return;
        abrirModalProductos(parseInt(card.dataset.localId));
    });

    // Cerrar modal
    document.getElementById("modalCerrar")?.addEventListener("click", cerrarModalProductos);
    document.getElementById("modalProductos")?.addEventListener("click", (e) => {
        if (e.target.id === "modalProductos") cerrarModalProductos();
    });

    // Cerrar con Escape
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") cerrarModalProductos();
    });
}

// ========================================
// Inicialización al cargar la página
// ========================================
document.addEventListener("DOMContentLoaded", () => {
    console.log("Mercado Central - Landing page cargada");

    // 4.3 Botón volver arriba
    inicializarBotonVolverArriba();

    // 4.4 Carrusel
    inicializarCarrusel();

    // 4.2 Mensajes automáticos
    iniciarMensajesAutomaticos();

    // Sección de Comercios
    inicializarComercios();

    // Auxiliares
    actualizarEstadoHorario();
    inicializarMenuMovil();
    verificarVideo();

    // Actualizar horario cada minuto
    setInterval(actualizarEstadoHorario, 60000);
});

// Exponer funciones globalmente
window.abrirWhatsApp = abrirWhatsApp;
window.mostrarMensajeAutomatico = mostrarMensajeAutomatico;