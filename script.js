const planesViaje = [
    { 
        id: 1, 
        nombre: 'Cartagena Relax', 
        precio: 1500000, 
        imagen: 'img/cartagena.png.jpeg', 
        categoria: 'Playa' 
    },
    { 
        id: 2, 
        nombre: 'Aventura Amazonas', 
        precio: 2200000, 
        imagen: 'img/amazonas.png.jpeg', 
        categoria: 'Montaña' 
    },
    { 
        id: 3, 
        nombre: 'Nevado del Ruiz', 
        precio: 1800000, 
        imagen: 'img/nevado.png.jpeg', 
        categoria: 'Montaña' 
    },
    { 
        id: 4, 
        nombre: 'San Andrés VIP', 
        precio: 1900000, 
        imagen: 'img/sanandres.png.jpeg', 
        categoria: 'Playa' 
    }
];

const grid = document.getElementById('grid-productos');


function cargarDestinos(lista) {
    grid.innerHTML = '';
    
    if(lista.length === 0) {
        grid.innerHTML = `<p class="no-found">ERROR EN LA BUSQUEDA INTENTA DE NUEVO</p>`;
        return;
    }

    lista.forEach(p => {
        const precio = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(p.precio);
        grid.innerHTML += `
            <div class="card">
                <img src="${p.imagen}">
                <h3>${p.nombre}</h3>
                <p>${precio}</p>
                <button class="btn-reserva" onclick="contactar('${p.nombre}')">RESERVAR AHORA</button>
            </div>
        `;
    });
}

function buscarProducto() {
    const texto = document.getElementById('inputBusqueda').value.toLowerCase();
    const filtrados = planesViaje.filter(p => p.nombre.toLowerCase().includes(texto));
    cargarDestinos(filtrados);
}

function filtrar(cat) {
    const filtrados = planesViaje.filter(p => p.categoria === cat);
    cargarDestinos(filtrados);
}

function mostrarTodos() {
    cargarDestinos(planesViaje);
}
function contactar(nombre) {
    const msg = `Hola INFINITY AIR, me interesa el plan de ${nombre}`;
    window.open(`https://wa.me/573205019109?text=${encodeURIComponent(msg)}`, '_blank');
}

document.addEventListener('DOMContentLoaded', mostrarTodos);