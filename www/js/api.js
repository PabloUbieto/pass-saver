// ==========================================
// Pass Saver - Capa de datos (API)
// Peticiones al servidor
// ==========================================

class API {

    //Guarda la dirección base del servidor
    constructor(urlBase) {
        this.urlBase = urlBase;
    }

    // ---------- Categorías ----------

    // GET/categories
    async obtenerCategorias() {
        const res = await fetch(`${this.urlBase}/categories`);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return await res.json();
    }

    // GET /categories/:id (categoría con sus sitios)
    async obtenerCategoria(idCategoria) {
        const res = await fetch(`${this.urlBase}/categories/${idCategoria}`);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return await res.json();
    }

    // POST /categories
    async crearCategoria(nombre) {
        const datos = { name: nombre };

        const opciones = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datos)
        };

        const res = await fetch(`${this.urlBase}/categories`, opciones);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return await res.json();
    }

    // DELETE /categories/:id
    async eliminarCategoria(idCategoria) {
        const opciones = {
            method: 'DELETE'
        };

        const res = await fetch(`${this.urlBase}/categories/${idCategoria}`, opciones);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
    }

    // ---------- Sitios ----------

    // POST /categories/:id
    async crearSitio(idCategoria, sitio) {
        const opciones = {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(sitio)
        };

        const res = await fetch(`${this.urlBase}/categories/${idCategoria}`, opciones);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return await res.json();
    }

    // DELETE /sites/:id
    async eliminarSitio(idSitio) {
        const opciones = {
            method: 'DELETE'
        };

        const res = await fetch(`${this.urlBase}/sites/${idSitio}`, opciones);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
    }

    // GET /sites
    async obtenerSitios() {
        const res = await fetch(`${this.urlBase}/sites`);
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`);
        return await res.json();
    }
}

const api = new API('http://localhost:3000');