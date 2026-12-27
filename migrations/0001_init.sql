-- Everything SideQuest stores (E29): a scrambled member id with daily token counts, and the shared pool's daily total.
-- No names, emails, GitHub tokens or profile text. Days are UTC dates, the clock Workers AI resets on (E17).
CREATE TABLE usage (
  member TEXT NOT NULL,
  day TEXT NOT NULL,
  tokens INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (member, day)
) WITHOUT ROWID;

CREATE TABLE pool (
  day TEXT PRIMARY KEY,
  neurons INTEGER NOT NULL DEFAULT 0
) WITHOUT ROWID;
