export const up = (pgm) => {
  pgm.sql(`
    CREATE TABLE IF NOT EXISTS files (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      original_name TEXT,
      stored_name TEXT,
      local_path TEXT,
      size_bytes BIGINT,
      mime_type TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
  `);
};

export const down = (pgm) => {
  pgm.sql(`
    DROP TABLE IF EXISTS files;
  `);
};