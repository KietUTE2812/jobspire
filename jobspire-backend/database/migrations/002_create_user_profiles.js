exports.up = function(knex) {
  return knex.schema.createTable('user_profiles', function(table) {
    table.string('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
    table.string('user_id').references('id').inTable('users').onDelete('CASCADE').unique()
    
    // Personal info
    table.date('date_of_birth')
    table.string('location')
    table.string('website')
    table.string('linkedin')
    table.string('github')
    
    // Career info
    table.string('current_title')
    table.enum('experience_level', ['INTERN', 'JUNIOR', 'MIDDLE', 'SENIOR', 'LEAD', 'MANAGER', 'DIRECTOR']).defaultTo('JUNIOR')
    table.integer('expected_salary')
    table.string('preferred_location')
    table.enum('work_type', ['FULL_TIME', 'PART_TIME', 'CONTRACT', 'FREELANCE', 'REMOTE', 'HYBRID']).defaultTo('FULL_TIME')
    
    // Skills and bio
    table.text('bio')
    table.specificType('skills', 'text[]')
    
    table.timestamps(true, true)
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('user_profiles')
}
