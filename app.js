//SCRIPT DEL COTIZADOR
// Número de WhatsApp del negocio: se cambia solo aquí
const numeroWa = "525512423812";

// El botón del footer usa el mismo número
const waFooter = document.getElementById('wa-footer');
if (waFooter) {
    waFooter.href = `https://wa.me/${numeroWa}`;
}

const items = document.querySelectorAll('.item-servicio');
const listaResumen = document.getElementById('lista-resumen');
const totalPantalla = document.getElementById('total-pantalla');
const inputZona = document.getElementById('zona');
const errorZona = document.getElementById('error-zona');
const btnCotizarWa = document.getElementById('btn-cotizar-wa');

// Suma los servicios elegidos, actualiza el resumen y arma el mensaje de WhatsApp
function actualizarCotizacion() {
    let total = 0;
    let detalle = "";
    listaResumen.innerHTML = "";

    items.forEach(function(item) {
        if (item.classList.contains('seleccionado')) {
            const precio = Number(item.dataset.precio);
            total += precio;
            detalle += `- ${item.dataset.nombre} (desde $${precio})\n`;

            const li = document.createElement('li');
            li.textContent = `${item.dataset.nombre} - desde $${precio} MXN`;
            listaResumen.appendChild(li);
        }
    });

    totalPantalla.textContent = `Total estimado: $${total} MXN`;

    if (total === 0) {
        listaResumen.innerHTML = '<li class="vacio">Aún no has agregado servicios.</li>';
        btnCotizarWa.style.display = "none";
        return;
    }

    const zona = inputZona.value.trim();
    const mensaje = `Hola, quisiera una cotización para estos servicios:\n${detalle}\nTotal estimado: $${total} MXN\nMi ubicación: ${zona}\n¿Cuándo podrían visitarme para revisar mi equipo?`;
    btnCotizarWa.href = `https://wa.me/${numeroWa}?text=${encodeURIComponent(mensaje)}`;
    btnCotizarWa.style.display = "block";
}

// Cada servicio: el botón lo agrega o lo quita
items.forEach(function(item) {
    const boton = item.querySelector('.btn-seleccionar');

    boton.addEventListener('click', function() {
        item.classList.toggle('seleccionado');
        const activo = item.classList.contains('seleccionado');

        boton.textContent = activo ? 'Quitar' : 'Agregar';
        boton.setAttribute('aria-pressed', activo);

        actualizarCotizacion();
    });
});

// Al escribir la ubicación se actualiza el mensaje
inputZona.addEventListener('input', function() {
    errorZona.textContent = "";
    actualizarCotizacion();
});

// Si intentan enviar sin ubicación, lo detenemos y les avisamos
btnCotizarWa.addEventListener('click', function(evento) {
    if (inputZona.value.trim() === "") {
        evento.preventDefault();
        errorZona.textContent = "Escribe tu colonia y alcaldía o municipio para poder cotizar tu visita.";
        inputZona.focus();
    }
});

// Estado inicial
actualizarCotizacion();