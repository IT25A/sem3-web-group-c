const express = require("express");
const cors = require("cors");
const crypto = require("crypto");
const db = require("./db");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ============================================================================
// HILFSFUNKTIONEN & MIDDLEWARE
// ============================================================================

/**
 * Erzeugt einen SHA-256-Hash aus einem Passwort.
 * @param {string} password - Das Klartext-Passwort.
 * @returns {string} Der verschlüsselte Passwort-Hash.
 */
function hashPassword(password) {
  return crypto.createHash("sha256").update(password).digest("hex");
}

/**
 * Middleware zur Prüfung von HTTP Basic-Authentication.
 * Erwartet den Header "Authorization: Basic <base64(email:passwort)>".
 * @param {import('express').Request} req - Express Request-Objekt.
 * @param {import('express').Response} res - Express Response-Objekt.
 * @param {import('express').NextFunction} next - Nächste Middleware-Funktion.
 * @returns {void}
 */
function requireBasicAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Basic ")) {
    res.setHeader("WWW-Authenticate", 'Basic realm="ByeByeLine"');
    return res
      .status(401)
      .json({ error: "Authentifizierung erforderlich (Basic Auth)." });
  }

  const base64Credentials = authHeader.split(" ")[1];
  const decodedCredentials = Buffer.from(base64Credentials, "base64").toString(
    "utf-8",
  );
  const separatorIndex = decodedCredentials.indexOf(":");

  if (separatorIndex === -1) {
    return res
      .status(401)
      .json({ error: "Ungültiges Authentifizierungsformat." });
  }

  const email = decodedCredentials.slice(0, separatorIndex);
  const password = decodedCredentials.slice(separatorIndex + 1);

  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);

  if (!user || user.password_hash !== hashPassword(password)) {
    return res.status(401).json({ error: "E-Mail oder Passwort falsch." });
  }

  req.user = user;
  next();
}

// ============================================================================
// 1. AUTHENTIFIZIERUNG & NUTZER (4 Endpoints)
// ============================================================================

/**
 * Registriert einen neuen Nutzer in der Datenbank.
 * @param {import('express').Request} req - Enthält name, email, password, city, bio, hourly_rate.
 * @param {import('express').Response} res - Sendet den neu angelegten Nutzer (ohne Passwort).
 * @returns {void}
 */
function registerUser(req, res) {
  const { name, email, password, city, bio, hourly_rate } = req.body;
  //Optional role aus req.body erlauben (falls jemand 'liner' mitgibt, sonst 'customer')
  const userRole = req.body.role === "liner" ? "liner" : "customer";

  if (!name || !email || !password || !city) {
    return res.status(400).json({
      error: "Name, E-Mail, Passwort und Stadt sind Pflichtfelder.",
    });
  }

  const existingUser = db
    .prepare("SELECT id FROM users WHERE email = ?")
    .get(email);
  if (existingUser) {
    return res
      .status(409)
      .json({ error: "Diese E-Mail-Adresse ist bereits registriert." });
  }

  // Initialen automatisch aus dem Namen bilden (z. B. "Max Mustermann" -> "MM")
  const nameParts = name.trim().split(" ");
  let initials = nameParts[0].charAt(0).toUpperCase();
  if (nameParts.length > 1) {
    initials += nameParts[nameParts.length - 1].charAt(0).toUpperCase();
  }

  const rate = hourly_rate ? Number(hourly_rate) : 15.0;
  const userBio = bio || "";

  const stmt = db.prepare(`
    INSERT INTO users (name, email, password_hash, initials, avatar_theme, verified, city, bio, hourly_rate, role)
    VALUES (?, ?, ?, ?, ?, 0, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    name.trim(),
    email.trim().toLowerCase(),
    hashPassword(password),
    initials,
    initials.toLowerCase(),
    city.trim(),
    userBio,
    rate,
    userRole,
  );

  const newUser = db
    .prepare(
      `
    SELECT id, name, email, initials, avatar_theme, verified, city, rating, bio, jobs_count, hourly_rate
    FROM users WHERE id = ?
  `,
    )
    .get(Number(result.lastInsertRowid));

  res.status(201).json(newUser);
}

/**
 * Prüft Login-Daten für das Frontend und liefert das Nutzerprofil zurück.
 * @param {import('express').Request} req - Enthält email und password im Body.
 * @param {import('express').Response} res - Sendet Nutzerdaten bei Erfolg oder 401 bei Fehler.
 * @returns {void}
 */
function loginUser(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ error: "Bitte E-Mail und Passwort angeben." });
  }

  const user = db
    .prepare("SELECT * FROM users WHERE email = ?")
    .get(email.trim().toLowerCase());

  if (!user || user.password_hash !== hashPassword(password)) {
    return res.status(401).json({ error: "E-Mail oder Passwort ungültig." });
  }

  const { password_hash, ...safeUser } = user;
  res.status(200).json(safeUser);
}

/**
 * Ruft alle registrierten Liner/Nutzer ab (optional filterbar nach Stadt).
 * @param {import('express').Request} req - Optionaler Query-Parameter ?city=...
 * @param {import('express').Response} res - Liste aller Nutzer ohne Passwort-Hashes.
 * @returns {void}
 */
function getAllUsers(req, res) {
  const { city, role } = req.query;

  if (city) {
    const users = db
      .prepare(
        `
      SELECT id, name, initials, avatar_theme, verified, city, rating, bio, jobs_count, hourly_rate
      FROM users WHERE LOWER(city) = LOWER(?)
    `,
      )
      .all(city);
    return res.status(200).json(users);
  }
  if (role) {
    const users = db
      .prepare(
        `
        SELECT id, name, initials, avatar_theme, verified, city, rating, bio, jobs_count, hourly_rate, role
        FROM users WHERE LOWER(role) = LOWER(?)
      `,
      )
      .all(role);
    return res.status(200).json(users);
  }
  const users = db
    .prepare(
      `
    SELECT id, name, initials, avatar_theme, verified, city, rating, bio, jobs_count, hourly_rate, role
    FROM users
  `,
    )
    .all();

  res.status(200).json(users);
}

/**
 * Ruft ein einzelnes Nutzerprofil anhand seiner ID ab.
 * @param {import('express').Request} req - Enthält :id als URL-Parameter.
 * @param {import('express').Response} res - Nutzerprofil oder 404.
 * @returns {void}
 */
function getUserById(req, res) {
  const user = db
    .prepare(
      `
    SELECT id, name, initials, avatar_theme, verified, city, rating, bio, jobs_count, hourly_rate
    FROM users WHERE id = ?
  `,
    )
    .get(req.params.id);

  if (!user) {
    return res.status(404).json({ error: "Nutzer nicht gefunden." });
  }

  res.status(200).json(user);
}

/**
 * Aktualisiert das Profil des eingeloggten Nutzers.
 * @param {import('express').Request} req - Enthält :id und optionale Felder (name, city, bio, hourly_rate).
 * @param {import('express').Response} res - Sendet das aktualisierte Nutzerprofil.
 */
function updateUser(req, res) {
  const userId = Number(req.params.id);

  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
  if (!user) {
    return res.status(404).json({ error: "Nutzer nicht gefunden." });
  }

  if (userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Du darfst nur dein eigenes Profil bearbeiten." });
  }

  const { name, city, bio, hourly_rate } = req.body;
  const updatedName = name ? name.trim() : user.name;

  // Initialen ggf. neu berechnen, falls der Name geändert wurde
  const nameParts = updatedName.split(" ");
  let updatedInitials = nameParts[0].charAt(0).toUpperCase();
  if (nameParts.length > 1) {
    updatedInitials += nameParts[nameParts.length - 1].charAt(0).toUpperCase();
  }

  const stmt = db.prepare(`
    UPDATE users
    SET name = ?, initials = ?, city = ?, bio = ?, hourly_rate = ?
    WHERE id = ?
  `);

  stmt.run(
    updatedName,
    updatedInitials,
    city ? city.trim() : user.city,
    bio !== undefined ? bio : user.bio,
    hourly_rate !== undefined ? Number(hourly_rate) : user.hourly_rate,
    userId,
  );

  const updatedUser = db
    .prepare(
      `
      SELECT id, name, email, initials, avatar_theme, verified, city, rating, bio, jobs_count, hourly_rate, role
      FROM users WHERE id = ?
    `,
    )
    .get(userId);

  res.status(200).json(updatedUser);
}

/**
 * Löscht das Profil des eingeloggten Nutzers.
 * @param {import('express').Request} req - Enthält :id als URL-Parameter.
 * @param {import('express').Response} res - Bestätigungsmeldung oder Fehlercode.
 */
function deleteUser(req, res) {
  const userId = Number(req.params.id);

  const user = db.prepare("SELECT id FROM users WHERE id = ?").get(userId);
  if (!user) {
    return res.status(404).json({ error: "Nutzer nicht gefunden." });
  }

  if (userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Du darfst nur dein eigenes Profil löschen." });
  }

  db.prepare("DELETE FROM users WHERE id = ?").run(userId);
  res.status(200).json({ message: "Nutzerprofil erfolgreich gelöscht." });
}

// ============================================================================
// 2. AUFTRÄGE / BOOKINGS (7 Endpoints: CRUD + Filter + Pagination)
// ============================================================================

/**
 * Ruft einen einzelnen Auftrag anhand seiner ID ab.
 * @param {import('express').Request} req - Enthält :id als URL-Parameter.
 * @param {import('express').Response} res - Auftragsdetails oder 404.
 * @returns {void}
 */
function getBookingById(req, res) {
  const booking = db
    .prepare(
      `
    SELECT
      b.*,
      c.name AS customer_name,
      w.name AS waiter_name,
      w.rating AS liner_rating,
      w.verified AS liner_verified,
      w.avatar_theme AS liner_avatar,
      e.artist AS event_artist,
      e.venue AS event_venue,
      e.event_date AS event_date
    FROM bookings b
    JOIN users c ON b.customer_id = c.id
    LEFT JOIN users w ON b.waiter_id = w.id
    LEFT JOIN events e ON b.event_id = e.id
    WHERE b.id = ?
  `,
    )
    .get(req.params.id);

  if (!booking) {
    return res.status(404).json({ error: "Auftrag nicht gefunden." });
  }

  res.status(200).json(booking);
}
/**
 * Erstellt einen neuen Ansteh-Auftrag für den eingeloggten Nutzer.
 * @param {import('express').Request} req - Enthält Auftragsdaten im Body und req.user aus Basic-Auth.
 * @param {import('express').Response} res - Sendet den erstellten Auftrag mit Status 201.
 * @returns {void}
 */
function createBooking(req, res) {
  const {
    title,
    description,
    city,
    category,
    date,
    start_time,
    duration_hours,
    offered_price,
    event_id,
    waiter_id,
  } = req.body;

  let linkedEvent = null;
  if (event_id !== undefined && event_id !== null && event_id !== "") {
    linkedEvent = db
      .prepare("SELECT * FROM events WHERE id = ?")
      .get(Number(event_id));
    if (!linkedEvent) {
      return res
        .status(404)
        .json({ error: "Ausgewähltes Event nicht gefunden." });
    }
  }

  let assignedWaiterId = null;
  if (waiter_id !== undefined && waiter_id !== null && waiter_id !== "") {
    const liner = db
      .prepare("SELECT id FROM users WHERE id = ?")
      .get(Number(waiter_id));
    if (!liner) {
      return res
        .status(404)
        .json({ error: "Ausgewählter Liner nicht gefunden." });
    }
    if (liner.id === req.user.id) {
      return res.status(400).json({
        error: "Du kannst deinen eigenen Auftrag nicht als Liner buchen.",
      });
    }
    assignedWaiterId = liner.id;
  }

  const finalTitle =
    (title && String(title).trim()) ||
    (linkedEvent ? `${linkedEvent.artist} – ${linkedEvent.venue}` : "");
  const finalCity =
    (city && String(city).trim()) || (linkedEvent ? linkedEvent.city : "");
  const finalDescription =
    (description && String(description).trim()) ||
    (linkedEvent
      ? `Ansteh-Service für ${linkedEvent.venue}`
      : "Ansteh-Auftrag");
  const finalCategory =
    (category && String(category).trim()) ||
    (linkedEvent ? linkedEvent.genre : "Event");
  const finalDate =
    date || (linkedEvent ? linkedEvent.event_date : new Date().toISOString());
  const finalStartTime = start_time ? String(start_time).trim() : null;
  const finalDuration = duration_hours ? Number(duration_hours) : 3;
  const finalPrice = offered_price !== undefined ? Number(offered_price) : NaN;

  if (
    !finalTitle ||
    !finalCity ||
    !finalDate ||
    !finalDuration ||
    Number.isNaN(finalPrice) ||
    finalPrice <= 0
  ) {
    return res.status(400).json({
      error: "Bitte Event/Titel, Stadt, Datum, Dauer und Preis angeben.",
    });
  }

  const initialStatus = assignedWaiterId ? "booked" : "open";

  const stmt = db.prepare(`
    INSERT INTO bookings (
      customer_id, waiter_id, event_id, title, description, city,
      category, date, start_time, duration_hours, offered_price, status
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    req.user.id,
    assignedWaiterId,
    linkedEvent ? linkedEvent.id : null,
    finalTitle,
    finalDescription,
    finalCity,
    finalCategory,
    finalDate,
    finalStartTime,
    finalDuration,
    finalPrice,
    initialStatus,
  );

  const createdBooking = db
    .prepare(
      `
      SELECT
        b.*,
        c.name AS customer_name,
        w.name AS waiter_name,
        w.rating AS liner_rating,
        w.verified AS liner_verified,
        w.avatar_theme AS liner_avatar,
        e.artist AS event_artist,
        e.venue AS event_venue,
        e.event_date AS event_date
      FROM bookings b
      JOIN users c ON b.customer_id = c.id
      LEFT JOIN users w ON b.waiter_id = w.id
      LEFT JOIN events e ON b.event_id = e.id
      WHERE b.id = ?
    `,
    )
    .get(Number(result.lastInsertRowid));

  res.status(201).json(createdBooking);
}

/**
 * Aktualisiert einen Auftrag (z. B. als Liner annehmen, Status ändern oder Details bearbeiten).
 * @param {import('express').Request} req - Enthält :id und zu ändernde Felder (status, title, etc.).
 * @param {import('express').Response} res - Sendet den aktualisierten Auftrag.
 * @returns {void}
 */
function updateBooking(req, res) {
  const booking = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(req.params.id);

  if (!booking) {
    return res.status(404).json({ error: "Auftrag nicht gefunden." });
  }

  const {
    title,
    description,
    city,
    category,
    date,
    duration_hours,
    offered_price,
    status,
    accept_job,
  } = req.body;

  // Wenn ein Liner den Auftrag übernimmt ("accept_job: true"), wird er als waiter_id eingetragen
  let updatedWaiterId = booking.waiter_id;
  let updatedStatus = status || booking.status;

  if (accept_job === true) {
    if (booking.customer_id === req.user.id) {
      return res.status(400).json({
        error: "Du kannst deinen eigenen Auftrag nicht selbst annehmen.",
      });
    }
    updatedWaiterId = req.user.id;
    updatedStatus = "booked";
  }

  const stmt = db.prepare(`
    UPDATE bookings
    SET title = ?, description = ?, city = ?, category = ?, date = ?,
        duration_hours = ?, offered_price = ?, status = ?, waiter_id = ?
    WHERE id = ?
  `);

  stmt.run(
    title || booking.title,
    description || booking.description,
    city || booking.city,
    category || booking.category,
    date || booking.date,
    duration_hours ? Number(duration_hours) : booking.duration_hours,
    offered_price ? Number(offered_price) : booking.offered_price,
    updatedStatus,
    updatedWaiterId,
    booking.id,
  );

  const updatedBooking = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(booking.id);
  res.status(200).json(updatedBooking);
}

/**
 * Löscht einen bestehenden Auftrag (nur durch den Ersteller erlaubt).
 * @param {import('express').Request} req - Enthält :id als URL-Parameter.
 * @param {import('express').Response} res - Bestätigungsmeldung oder Fehlercode.
 * @returns {void}
 */
function deleteBooking(req, res) {
  const booking = db
    .prepare("SELECT * FROM bookings WHERE id = ?")
    .get(req.params.id);

  if (!booking) {
    return res.status(404).json({ error: "Auftrag nicht gefunden." });
  }

  if (booking.customer_id !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Du darfst nur deine eigenen Aufträge löschen." });
  }

  db.prepare("DELETE FROM bookings WHERE id = ?").run(booking.id);
  res.status(200).json({ message: "Auftrag erfolgreich gelöscht." });
}

/**
 * Ruft Aufträge mit Filter (city, category, status, maxPrice, customer_id, waiter_id, userId) und Pagination ab.
 * @param {import('express').Request} req - Query-Parameter und Pagination.
 * @param {import('express').Response} res - Gefilterte Aufträge inkl. Pagination-Metadaten.
 * @returns {void}
 */
function getAllBookings(req, res) {
  try {
    const { city, category, status, maxPrice, customer_id, waiter_id, userId } =
      req.query;
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.max(1, parseInt(req.query.limit, 10) || 6);
    const offset = (page - 1) * limit;

    const conditions = [];
    const params = [];

    if (city) {
      conditions.push("LOWER(b.city) = LOWER(?)");
      params.push(city);
    }

    if (category) {
      conditions.push("LOWER(b.category) = LOWER(?)");
      params.push(category);
    }

    if (status) {
      conditions.push("LOWER(b.status) = LOWER(?)");
      params.push(status);
    }

    if (maxPrice) {
      conditions.push("b.offered_price <= ?");
      params.push(Number(maxPrice));
    }

    if (customer_id) {
      conditions.push("b.customer_id = ?");
      params.push(Number(customer_id));
    }

    if (waiter_id) {
      conditions.push("b.waiter_id = ?");
      params.push(Number(waiter_id));
    }

    if (userId) {
      conditions.push("(b.customer_id = ? OR b.waiter_id = ?)");
      params.push(Number(userId), Number(userId));
    }

    let whereClause = "";
    if (conditions.length > 0) {
      whereClause = "WHERE " + conditions.join(" AND ");
    }

    const countQuery = `SELECT COUNT(*) AS total FROM bookings b ${whereClause}`;
    const totalItems = db.prepare(countQuery).get(...params).total;
    const totalPages = Math.ceil(totalItems / limit);

    const dataQuery = `
      SELECT
        b.*,
        c.name AS customer_name,
        w.name AS waiter_name,
        w.rating AS liner_rating,
        w.verified AS liner_verified,
        e.artist AS event_artist,
        e.venue AS event_venue,
        e.event_date AS event_date
      FROM bookings b
      JOIN users c ON b.customer_id = c.id
      LEFT JOIN users w ON b.waiter_id = w.id
      LEFT JOIN events e ON b.event_id = e.id
      ${whereClause}
      ORDER BY b.id DESC
      LIMIT ? OFFSET ?
    `;

    const bookings = db.prepare(dataQuery).all(...params, limit, offset);

    res.status(200).json({
      data: bookings,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
      },
    });
  } catch (err) {
    console.error("Fehler in getAllBookings:", err);
    res.status(500).json({ error: err.message || "Interner Serverfehler" });
  }
}

// ============================================================================
// 3. BEWERTUNGEN / REVIEWS (4 Endpoints)
// ============================================================================

/**
 * Ruft alle Bewertungen ab, die ein bestimmter Nutzer erhalten hat.
 * @param {import('express').Request} req - Enthält :id des bewerteten Nutzers.
 * @param {import('express').Response} res - Liste der Bewertungen inkl. Verfassername.
 * @returns {void}
 */
function getReviewsForUser(req, res) {
  const reviews = db
    .prepare(
      `
    SELECT
      r.*,
      u.name AS reviewer_name,
      u.initials AS reviewer_initials
    FROM reviews r
    JOIN users u ON r.reviewer_id = u.id
    WHERE r.reviewee_id = ?
    ORDER BY r.created_at DESC
  `,
    )
    .all(req.params.id);

  res.status(200).json(reviews);
}

/**
 * Erstellt eine neue Bewertung und aktualisiert den Bewertungsdurchschnitt des Nutzers.
 * @param {import('express').Request} req - Enthält booking_id, reviewee_id, rating, comment.
 * @param {import('express').Response} res - Sendet die neu erstellte Bewertung.
 * @returns {void}
 */
function createReview(req, res) {
  const { booking_id, reviewee_id, rating, comment } = req.body;

  if (!booking_id || !reviewee_id || !rating || !comment) {
    return res
      .status(400)
      .json({ error: "Alle Bewertungsfelder sind erforderlich." });
  }

  const numericRating = Number(rating);
  if (numericRating < 1 || numericRating > 5) {
    return res
      .status(400)
      .json({ error: "Die Bewertung muss zwischen 1 und 5 Sternen liegen." });
  }

  const stmt = db.prepare(`
    INSERT INTO reviews (booking_id, reviewer_id, reviewee_id, rating, comment)
    VALUES (?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    Number(booking_id),
    req.user.id,
    Number(reviewee_id),
    numericRating,
    comment.trim(),
  );

  // Durchschnittsbewertung des bewerteten Nutzers neu berechnen
  const avgData = db
    .prepare(
      "SELECT AVG(rating) AS avgRating FROM reviews WHERE reviewee_id = ?",
    )
    .get(Number(reviewee_id));
  if (avgData && avgData.avgRating !== null) {
    const roundedRating = Math.round(avgData.avgRating * 10) / 10;
    db.prepare("UPDATE users SET rating = ? WHERE id = ?").run(
      roundedRating,
      Number(reviewee_id),
    );
  }

  const createdReview = db
    .prepare("SELECT * FROM reviews WHERE id = ?")
    .get(Number(result.lastInsertRowid));
  res.status(201).json(createdReview);
}

/**
 * Berechnet die Durchschnittsbewertung eines Nutzers neu und speichert sie.
 */
function recalculateUserRating(userId) {
  const avgData = db
    .prepare(
      "SELECT AVG(rating) AS avgRating FROM reviews WHERE reviewee_id = ?",
    )
    .get(userId);

  const newRating =
    avgData && avgData.avgRating !== null
      ? Math.round(avgData.avgRating * 10) / 10
      : 0;

  db.prepare("UPDATE users SET rating = ? WHERE id = ?").run(newRating, userId);
}

/**
 * Aktualisiert eine bestehende Bewertung (nur durch den Verfasser erlaubt).
 * @param {import('express').Request} req - Enthält :id sowie rating und/oder comment.
 * @param {import('express').Response} res - Sendet die aktualisierte Bewertung.
 */
function updateReview(req, res) {
  const reviewId = Number(req.params.id);

  const review = db.prepare("SELECT * FROM reviews WHERE id = ?").get(reviewId);
  if (!review) {
    return res.status(404).json({ error: "Bewertung nicht gefunden." });
  }

  if (review.reviewer_id !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Du darfst nur deine eigenen Bewertungen bearbeiten." });
  }

  const { rating, comment } = req.body;
  const updatedRating = rating !== undefined ? Number(rating) : review.rating;

  if (updatedRating < 1 || updatedRating > 5) {
    return res
      .status(400)
      .json({ error: "Die Bewertung muss zwischen 1 und 5 Sternen liegen." });
  }

  const updatedComment =
    comment !== undefined ? comment.trim() : review.comment;

  db.prepare("UPDATE reviews SET rating = ?, comment = ? WHERE id = ?").run(
    updatedRating,
    updatedComment,
    reviewId,
  );

  recalculateUserRating(review.reviewee_id);

  const updatedReview = db
    .prepare("SELECT * FROM reviews WHERE id = ?")
    .get(reviewId);
  res.status(200).json(updatedReview);
}

/**
 * Löscht eine bestehende Bewertung (nur durch den Verfasser erlaubt).
 * @param {import('express').Request} req - Enthält :id als URL-Parameter.
 * @param {import('express').Response} res - Bestätigungsmeldung oder Fehlercode.
 */
function deleteReview(req, res) {
  const reviewId = Number(req.params.id);

  const review = db.prepare("SELECT * FROM reviews WHERE id = ?").get(reviewId);
  if (!review) {
    return res.status(404).json({ error: "Bewertung nicht gefunden." });
  }

  if (review.reviewer_id !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Du darfst nur deine eigenen Bewertungen löschen." });
  }

  db.prepare("DELETE FROM reviews WHERE id = ?").run(reviewId);
  recalculateUserRating(review.reviewee_id);

  res.status(200).json({ message: "Bewertung erfolgreich gelöscht." });
}

// ============================================================================
// 4. EVENTS Filter, Pagination, Data Fetching
// ============================================================================

/**
 * Formatiert ein ISO-Datum (YYYY-MM-DD) in ein kurzes deutsches Format (z. B. "12. Dez.").
 *
 * @param {string} isoDate - Das Datum als ISO-String.
 * @returns {string} Formatiertes Kurzdatum für die Kartenanzeige.
 */
function formatEventDate(isoDate) {
  if (!isoDate) return "Demnächst";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "short",
  });
}

/**
 * Ruft Events mit Pagination (page, limit) und 3 Filtern (city, genre, search) aus SQLite ab.
 *
 * @param {import('express').Request} req - Express Request-Objekt mit Query-Parametern.
 * @param {import('express').Response} res - Sendet paginierte Events inkl. Metadaten.
 * @returns {void}
 */
function getAllEvents(req, res) {
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 3));
  const offset = (page - 1) * limit;

  const { city, genre, search } = req.query;
  const conditions = [];
  const params = [];

  if (city) {
    conditions.push("LOWER(city) LIKE LOWER(?)");
    params.push(`%${String(city).trim()}%`);
  }

  if (genre) {
    conditions.push("LOWER(genre) LIKE LOWER(?)");
    params.push(`%${String(genre).trim()}%`);
  }

  if (search) {
    conditions.push(
      "(LOWER(artist) LIKE LOWER(?) OR LOWER(venue) LIKE LOWER(?))",
    );
    params.push(`%${String(search).trim()}%`, `%${String(search).trim()}%`);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const totalItems = db
    .prepare(`SELECT COUNT(*) AS total FROM events ${whereClause}`)
    .get(...params).total;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));

  const rows = db
    .prepare(
      `
    SELECT id, artist, venue, city, genre, event_date, theme
    FROM events
    ${whereClause}
    ORDER BY event_date ASC
    LIMIT ? OFFSET ?
  `,
    )
    .all(...params, limit, offset)
    .map((row) => ({
      ...row,
      dateLabel: formatEventDate(row.event_date),
    }));

  res.status(200).json({
    data: rows,
    pagination: {
      page,
      limit,
      totalItems,
      totalPages,
    },
  });
}

/**
 * Ruft ein einzelnes Event anhand seiner ID ab.
 *
 * @param {import('express').Request} req - Enthält :id als URL-Parameter.
 * @param {import('express').Response} res - Event-Objekt oder 404.
 * @returns {void}
 */
function getEventById(req, res) {
  const event = db
    .prepare(
      `
    SELECT id, artist, venue, city, genre, event_date, theme
    FROM events WHERE id = ?
  `,
    )
    .get(req.params.id);

  if (!event) {
    return res.status(404).json({ error: "Event nicht gefunden." });
  }

  res.status(200).json({
    ...event,
    dateLabel: formatEventDate(event.event_date),
  });
}
//Ruf alle Reviews ab, die in der Datenbank gespeichert sind
function getAllReviews(req, res) {
  const reviews = db
    .prepare(
      `
      SELECT
        r.id,
        r.rating,
        r.comment,
        u.name AS author,
        u.initials AS initials,
        b.city AS city,
        b.category AS category,
        b.title AS venue,
        rev.name AS liner
      FROM reviews r
      JOIN users u ON r.reviewer_id = u.id
      JOIN users rev ON r.reviewee_id = rev.id
      JOIN bookings b ON r.booking_id = b.id
      ORDER BY r.id ASC
    `,
    )
    .all();

  res.status(200).json(reviews);
}
// ============================================================================
// ROUTEN-REGISTRIERUNG
// ============================================================================

app.post("/api/auth/register", registerUser);
app.post("/api/auth/login", loginUser);
app.get("/api/users", getAllUsers);
app.get("/api/users/:id", getUserById);
app.put("/api/users/:id", requireBasicAuth, updateUser);
app.delete("/api/users/:id", requireBasicAuth, deleteUser);

app.get("/api/bookings", getAllBookings);
app.get("/api/bookings/:id", getBookingById);
app.post("/api/bookings", requireBasicAuth, createBooking);
app.put("/api/bookings/:id", requireBasicAuth, updateBooking);
app.delete("/api/bookings/:id", requireBasicAuth, deleteBooking);

app.get("/api/reviews", getAllReviews);
app.get("/api/users/:id/reviews", getReviewsForUser);
app.post("/api/reviews", requireBasicAuth, createReview);
app.put("/api/reviews/:id", requireBasicAuth, updateReview);
app.delete("/api/reviews/:id", requireBasicAuth, deleteReview);

app.get("/api/events", getAllEvents);
app.get("/api/events/:id", getEventById);

app.listen(PORT, () => {
  console.log(`ByeByeLine Backend läuft auf http://localhost:${PORT}`);
});
