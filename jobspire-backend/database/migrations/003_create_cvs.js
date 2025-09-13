exports.up = function(knex) {
  return knex.schema.createTable('cvs', function(table) {
    table.string('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
    table.string('user_id').references('id').inTable('users').onDelete('CASCADE')
    
    table.string('title').notNullable()
    table.string('file_name').notNullable()
    table.string('file_path').notNullable()
    table.integer('file_size').notNullable()
    table.string('mime_type').notNullable()
    
    // AI extracted data
    table.jsonb('extracted_data')
    
    // Parsed CV content
    table.jsonb('personal_info')
    table.jsonb('experience')
    table.jsonb('education')
    table.specificType('skills', 'text[]')
    table.specificType('languages', 'text[]')
    table.jsonb('certifications')
    
    table.boolean('is_default').defaultTo(false)
    table.boolean('is_active').defaultTo(true)
    table.timestamps(true, true)
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('cvs')
}
