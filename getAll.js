async function getProductos() {
    const res = await fetch('http://localhost:3000/productos');
    const productos = await res.json();
    const contenedor = document.getElementById('producto');

    if (productos.length > 0) {
        contenedor.innerHTML = productos.map(p => `
            <div class="card mb-2 p-3 shadow-sm">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <strong>[ID: ${p.id}] ${p.nombre}</strong> - ${p.categoria}
                        <br><small class="text-muted">$${p.precio} | Stock: ${p.stock}</small>
                    </div>
                    <button class="btn btn-sm btn-outline-secondary" 
                        onclick="llenarFormulario('${p.id}', '${p.nombre}', '${p.categoria}', '${p.precio}', '${p.stock}', '${p.descripcion}')">
                        ✏️ Editar
                    </button>
                </div>
            </div>
        `).join('');
    } else {
        contenedor.innerHTML = '<p class="text-center text-muted">No hay stock disponible.</p>';
    }
}


function llenarFormulario(id, nombre, categoria, precio, stock, descripcion) {
    document.getElementById('id').value = id;
    document.getElementById('nombre').value = nombre;
    document.getElementById('categoria').value = categoria;
    document.getElementById('precio').value = precio;
    document.getElementById('stock').value = stock;
    document.getElementById('descripcion').value = descripcion;
    

    window.scrollTo(0, 0);
}