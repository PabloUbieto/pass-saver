// ==========================================
// Pass Saver - Página principal
// ==========================================

const API_URL = 'http://localhost:3000';

let idCategoriaSeleccionada = null;

// ---------- Categorías ----------

async function obtenerCategorias() {
    try {
        const res = await fetch(`${API_URL}/categories`);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);

        const categorias = await res.json();
        mostrarListaCategorias(categorias);
    } catch (error) {
        console.error('Error al obtener las categorías:', error);
    }
}

function mostrarListaCategorias(categorias) {

}

async function guardarNuevaCategoria(nombre) {

}

async function eliminarCategoriaPorId(idCategoria) {

}

// ---------- Sitios ----------

async function obtenerSitiosDeCategoria(idCategoria) {

}

function mostrarTablaSitios(sitios) {

}

async function eliminarSitioPorId(idSitio) {

}

// ---------- Inicio ----------

obtenerCategorias();