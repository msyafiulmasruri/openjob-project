/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
  pgm.createTable('companies', {
    id: { type: 'VARCHAR(16)', primaryKey: true, notNull: true },
    name: { type: 'VARCHAR(100)', notNull: true },
    description: { type: 'TEXT' },
    location: { type: 'VARCHAR(100)' },
    website: { type: 'VARCHAR(255)' },
    owner_id: {
      type: 'VARCHAR(16)',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE',
    },
    created_at: { type: 'TIMESTAMPTZ', notNull: true },
    updated_at: { type: 'TIMESTAMPTZ', notNull: true },
  });

  pgm.createIndex('companies', 'owner_id');
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('companies');
};
