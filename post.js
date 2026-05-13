async function createProducto() {

    const nombre = document.getElementById('nombre').value;
    const categoria = document.getElementById('categoria').value; 
    const precio = document.getElementById('precio').value;
    const stock = document.getElementById('stock').value;
    const descripcion = document.getElementById('descripcion').value; 

    if (!nombre || !categoria || !precio || !stock) {
        alert("⚠️ Por favor, completa todos los campos obligatorios (Nombre, Categoría, Precio y Stock)");
        return; 
    }

    await fetch('http://localhost:3000/productos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            nombre: nombre, 
            categoria: categoria, 
            precio: precio, 
            stock: stock,
            descripcion: descripcion 
        })
    });

    document.getElementById('producto').innerHTML = '<div style="color: green; font-weight: bold;">✅ Producto creado correctamente en la base de datos</div>';
    document.getElementById('form').reset();
}