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
  pgm.createType('application_status', [
    'pending',
    'reviewing',
    'accepted',
    'rejected',
  ]);

  pgm.createTable('applications', {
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
    cover_letter: { type: 'TEXT' },
    status: { type: 'application_status', notNull: true, default: 'pending' },
    created_at: { type: 'TIMESTAMPTZ', notNull: true },
    updated_at: { type: 'TIMESTAMPTZ', notNull: true },
  });

  pgm.addConstraint(
    'applications',
    'uq_applications_job_user',
    'UNIQUE(job_id, user_id)',
  );
  pgm.createIndex('applications', 'user_id');
  pgm.createIndex('applications', 'job_id');
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('applications');
  pgm.dropType('application_status');
};
