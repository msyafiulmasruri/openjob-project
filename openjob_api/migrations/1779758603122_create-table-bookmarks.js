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
  pgm.createTable('bookmarks', {
    id: { type: 'VARCHAR(16)', primaryKey: true, notNull: true },
    job_id: {
      type: 'VARCHAR(16)',
      notNull: true,
      references: 'jobs(id)',
      onDelete: 'CASCADE',
    },
    user_id: {
      type: 'VARCHAR(16)',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE',
    },
    created_at: { type: 'TIMESTAMPTZ', notNull: true },
  });

  pgm.addConstraint(
    'bookmarks',
    'uq_bookmarks_job_user',
    'UNIQUE(job_id, user_id)',
  );
  pgm.createIndex('bookmarks', 'user_id');
  pgm.createIndex('bookmarks', 'job_id');
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('bookmarks');
};
