async function deleteProductoById() {
    const inputId = document.getElementById('id');
    const id = inputId.value;

    if (!id) {
        alert("Por favor, ingresa el ID del componente que quieres borrar.");
        return;
    }


    const confirmar = confirm(`¿Estás seguro de que deseas eliminar el componente con ID: ${id}?`);
    
    if (confirmar) {
        try {
            await fetch(`http://localhost:3000/productos/${id}`, {
                method: 'DELETE',
            });

            document.getElementById('producto').innerHTML = `<div style="color: red; font-weight: bold; padding: 10px;">Componente ${id} eliminado de la base de datos.</div>`;
            
            inputId.value = '';
            
            getProductos();

        } catch (error) {
            console.error("Error al borrar:", error);
            alert("Hubo un problema al intentar borrar el componente.");
        }
    }
}