export const up = (pgm) => {
  pgm.sql(`
    CREATE TABLE demo_table (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      age INT NOT NULL
    );
  `);
};

export const down = (pgm) => {
  pgm.sql(`
    DROP TABLE demo_table;
  `);
};