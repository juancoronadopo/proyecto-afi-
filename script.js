function openTab(evt, tabName) {
    // 1. Ocultar todos los contenidos de las pestañas
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }

    // 2. Quitar la clase "active" de todos los botones
    const tabButtons = document.getElementsByClassName("tab-btn");
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("active");
    }

    // 3. Mostrar la pestaña actual y marcar el botón como activo
    document.getElementById(tabName).classList.add("active");
    evt.currentTarget.classList.add("active");
    
    // 4. Auto scroll hacia arriba suave en móviles al cambiar de pestaña
    if(window.innerWidth <= 850) {
        window.scrollTo({
            top: document.querySelector('.tab-content-container').offsetTop - 20,
            behavior: 'smooth'
        });
    }
}