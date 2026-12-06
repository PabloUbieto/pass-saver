<p align="center">
  <a href="README.md">Español</a> | <b>English</b>
</p>

<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/branding/passsaver-logo-dark.png">
    <img src="assets/branding/passsaver-logo.png" alt="Pass Saver" width="420">
  </picture>
</h1>

<p align="center">
  Web password manager: organize your credentials by category, generate strong passwords and find any account instantly.
</p>

> [!WARNING]
> **Work in progress.** Passwords are currently stored unencrypted. Do not use it with real passwords until encryption is implemented.

## About

Pass Saver is a web application to store and organize credentials. Each account is saved as a site (name, URL, user, password and description) inside a category, and the application talks to a REST API using `fetch`.

The final goal is to encrypt passwords in the browser itself with a master password, so the server never knows them.

Project for the Web Development in Client Environment module · Higher Vocational Degree in Web Application Development (DAW) · Centro San Valero.

## Roadmap

**Data management**

- [x] View, create and delete categories
- [x] View the sites of each category
- [x] Add and delete sites
- [ ] Open each site's URL in a new tab

**User experience**

- [x] Form validation when leaving each field
- [x] Strong password generator
- [x] Category and site search
- [ ] Icon for each category

**Security**

- [ ] In-browser encryption with a master password (Web Crypto API: AES-GCM and PBKDF2)

## Tech stack

HTML5 · CSS3 · JavaScript (ES6+) · Fetch API · Node.js · Express · Sequelize · SQLite · Git and GitHub

## Project structure

```
pass-saver/
├── config/, db/, src/    Server: REST API and database (course skeleton)
├── index.js              Server entry point
├── assets/branding/      README logos
└── www/                  Client application
    ├── index.html        Main page: categories, sites and search
    ├── sitio.html        Form to add a site
    ├── css/              Styles
    ├── img/iconos/       SVG icons
    └── js/
        ├── api.js        API class: server requests with fetch
        ├── index.js      Main page logic
        └── sitio.js      Form and generator logic
```

## Getting started

Requirements: [Node.js](https://nodejs.org) (LTS version).

1. Install dependencies and create the database (first time only):

   ```bash
   npm install
   npm run db:init
   ```

2. Start the API (`http://localhost:3000`):

   ```bash
   npm start
   ```

3. In another terminal, start the app (`http://localhost:8080`):

   ```bash
   npm run www
   ```

## Notice

The logo and visual identity were created with the help of AI.

## Author

Pablo Ubieto Foncillas ([@PabloUbieto](https://github.com/PabloUbieto))

## License

The original code of this project is released under the [MIT license](LICENSE). The server (REST API and database) is based on the skeleton provided in the course and is not covered by this license.

---

<p align="center">
  2nd year DAW · Centro San Valero · 2026/2027 · Web Development in Client Environment
</p>
