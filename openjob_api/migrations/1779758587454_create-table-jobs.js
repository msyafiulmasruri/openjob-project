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
  pgm.createType('job_type', [
    'full-time',
    'part-time',
    'contract',
    'internship',
    'remote',
  ]);
  pgm.createType('exp_level', ['junior', 'mid', 'senior', 'lead', 'manager']);
  pgm.createType('location_type', ['onsite', 'remote', 'hybrid']);
  pgm.createType('job_status', ['open', 'closed', 'draft']);

  pgm.createTable('jobs', {
    id: { type: 'VARCHAR(16)', primaryKey: true, notNull: true },
    title: { type: 'VARCHAR(100)', notNull: true },
    description: { type: 'TEXT', notNull: true },
    requirements: { type: 'TEXT' },
    job_type: { type: 'job_type' },
    experience_level: { type: 'exp_level' },
    location_type: { type: 'location_type' },
    location_city: { type: 'VARCHAR(100)' },
    salary_min: { type: 'INTEGER' },
    salary_max: { type: 'INTEGER' },
    is_salary_visible: { type: 'BOOLEAN', default: false },
    status: { type: 'job_status', notNull: true, default: 'open' },
    company_id: {
      type: 'VARCHAR(16)',
      notNull: true,
      references: 'companies(id)',
      onDelete: 'CASCADE',
    },
    category_id: {
      type: 'VARCHAR(16)',
      references: 'categories(id)',
      onDelete: 'SET NULL',
    },
    owner_id: {
      type: 'VARCHAR(16)',
      notNull: true,
      references: 'users(id)',
      onDelete: 'CASCADE',
    },
    created_at: { type: 'TIMESTAMPTZ', notNull: true },
    updated_at: { type: 'TIMESTAMPTZ', notNull: true },
  });

  pgm.createIndex('jobs', 'company_id');
  pgm.createIndex('jobs', 'category_id');
  pgm.createIndex('jobs', 'owner_id');
  pgm.createIndex('jobs', 'title');
  pgm.createIndex('jobs', 'status');
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
  pgm.dropTable('jobs');
  pgm.dropType('job_status');
  pgm.dropType('location_type');
  pgm.dropType('exp_level');
  pgm.dropType('job_type');
};
