# ByeByeLine
Webanwendung zur Buchung von Ansteh-Service („Linern“) für Events.
Offizielle Vue-Dokumentation:
https://vuejs.org/guide/introduction.html


## Projektstruktur

- `Backend/` – REST-API (Express, better-sqlite3, Basic Auth)
- `Frontend/` – Web-App (Vue 3, Vite, Pinia, Vue Router)

## Voraussetzungen

- [Node.js](https://nodejs.org/) (inkl. `npm`)
- Zwei geöffnete Terminal-Fenster (für Backend und Frontend)

## Anwendung starten

Öffne **zwei getrennte Terminals** im Hauptverzeichnis des Projekts (`sem3-web-group-c`).

### 1. Terminal – Backend starten

```bash
cd Backend
npm install
npm run dev

### 2. Terminal – Frontend starten

```bash
cd Frontend          
npm install
npm run dev
