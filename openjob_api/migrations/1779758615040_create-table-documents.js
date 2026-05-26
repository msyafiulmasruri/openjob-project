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
  pgm.createTable('documents', {
    id: { type: 'VARCHAR(16)', primaryKey: true, notNull: true },
    user_id: {
      type: 'VARCHAR(16)',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE',
    },
    name: { type: 'VARCHAR(255)', notNull: true },
    file_path: { type: 'TEXT', notNull: true },
    file_type: { type: 'VARCHAR(100)', notNull: true },
    filename: { type: 'VARCHAR(255)', notNull: false },
    file_size: { type: 'INTEGER', notNull: false },
    created_at: { type: 'TIMESTAMPTZ', notNull: true },
    updated_at: { type: 'TIMESTAMPTZ', notNull: true },
  });

  pgm.createIndex('documents', 'user_id');
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('documents');
};
