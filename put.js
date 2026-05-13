async function updateProducto() {
    const id = document.getElementById('id').value; 
    const nombre = document.getElementById('nombre').value;
    const categoria = document.getElementById('categoria').value;
    const precio = document.getElementById('precio').value;
    const stock = document.getElementById('stock').value;
    const descripcion = document.getElementById('descripcion').value;

    if (!id) {
        alert("Primero poné el ID del producto que querés modificar");
        return;
    }

    await fetch(`http://localhost:3000/productos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            nombre, categoria, precio, stock, descripcion 
        })
    });

    document.getElementById('producto').innerHTML = `<div style="color: blue; font-weight: bold;">🔄 Componente ${id} modificado correctamente</div>`;
}