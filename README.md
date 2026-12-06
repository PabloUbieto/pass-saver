<p align="center">
  <b>Español</b> | <a href="README.en.md">English</a>
</p>

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/passsaver-logo-dark.png">
    <img src="assets/branding/passsaver-logo.png" alt="Pass Saver" width="420">
  </picture>
</h1>

<p align="center">
  Gestor de contraseñas web: organiza tus credenciales por categorías, genera contraseñas seguras y encuentra cualquier cuenta al instante.
</p>

> [!WARNING]
> **Proyecto en desarrollo.** Actualmente las contraseñas se guardan sin cifrar. No lo uses con contraseñas reales hasta que esté implementado el cifrado.

## Descripción

Pass Saver es una aplicación web para guardar y organizar credenciales. Cada cuenta se guarda como un sitio web (nombre, URL, usuario, contraseña y descripción) dentro de una categoría, y la aplicación se comunica con una API REST mediante `fetch`.

El objetivo final es que las contraseñas se cifren en el propio navegador con una contraseña maestra, de forma que el servidor nunca llegue a conocerlas.

Proyecto del módulo Desarrollo Web en Entorno Cliente · Grado Superior en DAW · Centro San Valero.

## Hoja de ruta

**Gestión de datos**

- [x] Ver, crear y eliminar categorías
- [x] Ver los sitios web de cada categoría
- [x] Añadir y eliminar sitios web
- [ ] Abrir la URL de cada sitio web en otra pestaña

**Experiencia de uso**

- [x] Validación de formularios al salir de cada campo
- [x] Generador de contraseñas seguras
- [x] Búsqueda de categorías y sitios web
- [ ] Icono para cada categoría

**Seguridad**

- [ ] Cifrado en el navegador con contraseña maestra (Web Crypto API: AES-GCM y PBKDF2)

## Tecnologías

HTML5 · CSS3 · JavaScript (ES6+) · Fetch API · Node.js · Express · Sequelize · SQLite · Git y GitHub

## Estructura

```
pass-saver/
├── config/, db/, src/    Servidor: API REST y base de datos (esqueleto del módulo)
├── index.js              Arranque del servidor
├── assets/branding/      Logotipos del README
└── www/                  Aplicación cliente
    ├── index.html        Página principal: categorías, sitios y buscador
    ├── sitio.html        Formulario para añadir un sitio
    ├── css/              Estilos
    ├── img/iconos/       Iconos SVG
    └── js/
        ├── api.js        Clase API: peticiones al servidor con fetch
        ├── index.js      Lógica de la página principal
        └── sitio.js      Lógica del formulario y del generador
```

## Puesta en marcha

Requisitos: [Node.js](https://nodejs.org) (versión LTS).

1. Instalar las dependencias y crear la base de datos (solo la primera vez):

   ```bash
   npm install
   npm run db:init
   ```

2. Arrancar la API (`http://localhost:3000`):

   ```bash
   npm start
   ```

3. En otra terminal, arrancar la aplicación (`http://localhost:8080`):

   ```bash
   npm run www
   ```

## Aviso

El logotipo y la identidad visual se han creado con ayuda de IA.

## Autor

Pablo Ubieto Foncillas ([@PabloUbieto](https://github.com/PabloUbieto))

## Licencia

El código propio de este proyecto se publica bajo la [licencia MIT](LICENSE). El servidor (API REST y base de datos) parte del esqueleto proporcionado en el módulo y no está cubierto por esta licencia.

---

<p align="center">
  2º DAW · Centro San Valero · Curso 2026/2027 · Desarrollo Web en Entorno Cliente
</p>
