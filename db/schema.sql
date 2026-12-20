-- Govi Moments template library (Cloudflare D1 / SQLite)
-- New templates, categories and tags are just rows: no app code changes.

CREATE TABLE IF NOT EXISTS categories (
  id        INTEGER PRIMARY KEY,
  slug      TEXT NOT NULL UNIQUE,
  name      TEXT NOT NULL,
  kind      TEXT NOT NULL CHECK (kind IN ('occasion','relationship','festival','style')),
  parent_id INTEGER REFERENCES categories(id),
  sort      INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS languages (
  code TEXT PRIMARY KEY,           -- en, te, hi ...
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS templates (
  id           INTEGER PRIMARY KEY,
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  description  TEXT,
  status       TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  tier         TEXT NOT NULL DEFAULT 'premium' CHECK (tier IN ('free','premium')),
  orientation  TEXT NOT NULL DEFAULT 'portrait' CHECK (orientation IN ('portrait','landscape','square')),
  formats      TEXT NOT NULL DEFAULT '["png"]',   -- JSON array: png, pdf, gif, mp4
  thumb_key    TEXT,                               -- R2 object key
  source_key   TEXT,                               -- R2 key of the editable design file
  slots        TEXT NOT NULL DEFAULT '[]',         -- JSON: editable fields (see types/template.ts)
  ai_preset    TEXT NOT NULL DEFAULT '{}',         -- JSON: defaults for the AI assistant
  search_text  TEXT NOT NULL DEFAULT '',           -- lowercase title + tags, for natural-language search
  popularity   INTEGER NOT NULL DEFAULT 0,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  published_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_templates_status ON templates(status, published_at);
CREATE INDEX IF NOT EXISTS idx_templates_pop    ON templates(status, popularity);

CREATE TABLE IF NOT EXISTS template_categories (
  template_id INTEGER NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (template_id, category_id)
);

CREATE TABLE IF NOT EXISTS template_languages (
  template_id INTEGER NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  lang        TEXT NOT NULL REFERENCES languages(code),
  PRIMARY KEY (template_id, lang)
);

CREATE TABLE IF NOT EXISTS tags (
  id   INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE
);
CREATE TABLE IF NOT EXISTS template_tags (
  template_id INTEGER NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  tag_id      INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (template_id, tag_id)
);

CREATE TABLE IF NOT EXISTS favourites (
  user_id     TEXT NOT NULL,
  template_id INTEGER NOT NULL REFERENCES templates(id) ON DELETE CASCADE,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (user_id, template_id)
);

-- The homepage count must always be this query, never a typed number:
--   SELECT COUNT(*) AS n FROM templates WHERE status = 'published';
