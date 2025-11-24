// ===================================
// Lógica de Navegación, Zoom y Modal de Análisis
// ===================================

const slides = document.querySelectorAll('.slide');
const sidebar = document.getElementById('sidebar'); 
const zoomOverlay = document.getElementById('zoom-overlay');
const zoomedImage = document.getElementById('zoomed-image');

const analysisModal = document.getElementById('analysis-modal');
const modalTitle = document.getElementById('modal-title');
const modalTextContent = document.getElementById('modal-text-content');

let currentSlideIndex = 0;

// Estructura de datos para el contenido del análisis (Contenido alineado al informe oficial)
const analysisData = {
    // Pilar 1: Credibilidad Verbal (Slide 3)
    3: {
        explanation: { 
            title: '📈 Datos Clave del Gráfico', 
            text: `
                <p>Existe un consenso total en la importancia de la voz para la credibilidad.</p>
                <p>El <strong>100% de la audiencia de 25-30 años confía en la voz</strong> (máxima valoración).</p>
                <p>Los demás grupos (18-24 y 31+) también la consideran un factor vital.</p>
            ` 
        },
        interpretation: { 
            title: '🧐 Interpretación', 
            text: `
                <p>La voz es un pilar indispensable para la credibilidad digital.</p>
                <p>Descuidar la locución es un riesgo alto: puede llevar a perder la confianza del público.</p>
            ` 
        },
        conclusion: { 
            title: '✅ Conclusión', 
            text: `
                <p>Una voz clara y con ritmo es la base de la credibilidad.</p>
                <p>Es crucial priorizar el desarrollo de esta habilidad verbal para generar confianza.</p>
            ` 
        }
    },
    // Pilar 2: Storytelling (Slide 4)
    4: {
        explanation: { 
            title: '📈 Datos Clave del Gráfico', 
            text: `
                <p>El convencimiento sobre la utilidad del storytelling es generalizado.</p>
                <p>El <strong>100% del grupo de 25-30 años</strong> lo considera "Muy útil".</p>
                <p>Los grupos de 18-24 y 31+ también mantienen una valoración positiva y alta.</p>
            ` 
        },
        interpretation: { 
            title: '🧐 Interpretación', 
            text: `
                <p>La persuasión debe enfocarse en la narrativa (Storytelling).</p>
                <p>Es esencial para transformar información en contenido memorable y generar engagement.</p>
                <p>Es vital para los segmentos jóvenes (18-30 años).</p>
            ` 
        },
        conclusion: { 
            title: '✅ Conclusión', 
            text: `
                <p>El storytelling es indispensable para construir una marca inolvidable.</p>
                <p>El emprendedor debe desarrollar esta habilidad para satisfacer la alta demanda de contenido narrativo.</p>
            ` 
        }
    },
    // Pilar 3: Profesionalismo Escrito (Slide 5)
    5: {
        explanation: { 
            title: '📈 Datos Clave del Gráfico', 
            text: `
                <p>Existe un consenso casi total en la importancia vital de la ortografía.</p>
                <p>El <strong>100% de la audiencia femenina</strong> la considera "Vital".</p>
                <p>El segmento masculino también la valora muy alto (~85%).</p>
            ` 
        },
        interpretation: { 
            title: '🧐 Interpretación', 
            text: `
                <p>La comunicación escrita define la credibilidad digital.</p>
                <p>La corrección ortográfica se asocia directamente con profesionalismo y seriedad.</p>
                <p>Existe una exigencia absoluta por parte del público femenino.</p>
            ` 
        },
        conclusion: { 
            title: '✅ Conclusión', 
            text: `
                <p>La ortografía es un factor de higiene comunicativa.</p>
                <p>Es vital para proyectar una imagen profesional, ya que la tolerancia a errores es mínima.</p>
            ` 
        }
    },
    // Pilar 4: Herramientas Digitales y Formalidad (Slide 6)
    6: {
        explanation: { 
            title: '📈 Datos Clave del Gráfico', 
            text: `
                <p>Muestra una adopción masiva de mensajería (WhatsApp) para asuntos importantes.</p>
                <p>El <strong>100% de la audiencia mayor de 24 años</strong> la utiliza.</p>
                <p>Es una tendencia generalizada, con un uso total cercano al 90% en el grupo de 18-24 años.</p>
            ` 
        },
        interpretation: { 
            title: '🧐 Interpretación', 
            text: `
                <p>La inmediatez ha redefinido la formalidad, superando el protocolo estricto.</p>
                <p>El emprendedor debe ser flexible y gestionar asuntos críticos en estos canales informales.</p>
            ` 
        },
        conclusion: { 
            title: '✅ Conclusión', 
            text: `
                <p>La mensajería instantánea sustituyó al correo formal.</p>
                <p>WhatsApp debe usarse como una herramienta profesional legítima, pues es el canal preferido de la audiencia.</p>
            ` 
        }
    },
    // Pilar 5: Conexión No Verbal (Slide 7)
    7: {
        explanation: { 
            title: '📈 Datos Clave del Gráfico', 
            text: `
                <p>La sinceridad en cámara es un tema polarizado.</p>
                <p>La respuesta "No" (escepticismo) es exclusiva del grupo de 18-24 años.</p>
                <p>Ningún encuestado mayor de 24 años respondió "No" (muestra la convicción de la audiencia madura).</p>
            ` 
        },
        interpretation: { 
            title: '🧐 Interpretación', 
            text: `
                <p>La mirada a cámara establece el estándar mínimo de sinceridad.</p>
                <p>La alta convicción de los segmentos mayores obliga al emprendedor a mantener siempre esta práctica.</p>
            ` 
        },
        conclusion: { 
            title: '✅ Conclusión', 
            text: `
                <p>El contacto visual es una práctica no verbal indispensable.</p>
                <p>Es la técnica más eficaz para transmitir la sinceridad exigida por la audiencia.</p>
            ` 
        }
    }
};
// Función para cambiar la diapositiva
function changeSlide(index) {
    if (index >= 0 && index < slides.length) { 
        
        // 1. Manejar la transición 3D
        if (slides[currentSlideIndex]) {
            slides[currentSlideIndex].classList.remove('active');
            
            // Lógica para el efecto 3D "Flip": 
            // Si vamos hacia adelante (index > currentSlideIndex), la slide anterior se va hacia atrás (-90deg).
            // Si vamos hacia atrás (index < currentSlideIndex), la slide anterior se va hacia adelante (+90deg).
            if (index > currentSlideIndex) {
                 slides[currentSlideIndex].classList.add('prev'); 
            } else {
                 slides[currentSlideIndex].classList.remove('prev'); 
            }
        }
        
        // Limpiar la clase 'prev' de la slide que entra (si la tenía de antes)
        if (slides[index]) {
            slides[index].classList.remove('prev');
        }

        currentSlideIndex = index;
        slides[currentSlideIndex].classList.add('active');
        
        // 2. Ejecutar Confetti en la slide final (Slide 8)
        if (currentSlideIndex === 8) {
             triggerConfetti();
        } else {
             stopConfetti(); // Asegurarse de detenerlo si volvemos a otra slide
        }

        // 3. Lógica de limpieza y responsive
        if (window.innerWidth <= 1024 && sidebar.classList.contains('open')) {
            sidebar.classList.remove('open');
        }
        
        // Limpiar el canvas al cambiar de slide
        if (ctx) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        
        // Timeout para quitar 'prev' de la slide que ya se fue (limpieza)
        setTimeout(() => {
            slides.forEach((slide, idx) => {
                if (idx !== currentSlideIndex) {
                    slide.classList.remove('prev');
                }
            });
        }, 800); // 800ms > 700ms de transición CSS
    }
}

// Función para alternar el menú en modo móvil (usado por el botón ☰)
function toggleMenu() {
    sidebar.classList.toggle('open');
}

// Función para alternar el zoom de las imágenes
function toggleZoom(imgElement) {
    if (imgElement && !zoomOverlay.classList.contains('visible')) {
        zoomedImage.src = imgElement.src;
        zoomOverlay.classList.add('visible');
        document.body.style.overflow = 'hidden'; 
    } else {
        zoomOverlay.classList.remove('visible');
        document.body.style.overflow = ''; 
        
        setTimeout(() => {
            zoomedImage.src = "";
        }, 300);
    }
}


// NUEVA FUNCIÓN: Abre el modal de análisis de texto
function openAnalysis(buttonElement) {
    const slideIndex = buttonElement.getAttribute('data-slide');
    const type = buttonElement.getAttribute('data-type');
    
    // 1. Obtener el contenido del objeto de datos
    const content = analysisData[slideIndex] ? analysisData[slideIndex][type] : null;

    if (content) {
        // 2. Rellenar el modal con el contenido
        modalTitle.textContent = content.title;
        modalTextContent.innerHTML = content.text;
        
        // 3. Mostrar el modal y bloquear el scroll
        analysisModal.classList.add('visible');
        document.body.style.overflow = 'hidden'; 
    }
}

// NUEVA FUNCIÓN: Cierra el modal de análisis de texto
function closeAnalysis() {
    // 1. Ocultar el modal
    analysisModal.classList.remove('visible');
    
    // 2. Restaurar el scroll del cuerpo
    document.body.style.overflow = ''; 
    
    // 3. Limpiar el contenido (opcional, pero buena práctica)
    setTimeout(() => {
        modalTitle.textContent = '';
        modalTextContent.innerHTML = '';
    }, 400); // Esperar que termine la transición
}


// ===================================
// LÓGICA DEL PUNTERO LÁSER (Única Herramienta)
// ===================================

const canvas = document.getElementById('drawing-canvas');
const ctx = canvas.getContext('2d');
const body = document.body;

// Configurar el canvas para que ocupe toda la ventana
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas(); // Inicializar tamaño

// Activar el modo láser permanentemente
body.classList.add('laser-mode');

// Función para dibujar el punto láser
function drawLaserDot(e) {
    
    // 1. Limpiar el canvas COMPLETAMENTE antes de dibujar el nuevo punto
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 2. Configurar el estilo del puntero (círculo rojo y brillante)
    ctx.fillStyle = 'rgba(255, 0, 0, 0.8)'; // Rojo intenso
    ctx.shadowBlur = 15;
    ctx.shadowColor = 'red';

    // 3. Dibujar el círculo en la posición del cursor
    ctx.beginPath();
    // Radio de 12px para máxima visibilidad
    ctx.arc(e.clientX, e.clientY, 12, 0, Math.PI * 2); 
    ctx.fill();
    
    // 4. Limpiar la sombra
    ctx.shadowBlur = 0;
    ctx.shadowColor = 'transparent';
}

// Escuchar el movimiento del mouse en todo el documento para dibujar el puntero.
document.addEventListener('mousemove', drawLaserDot);


// ===================================
// LÓGICA DE CONFETI (Efecto Dinámico Final)
// ===================================
let confettiInterval;

function createConfettiPiece() {
    const piece = document.createElement('div');
    piece.classList.add('confetti');
    
    // Posición inicial aleatoria en la parte superior
    piece.style.left = Math.random() * window.innerWidth + 'px';
    piece.style.backgroundColor = `hsl(${Math.random() * 360}, 70%, 50%)`;
    
    // Variables para la animación CSS
    piece.style.setProperty('--rand-x', Math.random());
    piece.style.setProperty('--rand-dur', Math.random());

    document.body.appendChild(piece);

    // Remover después de la animación para limpiar el DOM
    setTimeout(() => {
        piece.remove();
    }, 5000); 
}

function triggerConfetti() {
    stopConfetti(); // Limpia cualquier intervalo previo
    
    // Ráfaga inicial más grande
    for (let i = 0; i < 70; i++) {
        createConfettiPiece();
    }
    
    // Lluvia constante por un tiempo
    confettiInterval = setInterval(() => {
        for (let i = 0; i < 7; i++) {
            createConfettiPiece();
        }
    }, 150);
    
    // Detener la lluvia después de 6 segundos
    setTimeout(stopConfetti, 6000);
}

function stopConfetti() {
    clearInterval(confettiInterval);
    document.querySelectorAll('.confetti').forEach(p => p.remove());
}


// ===================================
// Inicialización y Eventos
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    slides.forEach((slide, index) => {
        slide.classList.remove('active');
        // Asegurar que todas las slides no activas roten a la derecha inicialmente
        if (index > 0) {
             slide.classList.remove('prev'); 
        }
        if (index === 0) {
            slide.classList.add('active');
        }
    });

    // Eventos para la navegación del sidebar
    document.querySelectorAll('#sidebar a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            changeSlide(slideIndex);
        });
    });
    
    // Agregar evento para cerrar el zoom o el modal de análisis al presionar ESC
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
             // Si el modal de zoom está abierto, ciérralo
            if (zoomOverlay.classList.contains('visible')) {
                toggleZoom(null);
            }
             // Si el modal de análisis está abierto, ciérralo
            if (analysisModal.classList.contains('visible')) {
                closeAnalysis();
            }
        }
    });
});

// Navegación con flechas del teclado (interactividad extra)
document.addEventListener('keydown', (e) => {
    // Solo permitir la navegación si el modal de zoom O el modal de análisis NO están abiertos
    if (!zoomOverlay.classList.contains('visible') && !analysisModal.classList.contains('visible')) {
        if (e.key === 'ArrowRight') {
            changeSlide(currentSlideIndex + 1);
        } else if (e.key === 'ArrowLeft') {
            changeSlide(currentSlideIndex - 1);
        }
    }
});