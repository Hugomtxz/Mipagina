// Archivo de JavaScript para Mi Sitio Web
console.log("Script de Mi Sitio Web cargado.");

document.addEventListener('DOMContentLoaded', () => {
    const botonCambiarTema = document.getElementById('cambiarTema');
    const body = document.body;

    // Función para alternar la clase "dark-mode" en el body
    botonCambiarTema.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        
        // Opcional: Cambiar el texto del botón
        if (body.classList.contains('dark-mode')) {
            botonCambiarTema.textContent = 'Cambiar a Claro';
            console.log("Modo Oscuro activado.");
        } else {
            botonCambiarTema.textContent = 'Cambiar Tema';
            console.log("Modo Claro activado.");
        }
    });
});