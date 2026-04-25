document.addEventListener("DOMContentLoaded", () => {
    // 1. Obtener el nombre del lugar desde la URL
    const urlParams = new URLSearchParams(window.location.search);
    const idLugar = urlParams.get('lugar');

    // 2. Buscar la información en nuestro objeto de datos
    const info = lugaresTabasco[idLugar];

    if (info) {
        // Actualizar Textos
        document.title = `${info.nombre} - ChocoGuía`;
        document.getElementById("nombreLugar").innerText = info.nombre;
        document.getElementById("descripcionLugar").innerText = info.descripcion;
        document.getElementById("linkMapa").href = info.mapa;

        // Actualizar Banner
        document.getElementById("bannerLugar").style.backgroundImage = `url('${info.imagenBanner}')`;

        // Generar Lista de Consejos
        const lista = document.getElementById("listaConsejos");
        info.consejos.forEach(tip => {
            const li = document.createElement("li");
            li.innerHTML = tip;
            lista.appendChild(li);
        });

        // Generar Galería de Fotos
        const galeria = document.getElementById("galeriaFotos");
        info.fotos.forEach(fotoUrl => {
            const div = document.createElement("div");
            div.className = "foto-galeria";
            div.innerHTML = `<img src="${fotoUrl}" alt="Galería ${info.nombre}">`;
            galeria.appendChild(div);
        });
    } else {
        
        document.querySelector(".pagina-detalle").innerHTML = "<h1>Lugar no encontrado</h1><a href='../cultura.html'>Volver</a>";
    }
});