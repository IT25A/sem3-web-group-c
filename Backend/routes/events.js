const express = require("express");
const db = require("../db");

const router = express.Router();
const THEMES = ["green", "purple", "peach"];

const TRACKED_ARTISTS = [
  { name: "Julian Brown", genre: "Pop / R&B" },
  { name: "Nina Chuba", genre: "Pop" },
  { name: "Apache 207", genre: "Hip-Hop" },
  { name: "Deichkind", genre: "Electronic / Hip-Hop" },
  { name: "Cro", genre: "Pop / Rap" },
  { name: "Kontra K", genre: "Hip-Hop" },
];

/**
 * Formatiert ein ISO-Datum (YYYY-MM-DD) in ein kurzes deutsches Format (z. B. "19. Nov.").
 *
 * @param {string} isoDate - Das Datum im ISO-Format.
 * @returns {string} Formatiertes Kurzdatum für die UI-Anzeige.
 */
function formatShortDate(isoDate) {
  if (!isoDate) return "Demnächst";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "short",
  });
}

/**
 * Legt Beispiel-Konzerte in SQLite an, falls Bandsintown aktuell keine
 * zukünftigen Termine für die verfolgten Künstler zurückliefert.
 *
 * @returns {number} Anzahl der eingefügten Fallback-Events.
 */
function seedFallbackEvents() {
  const fallbackData = [
    {
      id: "bit-seed-1",
      provider: "BANDSINTOWN",
      artist: "The Weeknd",
      venue: "OLYMPIASTADION BERLIN",
      city: "Berlin",
      genre: "Pop / R&B",
      event_date: "2026-12-12",
      theme: "green",
    },
    {
      id: "bit-seed-2",
      provider: "BANDSINTOWN",
      artist: "Nina Chuba",
      venue: "BARCLAYS ARENA",
      city: "Hamburg",
      genre: "Pop",
      event_date: "2026-12-15",
      theme: "purple",
    },
    {
      id: "bit-seed-3",
      provider: "BANDSINTOWN",
      artist: "Apache 207",
      venue: "LANXESS ARENA",
      city: "Köln",
      genre: "Hip-Hop",
      event_date: "2026-12-18",
      theme: "peach",
    },
    {
      id: "bit-seed-4",
      provider: "BANDSINTOWN",
      artist: "Deichkind",
      venue: "MAX-SCHMELING-HALLE",
      city: "Berlin",
      genre: "Electronic / Hip-Hop",
      event_date: "2026-12-21",
      theme: "green",
    },
  ];

  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO events (id, provider, artist, venue, city, genre, event_date, theme)
    VALUES (@id, @provider, @artist, @venue, @city, @genre, @event_date, @theme)
  `);

  const insertMany = db.transaction((items) => {
    items.forEach((item) => insertStmt.run(item));
  });

  insertMany(fallbackData);
  return fallbackData.length;
}

/**
 * Ruft Konzerte für die hinterlegten Künstler von Bandsintown ab
 * und speichert sie in der SQLite-Datenbank.
 *
 * @param {string} [appId] - Kennung für die Bandsintown-Schnittstelle.
 * @returns {Promise<number>} Anzahl der gespeicherten bzw. aktualisierten Events.
 */
async function syncEventsFromBandsintown(
  appId = process.env.BANDSINTOWN_APP_ID || "queueup-hwr-app",
) {
  const upsertStmt = db.prepare(`
    INSERT INTO events (id, provider, artist, venue, city, genre, event_date, theme)
    VALUES (@id, @provider, @artist, @venue, @city, @genre, @event_date, @theme)
    ON CONFLICT(id) DO UPDATE SET
      artist = excluded.artist,
      venue = excluded.venue,
      city = excluded.city,
      genre = excluded.genre,
      event_date = excluded.event_date
  `);

  let savedCount = 0;

  for (const entry of TRACKED_ARTISTS) {
    try {
      const url = `https://rest.bandsintown.com/artists/${encodeURIComponent(
        entry.name,
      )}/events/?app_id=${encodeURIComponent(appId)}`;

      const response = await fetch(url);
      if (!response.ok) continue;

      const shows = await response.json();
      if (!Array.isArray(shows)) continue;

      for (const show of shows.slice(0, 5)) {
        const venueObj = show.venue || {};
        upsertStmt.run({
          id: `bit-${show.id}`,
          provider: "BANDSINTOWN",
          artist: show.lineup?.[0] || entry.name,
          venue: (venueObj.name || "Live Venue").toUpperCase(),
          city: venueObj.city || "Deutschland",
          genre: entry.genre,
          event_date: show.datetime ? show.datetime.slice(0, 10) : "2026-12-31",
          theme: THEMES[savedCount % THEMES.length],
        });
        savedCount += 1;
      }
    } catch (err) {
      console.warn(
        `Bandsintown-Abruf für ${entry.name} übersprungen:`,
        err.message,
      );
    }
  }

  const { total } = db.prepare("SELECT COUNT(*) AS total FROM events").get();
  if (total === 0) {
    return seedFallbackEvents();
  }

  return savedCount;
}

/**
 * GET /api/events
 * Liefert eine paginierte und nach bis zu 3 Eigenschaften (city, genre, search)
 * gefilterte Liste von Konzerten aus SQLite.
 *
 * @param {import('express').Request} req - Express Request-Objekt.
 * @param {import('express').Response} res - Express Response-Objekt.
 * @returns {Promise<void>}
 */
async function getAllEvents(req, res) {
  try {
    const { total } = db.prepare("SELECT COUNT(*) AS total FROM events").get();
    if (total === 0) {
      await syncEventsFromBandsintown();
    }

    const page = Math.max(1, parseInt(String(req.query.page || "1"), 10));
    const limit = Math.min(
      50,
      Math.max(1, parseInt(String(req.query.limit || "3"), 10)),
    );
    const offset = (page - 1) * limit;

    // 3 Filter-Eigenschaften: city, genre, search
    const { city, genre, search } = req.query;
    const conditions = [];
    const params = {};

    if (typeof city === "string" && city.trim() !== "") {
      conditions.push("LOWER(city) LIKE LOWER(@city)");
      params.city = `%${city.trim()}%`;
    }

    if (typeof genre === "string" && genre.trim() !== "") {
      conditions.push("LOWER(genre) LIKE LOWER(@genre)");
      params.genre = `%${genre.trim()}%`;
    }

    if (typeof search === "string" && search.trim() !== "") {
      conditions.push(
        "(LOWER(artist) LIKE LOWER(@search) OR LOWER(venue) LIKE LOWER(@search))",
      );
      params.search = `%${search.trim()}%`;
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

    const totalItems = db
      .prepare(`SELECT COUNT(*) AS count FROM events ${whereClause}`)
      .get(params).count;

    const totalPages = Math.max(1, Math.ceil(totalItems / limit));

    const rows = db
      .prepare(
        `
        SELECT id, provider, artist, venue, city, genre, event_date AS eventDate, theme
        FROM events
        ${whereClause}
        ORDER BY event_date ASC
        LIMIT @limit OFFSET @offset
      `,
      )
      .all({ ...params, limit, offset })
      .map((row) => ({
        ...row,
        dateLabel: formatShortDate(row.eventDate),
      }));

    return res.status(200).json({
      data: rows,
      pagination: {
        page,
        limit,
        totalItems,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error("Fehler in GET /api/events:", error);
    return res
      .status(500)
      .json({ message: "Konzerte konnten nicht geladen werden." });
  }
}

/**
 * GET /api/events/:id
 * Liefert ein einzelnes Event anhand seiner ID.
 *
 * @param {import('express').Request} req - Express Request-Objekt.
 * @param {import('express').Response} res - Express Response-Objekt.
 * @returns {void}
 */
function getEventById(req, res) {
  const { id } = req.params;
  const event = db
    .prepare(
      "SELECT id, provider, artist, venue, city, genre, event_date AS eventDate, theme FROM events WHERE id = ?",
    )
    .get(id);

  if (!event) {
    return res.status(404).json({ message: `Event '${id}' nicht gefunden.` });
  }

  return res.status(200).json({
    ...event,
    dateLabel: formatShortDate(event.eventDate),
  });
}

/**
 * POST /api/events/sync
 * Aktualisiert die Events über die Bandsintown-API.
 *
 * @param {import('express').Request} req - Express Request-Objekt.
 * @param {import('express').Response} res - Express Response-Objekt.
 * @returns {Promise<void>}
 */
async function triggerBandsintownSync(req, res) {
  try {
    const count = await syncEventsFromBandsintown();
    return res.status(200).json({
      message: `${count} Events über Bandsintown aktualisiert.`,
      count,
    });
  } catch (error) {
    console.error("Fehler bei POST /api/events/sync:", error);
    return res.status(500).json({ message: "Synchronisation fehlgeschlagen." });
  }
}

router.get("/", getAllEvents);
router.get("/:id", getEventById);
router.post("/sync", triggerBandsintownSync);

module.exports = router;
