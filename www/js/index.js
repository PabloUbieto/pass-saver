// ==========================================
// Pass Saver - Página principal (lógica)
// Categorías, sitios y sus acciones
// ==========================================

let idCategoriaSeleccionada = null;
let categoriasGuardadas = [];

// ---------- Categorías ----------

async function cargarCategorias() {
    try {
        const categorias = await api.obtenerCategorias();
        categoriasGuardadas = categorias;
        mostrarListaCategorias(categorias);
    } catch (error) {
        console.error('Error al obtener las categorías:', error);
    }
}

function mostrarListaCategorias(categorias) {
    const lista = document.querySelector('#lista-categorias');
    lista.replaceChildren();

    document.querySelector('#contador-categorias').textContent = categorias.length;

    categorias.forEach(categoria => {
        const li = document.createElement('li');
        li.classList.add('categoria');
        if (categoria.id === idCategoriaSeleccionada) {
            li.classList.add('categoria-activa');
        }

        const icono = document.createElement('span');
        icono.classList.add('categoria-icono');
        icono.textContent = categoria.name.charAt(0).toUpperCase();

        const nombre = document.createElement('span');
        nombre.classList.add('categoria-nombre');
        nombre.textContent = categoria.name;

        const botonBorrar = document.createElement('button');
        botonBorrar.type = 'button';
        botonBorrar.classList.add('boton-borrar-categoria');
        const imagenBorrar = document.createElement('img');
        imagenBorrar.src = 'img/iconos/borrar-categoria.svg';
        imagenBorrar.alt = 'Borrar categoría';
        botonBorrar.append(imagenBorrar);

        li.addEventListener('click', () => seleccionarCategoria(categoria));

        botonBorrar.addEventListener('click', (evento) => {
            evento.stopPropagation();
            eliminarCategoriaPorId(categoria);
        });

        li.append(icono, nombre, botonBorrar);
        lista.append(li);
    });
}

function seleccionarCategoria(categoria) {
    idCategoriaSeleccionada = categoria.id;

    sessionStorage.setItem('idCategoria', categoria.id);
    sessionStorage.setItem('nombreCategoria', categoria.name);

    document.querySelector('#ruta-categoria').textContent = '› ' + categoria.name;
    document.querySelector('#titulo-categoria').textContent = categoria.name;

    const icono = document.querySelector('#icono-categoria');
    icono.textContent = categoria.name.charAt(0).toUpperCase();
    icono.style.display = 'flex';

    document.querySelector('#boton-anadir-sitio').disabled = false;

    cargarCategorias();
    cargarSitiosDeCategoria(categoria.id);
}

async function guardarNuevaCategoria(evento) {
    evento.preventDefault();

    const campo = document.querySelector('#campo-nombre-categoria');
    const error = document.querySelector('#error-nombre-categoria');
    const nombre = campo.value.trim();

    if (nombre === '') {
        error.textContent = 'El nombre es obligatorio.';
        campo.classList.add('campo-con-error');
        return;
    }

    try {
        await api.crearCategoria(nombre);
        cerrarPopup();
        cargarCategorias();
    } catch (error) {
        console.error('Error al guardar la categoría:', error);
    }
}

async function eliminarCategoriaPorId(categoria) {
    if (!confirm(`¿Eliminar la categoría "${categoria.name}"?`)) return;

    try {
        await api.eliminarCategoria(categoria.id);

        if (categoria.id === idCategoriaSeleccionada) {
            location.reload();
            return;
        }

        cargarCategorias();
    } catch (error) {
        console.error('Error al eliminar la categoría:', error);
    }
}

// ---------- Sitios ----------

async function cargarSitiosDeCategoria(idCategoria) {
    try {
        const categoria = await api.obtenerCategoria(idCategoria);
        mostrarTablaSitios(categoria.sites);
    } catch (error) {
        console.error('Error al obtener los sitios:', error);
    }
}

function mostrarTablaSitios(sitios) {
    const filas = document.querySelector('#filas-sitios');
    filas.replaceChildren();

    const contador = document.querySelector('#contador-sitios');
    if (sitios.length === 1) {
        contador.textContent = '1 sitio guardado';
    } else {
        contador.textContent = `${sitios.length} sitios guardados`;
    }

    const mensaje = document.querySelector('#mensaje-sin-sitios');
    if (sitios.length === 0) {
        mensaje.style.display = 'block';
    } else {
        mensaje.style.display = 'none';
    }

    sitios.forEach(sitio => {
        const fila = document.createElement('tr');
        fila.classList.add('fila-sitio');

        const celdaSitio = document.createElement('td');
        const cajaSitio = document.createElement('div');
        cajaSitio.classList.add('sitio-celda');

        const inicial = document.createElement('span');
        inicial.classList.add('sitio-inicial');
        inicial.textContent = sitio.name.charAt(0).toUpperCase();

        const textos = document.createElement('div');
        const nombre = document.createElement('div');
        nombre.classList.add('sitio-nombre');
        nombre.textContent = sitio.name;
        const url = document.createElement('div');
        url.classList.add('sitio-url');
        url.textContent = sitio.url;
        textos.append(nombre, url);

        cajaSitio.append(inicial, textos);
        celdaSitio.append(cajaSitio);

        const celdaUsuario = document.createElement('td');
        celdaUsuario.textContent = sitio.user;

        const celdaContrasena = document.createElement('td');
        const puntos = document.createElement('span');
        puntos.classList.add('contrasena-oculta');
        puntos.textContent = '••••••••••';
        celdaContrasena.append(puntos);

        const celdaSeguridad = document.createElement('td');
        const etiqueta = document.createElement('span');
        const nivel = calcularSeguridad(sitio.password);
        etiqueta.classList.add('etiqueta-seguridad', `seguridad-${nivel}`);
        etiqueta.textContent = nivel.charAt(0).toUpperCase() + nivel.slice(1);
        celdaSeguridad.append(etiqueta);

        const celdaFecha = document.createElement('td');
        celdaFecha.classList.add('sitio-fecha');
        celdaFecha.textContent = new Date(sitio.createdAt).toLocaleDateString('es-ES');

        const celdaAcciones = document.createElement('td');
        celdaAcciones.classList.add('celda-acciones');
        const botonBorrar = document.createElement('button');
        botonBorrar.type = 'button';
        botonBorrar.classList.add('boton-accion');
        const imagenBorrar = document.createElement('img');
        imagenBorrar.src = 'img/iconos/borrar-sitio.svg';
        imagenBorrar.alt = 'Borrar sitio';
        botonBorrar.append(imagenBorrar);
        botonBorrar.addEventListener('click', () => eliminarSitioPorId(sitio));
        celdaAcciones.append(botonBorrar);

        fila.append(celdaSitio, celdaUsuario, celdaContrasena, celdaSeguridad, celdaFecha, celdaAcciones);
        filas.append(fila);
    });
}

async function eliminarSitioPorId(sitio) {
    if (!confirm(`¿Eliminar el sitio "${sitio.name}"?`)) return;

    try {
        await api.eliminarSitio(sitio.id);
        cargarSitiosDeCategoria(idCategoriaSeleccionada);
    } catch (error) {
        console.error('Error al eliminar el sitio:', error);
    }
}

function calcularSeguridad(contrasena) {
    let puntos = 0;
    if (contrasena.length >= 12) puntos++;
    if (/[A-Z]/.test(contrasena) && /[a-z]/.test(contrasena)) puntos++;
    if (/[0-9]/.test(contrasena)) puntos++;
    if (/[^A-Za-z0-9]/.test(contrasena)) puntos++;

    if (puntos >= 3) return 'fuerte';
    if (puntos === 2) return 'media';
    return 'debil';
}

// ---------- Buscador ----------

async function buscar() {
    const texto = document.querySelector('#campo-buscar').value.trim().toLowerCase();

    if (texto === '') {
        mostrarListaCategorias(categoriasGuardadas);

        if (idCategoriaSeleccionada !== null) {
            const categoria = categoriasGuardadas.find(c => c.id === idCategoriaSeleccionada);
            seleccionarCategoria(categoria);
        } else {
            document.querySelector('#ruta-categoria').textContent = '';
            document.querySelector('#titulo-categoria').textContent = 'Selecciona una categoría';
            document.querySelector('#contador-sitios').textContent = '';
            document.querySelector('#filas-sitios').replaceChildren();
        }
        return;
    }

    const categoriasFiltradas = categoriasGuardadas.filter(categoria =>
        categoria.name.toLowerCase().includes(texto)
    );

    mostrarListaCategorias(categoriasFiltradas);

    try {
        const sitios = await api.obtenerSitios();

        const sitiosFiltrados = sitios.filter(sitio =>
            sitio.name.toLowerCase().includes(texto) ||
            sitio.user.toLowerCase().includes(texto) ||
            (sitio.url || '').toLowerCase().includes(texto)
        );

        document.querySelector('#ruta-categoria').textContent = '› Búsqueda';
        document.querySelector('#titulo-categoria').textContent = 'Resultados de la búsqueda';
        document.querySelector('#icono-categoria').style.display = 'none';
        mostrarTablaSitios(sitiosFiltrados);
    } catch (error) {
        console.error('Error al buscar:', error);
    }
}

// ---------- Popup ----------

function abrirPopup() {
    const campo = document.querySelector('#campo-nombre-categoria');
    campo.value = '';
    campo.classList.remove('campo-con-error');
    document.querySelector('#error-nombre-categoria').textContent = '';
    document.querySelector('#popup-categoria').showModal();
}

function cerrarPopup() {
    document.querySelector('#popup-categoria').close();
}

// ---------- Inicio ----------

document.querySelector('#boton-anadir-categoria').addEventListener('click', abrirPopup);
document.querySelector('#boton-cerrar-popup').addEventListener('click', cerrarPopup);
document.querySelector('#boton-cancelar-categoria').addEventListener('click', cerrarPopup);
document.querySelector('#formulario-categoria').addEventListener('submit', guardarNuevaCategoria);

document.querySelector('#boton-anadir-sitio').addEventListener('click', () => {
    location.href = 'sitio.html';
});

document.querySelector('#campo-buscar').addEventListener('input', buscar);

cargarCategorias();