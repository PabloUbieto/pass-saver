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

## Roadmap

**Data management**

- [ ] View, create and delete categories
- [ ] View the sites of each category
- [ ] Add and delete sites
- [ ] Open each site's URL in a new tab

**User experience**

- [ ] Form validation when leaving each field
- [ ] Strong password generator
- [ ] Site search
- [ ] Icon for each category

**Security**

- [ ] In-browser encryption with a master password (Web Crypto API: AES-GCM and PBKDF2)

## Tech stack

HTML5 · CSS3 · JavaScript (ES6+) · Fetch API · Node.js · Express · Sequelize · SQLite · Git and GitHub

## Notice

The logo and visual identity were created with the help of AI.

## Author

Pablo Ubieto Foncillas ([@PabloUbieto](https://github.com/PabloUbieto))

## License

The original code of this project is released under the [MIT license](LICENSE). The server (REST API and database) is based on the skeleton provided in the course and is not covered by this license.
