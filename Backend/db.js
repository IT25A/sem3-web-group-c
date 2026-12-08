const Database = require("better-sqlite3");
const crypto = require("crypto");

/**
 * Wandelt ein Klartext-Passwort in einen SHA-256-Hash um.
 * @param {string} password - Das unverschlüsselte Passwort.
 * @returns {string} Der gehashte Passwort-String.
 */
function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

// Datenbank-Datei im Backend-Ordner erstellen bzw. öffnen
const db = new Database("database.sqlite");

// Fremdschlüssel-Prüfung in SQLite aktivieren (aus der Vorlage übernommen)
db.pragma("foreign_keys = ON");

/**
 * Erstellt alle benötigten Datenbank-Tabellen, falls sie noch nicht existieren.
 */
function initDatabase() {
  // 1. Tabelle: users (kombiniert Login-Daten mit den Liner-Profilfeldern)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      initials TEXT NOT NULL,
      avatar_theme TEXT NOT NULL DEFAULT 'as',
      verified INTEGER NOT NULL DEFAULT 1,
      city TEXT NOT NULL,
      rating REAL NOT NULL DEFAULT 5.0,
      bio TEXT NOT NULL DEFAULT '',
      jobs_count INTEGER NOT NULL DEFAULT 0,
      hourly_rate REAL NOT NULL DEFAULT 15.00,
      role TEXT NOT NULL DEFAULT 'customer'
    )
  `);

  // 2. Tabelle: bookings (Ansteh-Aufträge)
  db.exec(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_id INTEGER NOT NULL,
      waiter_id INTEGER,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      city TEXT NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      duration_hours INTEGER NOT NULL,
      offered_price REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'open',
      FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (waiter_id) REFERENCES users(id) ON DELETE SET NULL
    )
  `);

  // 3. Tabelle: reviews (Einzelne Bewertungen zu abgeschlossenen Aufträgen)
  db.exec(`
    CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_id INTEGER NOT NULL,
      reviewer_id INTEGER NOT NULL,
      reviewee_id INTEGER NOT NULL,
      rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
      comment TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE,
      FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (reviewee_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  // 4. Tabelle: events (Konzerte & Veranstaltungen)
  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      artist TEXT NOT NULL,
      venue TEXT NOT NULL,
      city TEXT NOT NULL,
      genre TEXT NOT NULL,
      event_date TEXT NOT NULL,
      theme TEXT NOT NULL DEFAULT 'green'
    )
  `);

  seedInitialData();
}

/**
 * Fügt einmalig Beispieldaten ein, solange die Datenbank noch leer ist.
 */
function seedInitialData() {
  const userCount = db
    .prepare("SELECT COUNT(*) AS count FROM users")
    .get().count;

  if (userCount === 0) {
    const insertUser = db.prepare(`
      INSERT INTO users (
        name, email, password_hash, initials, avatar_theme,
        verified, city, rating, bio, jobs_count, hourly_rate,role
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?,?)
    `);

    // Die drei Liner aus der SQL-Vorlage (mit Dummy-Logins zum Testen)
    insertUser.run(
      "Aylin S.",
      "aylin@example.de",
      hashPassword("demo1234"),
      "AS",
      "as",
      1,
      "Köln",
      5.0,
      "Ruhig, organisiert und mit Powerbank, Decke und guter Laune für lange Warteschlangen gerüstet.",
      76,
      19.0,
      "liner",
    );

    insertUser.run(
      "Mila K.",
      "mila@example.de",
      hashPassword("demo1234"),
      "MK",
      "mk",
      1,
      "Berlin",
      4.9,
      "Konzertfan, immer pünktlich. Hält dich per Live-Update auf dem Laufenden.",
      28,
      18.0,
      "liner",
    );

    insertUser.run(
      "Jonas R.",
      "jonas@example.de",
      hashPassword("demo1234"),
      "JR",
      "jr",
      1,
      "Hamburg",
      4.0,
      "Festival-erfahren und zuverlässig. Kennt die großen Venues im Norden wie seine Westentasche.",
      94,
      17.0,
      "liner",
    );

    // Zwei Beispiel-Aufträge, damit GET /api/bookings direkt Daten liefert
    const insertBooking = db.prepare(`
      INSERT INTO bookings (
        customer_id, waiter_id, title, description, city,
        category, date, duration_hours, offered_price, status
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    insertBooking.run(
      1,
      null,
      "VVK-Schlange vor der Uber Arena",
      "Bitte ab 07:30 Uhr vorne anstellen, ich löse dich um 10:30 Uhr ab.",
      "Berlin",
      "Konzert",
      "2026-12-15 07:30",
      3,
      54.0,
      "open",
    );

    insertBooking.run(
      3,
      2,
      "Bürgeramt Mitte – Wartemarke ziehen",
      "Früh morgens vor Öffnung anstellen für spontane Terminvergabe.",
      "Berlin",
      "Behörde",
      "2026-12-10 07:00",
      2,
      36.0,
      "completed",
    );

    // Eine Beispiel-Bewertung für Mila (User 2)
    const insertReview = db.prepare(`
      INSERT INTO reviews (booking_id, reviewer_id, reviewee_id, rating, comment)
      VALUES (?, ?, ?, ?, ?)
    `);

    insertReview.run(
      2,
      3,
      2,
      5,
      "Super zuverlässig! Mila war schon 15 Minuten vorher da und hat mich durchgehend informiert.",
    );
    // Beispiel-Events für den Live Event Feed
    const insertEvent = db.prepare(`
      INSERT INTO events (artist, venue, city, genre, event_date, theme)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    insertEvent.run(
      "The Weeknd",
      "OLYMPIASTADION BERLIN",
      "Berlin",
      "Pop / R&B",
      "2027-02-20",
      "green",
    );
    insertEvent.run(
      "Nina Chuba",
      "BARCLAYS ARENA",
      "Hamburg",
      "Pop",
      "2026-12-15",
      "purple",
    );
    insertEvent.run(
      "Apache 207",
      "LANXESS ARENA",
      "Köln",
      "Hip-Hop",
      "2026-12-18",
      "peach",
    );
    insertEvent.run(
      "Deichkind",
      "MAX-SCHMELING-HALLE",
      "Berlin",
      "Electronic / Hip-Hop",
      "2026-12-21",
      "green",
    );
    insertEvent.run(
      "Cro",
      "HANNOVER ZAG ARENA",
      "Hannover",
      "Pop / Rap",
      "2027-01-14",
      "purple",
    );
    insertEvent.run(
      "Kontra K",
      "UBER ARENA",
      "Berlin",
      "Hip-Hop",
      "2027-02-05",
      "peach",
    );
  }
}

initDatabase();

module.exports = db;
