# ByeByeLine
Webanwendung zur Buchung von Ansteh-Service („Linern“) für Events.
Offizielle Vue-Dokumentation:
https://vuejs.org/guide/introduction.html


## Projektstruktur

- `Backend/` – REST-API (Express, better-sqlite3, Basic Auth)
- `Frontend/` – Web-App (Vue 3, Vite, Pinia, Vue Router)

### Voraussetzungen

- [Node.js](https://nodejs.org/) (inkl. `npm`)
- Zwei geöffnete Terminal-Fenster (für Backend und Frontend)

#### 1. Repository klonen & in der IDE öffnen

Kopiere zunächst die URL des Repositories.

**Option A – Direkt in VS Code:**
1. VS Code öffnen und auf **„Repository klonen“** (bzw. *Clone Git Repository*) klicken.
2. Die kopierte Repository-URL einfügen und mit `Enter` bestätigen.
3. Einen lokalen Speicherort auswählen und das Projekt nach dem Klonen in VS Code öffnen.

**Option B – Über das Terminal:**
```bash
git clone <DEINE-REPOSITORY-URL>
cd sem3-web-group-c
code .

## Anwendung starten

Öffne **zwei getrennte Terminals** im Hauptverzeichnis des Projekts (`sem3-web-group-c`).

##### 2.Terminal – Backend starten

```bash
cd Backend
npm install
npm run dev

###### 3. Terminal – Frontend starten

```bash
cd Frontend          
npm install
npm run dev
