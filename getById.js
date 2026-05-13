async function getProductoById() {
    const id = document.getElementById('id').value;

    if (!id) {
        alert("Por favor, ingresa un ID para buscar.");
        return;
    }

    const res = await fetch(`http://localhost:3000/productos/${id}`);
    const p = await res.json();

    const contenedor = document.getElementById('producto');

    if (p && p.nombre) {

        contenedor.innerHTML = `
            <div class="card border-primary mb-2 p-3 shadow-sm">
                <div class="d-flex justify-content-between align-items-center">
                    <div>
                        <span class="badge bg-primary">Resultado de búsqueda</span><br>
                        <strong>[ID: ${p.id}] ${p.nombre}</strong> - ${p.categoria}
                        <br><small class="text-muted">$${p.precio} | Stock: ${p.stock}</small>
                        <p class="mb-0 mt-1" style="font-size: 0.9em;">${p.descripcion || 'Sin descripción'}</p>
                    </div>
                    <button class="btn btn-sm btn-warning" 
                        onclick="llenarFormulario('${p.id}', '${p.nombre}', '${p.categoria}', '${p.precio}', '${p.stock}', '${p.descripcion}')">
                        ✏️ Cargar para editar
                    </button>
                </div>
            </div>
        `;
        
        llenarFormulario(p.id, p.nombre, p.categoria, p.precio, p.stock, p.descripcion);

    } else {
        contenedor.innerHTML = '<div class="alert alert-danger">Componente no encontrado.</div>';
    }
}