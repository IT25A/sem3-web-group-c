PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS liner_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  initials TEXT NOT NULL,
  avatar_theme TEXT NOT NULL DEFAULT 'as',
  name TEXT NOT NULL,
  verified INTEGER NOT NULL DEFAULT 1,
  city TEXT NOT NULL,
  rating REAL NOT NULL DEFAULT 5.0,
  bio TEXT NOT NULL,
  jobs_count INTEGER NOT NULL DEFAULT 0,
  hourly_rate REAL NOT NULL
);

INSERT INTO liner_reviews (
  initials,
  avatar_theme,
  name,
  verified,
  city,
  rating,
  bio,
  jobs_count,
  hourly_rate
)
VALUES
  ('AS', 'as', 'Aylin S.', 1, 'Köln', 5.0, 'Ruhig, organisiert und mit Powerbank, Decke und guter Laune für lange Warteschlangen gerüstet.', 76, 19.00),
  ('MK', 'mk', 'Mila K.', 1, 'Berlin', 4.9, 'Konzertfan, immer pünktlich. Hält dich per Live-Update auf dem Laufenden.', 28, 18.00),
  ('JR', 'jr', 'Jonas R.', 1, 'Hamburg', 4.0, 'Festival-erfahren und zuverlässig. Kennt die großen Venues im Norden wie seine Westentasche.', 94, 17.00);