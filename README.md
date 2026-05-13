# 🖥️ Sistema de Gestión de Inventario - Hardware Showroom

Este proyecto es una aplicación **CRUD** completa (Create, Read, Update, Delete) desarrollada para la gestión de componentes de hardware. Permite administrar el stock de forma eficiente con una interfaz dinámica y validaciones en tiempo real.

## 🚀 Características
- **Carga Automática:** El inventario se visualiza apenas inicia la aplicación.
- **Validación de Datos:** Bloqueo de envíos de formularios incompletos para asegurar la integridad de la base de datos.
- **Interfaz Consistente:** Diseño unificado usando Bootstrap para todas las vistas (Búsqueda, Lista y Edición).
- **Autocompletado:** Función de selección rápida que carga datos existentes en el formulario para facilitar modificaciones.

## 🛠️ Tecnologías Utilizadas
- **Frontend:** HTML5, CSS3 (Bootstrap 5.3), JavaScript (Fetch API).
- **Backend:** Node.js con Express.
- **Base de Datos:** MySQL (XAMPP).
- **Middleware:** CORS para permitir peticiones entre el frontend y el servidor.

## 📋 Requisitos Previos
1. Tener instalado **XAMPP** o un servidor MySQL.
2. Tener instalado **Node.js**.

## 🔧 Instalación y Configuración

1. **Base de Datos:**
   - Importar la tabla `componentes` en MySQL.
   - Asegurarse de que el servidor MySQL corra en el puerto `3306` (o el configurado en `db.js`).

2. **Backend:**
   - Abrir una terminal en la carpeta del proyecto.
   - Instalar las dependencias (si no se tienen): `npm install express mysql2 cors`.
   - Iniciar el servidor:
     ```bash
     node index.js
     ```

3. **Frontend:**
   - Abrir el archivo `index.html` en cualquier navegador moderno.

## 📂 Estructura del Proyecto
- `index.html`: Estructura principal de la aplicación.
- `index.js`: Servidor Express y endpoints de la API.
- `db.js`: Configuración de la conexión a la base de datos MySQL.
- `getAll.js`, `getById.js`, `post.js`, `put.js`, `delete.js`: Lógica de peticiones Fetch para cada operación.

## 👨‍💻 Autor
- **Matías Borsini** - *Parcial Programacion* - [Tu GitHub](https://github.com/MatiasBorsini/ParcialProgramacion_13-05)