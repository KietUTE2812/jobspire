exports.up = function(knex) {
  return knex.schema.createTable('users', function(table) {
    table.string('id').primary().defaultTo(knex.raw('gen_random_uuid()'))
    table.string('email').unique().notNullable()
    table.string('password').notNullable()
    table.string('first_name').notNullable()
    table.string('last_name').notNullable()
    table.string('phone')
    table.string('avatar')
    table.boolean('is_active').defaultTo(true)
    table.timestamps(true, true)
  })
}

exports.down = function(knex) {
  return knex.schema.dropTable('users')
}
