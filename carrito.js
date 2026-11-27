let carrito = JSON.parse(localStorage.getItem('carritoPerfumes')) || [];

document.addEventListener('DOMContentLoaded', actualizarCarrito);

function agregarAlCarrito(nombre, precio) {
    carrito.push({ nombre, precio });
    guardarYActualizar();
    abrirCarrito();
}

function eliminarDelCarrito(indice) {
    carrito.splice(indice, 1);
    guardarYActualizar();
}

function guardarYActualizar() {
    localStorage.setItem('carritoPerfumes', JSON.stringify(carrito));
    actualizarCarrito();
}

function actualizarCarrito() {
    const lista = document.getElementById('lista-carrito');
    const contador = document.getElementById('contador-carrito');
    const totalSpan = document.getElementById('total-carrito');

    if (!lista) return;

    lista.innerHTML = '';
    let total = 0;

    carrito.forEach((item, index) => {
        total += item.precio;
        lista.innerHTML += `
            <div class="item-carrito">
                <div>
                    <strong>${item.nombre}</strong><br>
                    <span>$${item.precio.toLocaleString()} MXN</span>
                </div>
                <button class="btn-eliminar" onclick="eliminarDelCarrito(${index})">Quitar</button>
            </div>
        `;
    });

    if (carrito.length === 0) {
        lista.innerHTML = '<p style="color:#888; text-align:center;">Tu carrito está vacío.</p>';
    }

    if (contador) contador.textContent = carrito.length;
    if (totalSpan) totalSpan.textContent = total.toLocaleString();
}

function abrirCarrito() {
    const modal = document.getElementById('modal-carrito');
    if (modal) modal.classList.add('abierto');
}

function cerrarCarrito() {
    const modal = document.getElementById('modal-carrito');
    if (modal) modal.classList.remove('abierto');
}

function finalizarCompra() {
    if (carrito.length === 0) {
        alert('Agrega al menos un perfume antes de finalizar.');
        return;
    }
    alert('¡Gracias por tu compra en NOIR & OR! Tu pedido está siendo preparado.');
    carrito = [];
    guardarYActualizar();
    cerrarCarrito();
}

// ==========================================
// LÓGICA DE FILTROS CORREGIDA
// ==========================================
function filtrarPerfumes() {
    const selGenero = document.getElementById('filtro-genero');
    const selMomento = document.getElementById('filtro-momento');
    const selOcasion = document.getElementById('filtro-ocasion');
    const selAroma = document.getElementById('filtro-aroma');

    const genero = selGenero ? selGenero.value : 'todos';
    const momento = selMomento ? selMomento.value : 'todos';
    const ocasion = selOcasion ? selOcasion.value : 'todos';
    const aroma = selAroma ? selAroma.value : 'todos';

    const productos = document.querySelectorAll('.producto');

    productos.forEach(prod => {
        const pGenero = prod.getAttribute('data-genero') || 'todos';
        const pMomento = prod.getAttribute('data-momento') || 'todos';
        const pOcasion = prod.getAttribute('data-ocasion') || 'todos';
        const pAroma = prod.getAttribute('data-aroma') || 'todos';

        const coincideGenero = (genero === 'todos' || pGenero === genero);
        const coincideMomento = (momento === 'todos' || pMomento === momento);
        const coincideOcasion = (ocasion === 'todos' || pOcasion === ocasion);
        const coincideAroma = (aroma === 'todos' || pAroma === aroma);

        if (coincideGenero && coincideMomento && coincideOcasion && coincideAroma) {
            prod.style.display = 'flex';
        } else {
            prod.style.display = 'none';
        }
    });

    // Ocultar los títulos "Para Él" o "Para Ella" si se filtra por género o si quedan 0 resultados en esa sección
    actualizarVisibilidadBloques(genero);
}

function actualizarVisibilidadBloques(generoSeleccionado) {
    const bloqueHombre = document.getElementById('bloque-hombre');
    const bloqueMujer = document.getElementById('bloque-mujer');

    if (bloqueHombre) {
        const visiblesH = Array.from(bloqueHombre.querySelectorAll('.producto')).some(p => p.style.display !== 'none');
        bloqueHombre.style.display = (generoSeleccionado === 'mujer' || !visiblesH) ? 'none' : 'block';
    }

    if (bloqueMujer) {
        const visiblesM = Array.from(bloqueMujer.querySelectorAll('.producto')).some(p => p.style.display !== 'none');
        bloqueMujer.style.display = (generoSeleccionado === 'hombre' || !visiblesM) ? 'none' : 'block';
    }
}

function limpiarFiltros() {
    if (document.getElementById('filtro-genero')) document.getElementById('filtro-genero').value = 'todos';
    if (document.getElementById('filtro-momento')) document.getElementById('filtro-momento').value = 'todos';
    if (document.getElementById('filtro-ocasion')) document.getElementById('filtro-ocasion').value = 'todos';
    if (document.getElementById('filtro-aroma')) document.getElementById('filtro-aroma').value = 'todos';
    filtrarPerfumes();
}