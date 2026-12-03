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

## Hoja de ruta

**Gestión de datos**

- [ ] Ver, crear y eliminar categorías
- [ ] Ver los sitios web de cada categoría
- [ ] Añadir y eliminar sitios web
- [ ] Abrir la URL de cada sitio web en otra pestaña

**Experiencia de uso**

- [ ] Validación de formularios al salir de cada campo
- [ ] Generador de contraseñas seguras
- [ ] Búsqueda de sitios web
- [ ] Icono para cada categoría

**Seguridad**

- [ ] Cifrado en el navegador con contraseña maestra (Web Crypto API: AES-GCM y PBKDF2)

## Tecnologías

HTML5 · CSS3 · JavaScript (ES6+) · Fetch API · Node.js · Express · Sequelize · SQLite · Git y GitHub

## Aviso

El logotipo y la identidad visual se han creado con ayuda de IA.

## Autor

Pablo Ubieto Foncillas ([@PabloUbieto](https://github.com/PabloUbieto))

## Licencia

El código propio de este proyecto se publica bajo la [licencia MIT](LICENSE). El servidor (API REST y base de datos) parte del esqueleto proporcionado en el módulo y no está cubierto por esta licencia.
