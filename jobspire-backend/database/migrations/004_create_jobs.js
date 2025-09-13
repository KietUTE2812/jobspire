exports.up = function(knex) {
  return knex.schema.createTable('jobs', function(table) {
    table.string('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
    
    // Basic job info
    table.string('title').notNullable()
    table.string('company').notNullable()
    table.string('location').notNullable()
    table.text('description').notNullable()
    table.text('requirements').notNullable()
    table.text('benefits')
    
    // Job details
    table.integer('salary_min')
    table.integer('salary_max')
    table.string('currency').defaultTo('VND')
    table.enum('work_type', ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'FREELANCE', 'REMOTE', 'HYBRID']).defaultTo('FULL_TIME')
    table.enum('experience_level', ['INTERN', 'JUNIOR', 'MIDDLE', 'SENIOR', 'LEAD', 'MANAGER', 'DIRECTOR']).defaultTo('JUNIOR')
    
    // Source information
    table.string('source_url').notNullable()
    table.string('source_platform').notNullable() // TopCV, VietnamWorks, etc.
    table.string('external_id') // ID from source platform
    
    // Job categorization
    table.string('category')
    table.specificType('tags', 'text[]')
    table.specificType('skills', 'text[]')
    
    // AI processing
    table.boolean('is_processed').defaultTo(false)
    table.text('embedding') // Vector embedding for AI matching
    
    // Status
    table.boolean('is_active').defaultTo(true)
    table.timestamp('published_at')
    table.timestamp('expires_at')
    
    table.timestamps(true, true)
    
    // Indexes
    table.index(['company'])
    table.index(['location'])
    table.index(['work_type'])
    table.index(['experience_level'])
    table.index(['source_platform'])
    table.index(['is_active'])
    table.index(['published_at'])
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('jobs')
}
