# ByeByeLine
Webanwendung zur Buchung von Ansteh-Service („Linern“) für Events.  
Offizielle Vue-Dokumentation: https://vuejs.org/guide/introduction.html

<details open>
<summary><strong>Projektstruktur</strong></summary>

- `Backend/` – REST-API (Express, better-sqlite3, Basic Auth)
- `Frontend/` – Web-App (Vue 3, Vite, Pinia, Vue Router)

</details>

<details open>
<summary><strong>Voraussetzungen</strong></summary>

- [Node.js](https://nodejs.org/) (inkl. `npm`)
- [Git](https://git-scm.com/)
- Eine IDE, z. B. [Visual Studio Code](https://code.visualstudio.com/)
- Zwei geöffnete Terminal-Fenster (für Backend und Frontend)

</details>

<details open>
<summary><strong>1. Repository klonen &amp; in der IDE öffnen</strong></summary>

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
```

</details>

<details open>
<summary><strong>2. Anwendung starten – Terminal 1 (Backend)</strong></summary>

Öffne **zwei getrennte Terminals** im Hauptverzeichnis des Projekts (`sem3-web-group-c`).

```bash
cd Backend
npm install
npm run dev
```

Das Backend läuft anschließend unter: `http://localhost:3000`

</details>

<details open>
<summary><strong>3. Anwendung starten – Terminal 2 (Frontend)</strong></summary>

Klicke in VS Code auf das **`+`-Symbol** im Terminal-Bereich, um ein zweites Terminal zu öffnen:

```bash
cd Frontend
npm install
npm run dev
```

Das Frontend läuft anschließend unter: `http://localhost:5173`

</details>
