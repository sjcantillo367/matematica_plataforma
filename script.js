/**
 * Función para alternar la visibilidad de los detalles del contenido.
 * @param {string} id - El ID del elemento content-detail a mostrar/ocultar.
 */
function toggleContent(id) {
    const content = document.getElementById(id);
    
    // Si el contenido está visible, lo oculta (slide up)
    if (content.style.display === "block" || content.style.display === "") {
        content.style.display = "none";
    } 
    // Si el contenido está oculto, lo muestra (slide down)
    else {
        content.style.display = "block";
    }
}

// Opcional: Desplazamiento suave (Smooth Scroll) para la navegación lateral
document.querySelectorAll('.sidebar a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});