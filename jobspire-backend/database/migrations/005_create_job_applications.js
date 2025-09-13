exports.up = function(knex) {
  return knex.schema.createTable('job_applications', function(table) {
    table.string('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
    table.string('user_id').references('id').inTable('users').onDelete('CASCADE')
    table.string('job_id').references('id').inTable('jobs').onDelete('CASCADE')
    table.string('cv_id').references('id').inTable('cvs')
    
    table.enum('status', [
      'SAVED', 'APPLIED', 'REVIEWING', 'INTERVIEW_SCHEDULED', 
      'INTERVIEWED', 'OFFER_RECEIVED', 'ACCEPTED', 'REJECTED', 'WITHDRAWN'
    ]).defaultTo('SAVED')
    table.text('notes')
    
    // Application timeline
    table.timestamp('applied_at')
    table.timestamp('responded_at')
    table.timestamp('interview_at')
    
    // AI compatibility analysis
    table.integer('compatibility_score')
    table.jsonb('match_analysis')
    
    table.timestamps(true, true)
    
    // Unique constraint
    table.unique(['user_id', 'job_id'])
    
    // Indexes
    table.index(['user_id'])
    table.index(['job_id'])
    table.index(['status'])
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('job_applications')
}
