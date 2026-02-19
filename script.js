// script.js - Corrección para AstroChart + datos fijos

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('natalForm');
    const paper = document.getElementById('paper');
    const info = document.getElementById('info');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        paper.innerHTML = '';
        info.innerHTML = '<p class="loading">Generando rueda astrológica...</p>';

        // Espera breve para asegurar que el script CDN se cargó
        setTimeout(() => {
            if (typeof AstroChart === 'undefined' || !AstroChart.Chart) {
                info.innerHTML = '<p class="error">Error: AstroChart no cargó correctamente. Revisa conexión o prueba recargar página.</p>';
                console.error('AstroChart global no encontrado. Objeto window:', window.AstroChart);
                return;
            }

            // Datos fijos de ejemplo (cambia grados para probar)
            const planets = {
                Sun: 118,      // ~ Leo 28°
                Moon: 245,
                Mercury: 102,
                Venus: 75,
                Mars: 190,
                Jupiter: 310,
                Saturn: 5,
                Uranus: 280,
                Neptune: 355,
                Pluto: 225
            };

            const cusps = [330, 30, 80, 120, 155, 190, 210, 240, 280, 320, 355, 10];

            const place = document.getElementById('place').value.trim() || 'Ejemplo';

            try {
                // Uso corregido: AstroChart.Chart (según docs y ejemplos)
                const chart = new AstroChart.Chart('paper', 640, 640, {
                    planets: planets,
                    cusps: cusps,
                    // Opciones adicionales si quieres (colores, escala, etc.)
                    // scale: 1.1,
                    // zodiacColors: true
                });

                chart.draw();  // o chart.render() si es variante

                info.innerHTML = `<p class="success">Carta de ejemplo generada para ${place}</p>`;
            } catch (err) {
                info.innerHTML = `<p class="error">Error al dibujar: ${err.message}</p>`;
                console.error('Error en AstroChart:', err);
            }
        }, 500);  // 500ms delay para dar tiempo al CDN
    });
});