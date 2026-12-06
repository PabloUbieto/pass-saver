// ==========================================
// Pass Saver - Formulario de nuevo sitio (lógica)
// Validación y guardado del sitio nuevo 
// ==========================================

// ---------- Funciones ----------

function obtenerIdCategoriaGuardada() {
    return sessionStorage.getItem('idCategoria');
}

function comprobarCampo(idCampo, idError, mensaje) {
    const campo = document.querySelector(idCampo);
    const error = document.querySelector(idError);

    if (campo.value.trim() === '') {
        error.textContent = mensaje;
        campo.classList.add('campo-con-error');
        return false;
    }

    error.textContent = '';
    campo.classList.remove('campo-con-error');
    return true;
}

function comprobarContrasena() {
    const valida = comprobarCampo('#campo-contrasena', '#error-contrasena', 'La contraseña es obligatoria.');
    if (!valida) return false;

    const campo = document.querySelector('#campo-contrasena');
    const error = document.querySelector('#error-contrasena');

    if (campo.value.trim().length < 8) {
        error.textContent = 'La contraseña debe tener al menos 8 caracteres.';
        campo.classList.add('campo-con-error');
        return false;
    }

    return true;
}

function validarCamposObligatorios() {
    const nombreOk = comprobarCampo('#campo-nombre', '#error-nombre', 'El nombre es obligatorio.');
    const usuarioOk = comprobarCampo('#campo-usuario', '#error-usuario', 'El usuario es obligatorio.');
    const contrasenaOk = comprobarContrasena();

    return nombreOk && usuarioOk && contrasenaOk;
}

function generarContrasena() {
    const longitud = Number(document.querySelector('#control-longitud').value);
    const conMayusculas = document.querySelector('#opcion-mayusculas').checked;
    const conNumeros = document.querySelector('#opcion-numeros').checked;
    const conSimbolos = document.querySelector('#opcion-simbolos').checked;

    let caracteres = 'abcdefghijkmnopqrstuvwxyz';
    if (conMayusculas) caracteres += 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    if (conNumeros) caracteres += '23456789';
    if (conSimbolos) caracteres += '!@#$%&*?-_+=';

    let contrasena = '';

    do {
        contrasena = '';
        for (let i = 0; i < longitud; i++) {
            const posicion = Math.floor(Math.random() * caracteres.length);
            contrasena += caracteres[posicion];
        }
    } while (
        (conMayusculas && !/[A-Z]/.test(contrasena)) ||
        (conNumeros && !/[0-9]/.test(contrasena)) ||
        (conSimbolos && !/[^A-Za-z0-9]/.test(contrasena))
    );

    const campo = document.querySelector('#campo-contrasena');
    campo.value = contrasena;
    campo.type = 'text';

    comprobarContrasena();
}

function mostrarLongitud() {
    const longitud = document.querySelector('#control-longitud').value;
    document.querySelector('#texto-longitud').textContent = `${longitud} car.`;
}

async function enviarNuevoSitio(evento) {
    evento.preventDefault();

    if (!validarCamposObligatorios()) return;

    const idCategoria = obtenerIdCategoriaGuardada();

    const nuevoSitio = {
        name: document.querySelector('#campo-nombre').value.trim(),
        url: document.querySelector('#campo-url').value.trim(),
        user: document.querySelector('#campo-usuario').value.trim(),
        password: document.querySelector('#campo-contrasena').value.trim(),
        description: document.querySelector('#campo-descripcion').value.trim()
    };

    try {
        await api.crearSitio(idCategoria, nuevoSitio);
        location.href = 'index.html';
    } catch (error) {
        console.error('Error al guardar el sitio:', error);
    }
}

// ---------- Inicio ----------

document.querySelector('#ruta-categoria').textContent = '› ' + sessionStorage.getItem('nombreCategoria');
document.querySelector('#formulario-sitio').addEventListener('submit', enviarNuevoSitio);

document.querySelector('#campo-nombre').addEventListener('blur', () => {
    comprobarCampo('#campo-nombre', '#error-nombre', 'El nombre es obligatorio.');
});

document.querySelector('#campo-usuario').addEventListener('blur', () => {
    comprobarCampo('#campo-usuario', '#error-usuario', 'El usuario es obligatorio.');
});

document.querySelector('#campo-contrasena').addEventListener('blur', comprobarContrasena);
document.querySelector('#boton-generar').addEventListener('click', generarContrasena);
document.querySelector('#control-longitud').addEventListener('input', mostrarLongitud);