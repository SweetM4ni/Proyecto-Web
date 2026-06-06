// =============================================
// carrito.js - Lógica compartida del carrito
// =============================================

// Cargar carrito desde localStorage
function getCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

// Guardar carrito en localStorage
function saveCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Agregar producto al carrito
function agregarAlCarrito(nombre, imagen) {
    const carrito = getCarrito();
    const existente = carrito.find(item => item.nombre === nombre);
    if (existente) {
        existente.cantidad += 1;
    } else {
        carrito.push({ nombre, imagen, cantidad: 1 });
    }
    saveCarrito(carrito);
    actualizarContador();
    mostrarNotificacion(nombre);
}

// Eliminar producto del carrito
function eliminarDelCarrito(nombre) {
    let carrito = getCarrito();
    carrito = carrito.filter(item => item.nombre !== nombre);
    saveCarrito(carrito);
    renderCarrito();
    actualizarContador();
}

// Vaciar carrito completo
function vaciarCarrito() {
    saveCarrito([]);
    renderCarrito();
    actualizarContador();
}

// Actualizar el número del contador en el ícono
function actualizarContador() {
    const carrito = getCarrito();
    const total = carrito.reduce((sum, item) => sum + item.cantidad, 0);
    const contador = document.getElementById('carrito-contador');
    if (contador) {
        contador.textContent = total;
        contador.style.display = total > 0 ? 'inline-block' : 'none';
    }
}

// Renderizar la lista del carrito en el panel
function renderCarrito() {
    const carrito = getCarrito();
    const lista = document.getElementById('lista-carrito');
    const totalEl = document.getElementById('carrito-total');
    if (!lista) return;

    if (carrito.length === 0) {
        lista.innerHTML = '<li class="carrito-vacio">El carrito está vacío</li>';
        if (totalEl) totalEl.textContent = '0';
        return;
    }

    lista.innerHTML = carrito.map(item => `
        <li class="carrito-item">
            <img src="${item.imagen}" alt="${item.nombre}">
            <div class="carrito-item-info">
                <span class="carrito-item-nombre">${item.nombre}</span>
                <span class="carrito-item-cantidad">Cantidad: ${item.cantidad}</span>
            </div>
            <button class="btn-eliminar" onclick="eliminarDelCarrito('${item.nombre}')">✕</button>
        </li>
    `).join('');

    if (totalEl) totalEl.textContent = carrito.reduce((sum, item) => sum + item.cantidad, 0);
}

// Mostrar/ocultar el panel del carrito
function toggleCarrito() {
    const panel = document.getElementById('panel-carrito');
    if (!panel) return;
    panel.classList.toggle('abierto');
    if (panel.classList.contains('abierto')) renderCarrito();
}

// Notificación breve al agregar
function mostrarNotificacion(nombre) {
    let notif = document.getElementById('carrito-notif');
    if (!notif) return;
    notif.textContent = `"${nombre}" agregado al carrito`;
    notif.classList.add('visible');
    setTimeout(() => notif.classList.remove('visible'), 2000);
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    actualizarContador();

    // Cerrar panel al hacer clic fuera
    document.addEventListener('click', (e) => {
        const panel = document.getElementById('panel-carrito');
        const icono = document.getElementById('carrito-icono');
        if (panel && icono && !panel.contains(e.target) && !icono.contains(e.target)) {
            panel.classList.remove('abierto');
        }
    });
});
