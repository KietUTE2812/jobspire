const { db } = require('../config/database')
const { v4: uuidv4 } = require('uuid')

class BaseModel {
  constructor(tableName) {
    this.tableName = tableName
    this.db = db
  }

  // Find all records with optional filters
  async findAll(filters = {}, options = {}) {
    let query = this.db(this.tableName)
    
    // Apply filters
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined) {
        query = query.where(key, filters[key])
      }
    })
    
    // Apply options (limit, offset, orderBy)
    if (options.limit) query = query.limit(options.limit)
    if (options.offset) query = query.offset(options.offset)
    if (options.orderBy) {
      const [column, direction = 'asc'] = options.orderBy.split(':')
      query = query.orderBy(column, direction)
    }
    
    return await query
  }

  // Find single record by ID
  async findById(id) {
    const result = await this.db(this.tableName).where('id', id).first()
    return result || null
  }

  // Find single record by filters
  async findOne(filters) {
    const result = await this.db(this.tableName).where(filters).first()
    return result || null
  }

  // Create new record
  async create(data) {
    const id = uuidv4()
    const now = new Date()
    
    const recordData = {
      id,
      ...data,
      created_at: now,
      updated_at: now
    }
    
    const [result] = await this.db(this.tableName).insert(recordData).returning('*')
    return result
  }

  // Update record by ID
  async updateById(id, data) {
    const updatedData = {
      ...data,
      updated_at: new Date()
    }
    
    const [result] = await this.db(this.tableName)
      .where('id', id)
      .update(updatedData)
      .returning('*')
    
    return result || null
  }

  // Delete record by ID
  async deleteById(id) {
    const deletedCount = await this.db(this.tableName).where('id', id).del()
    return deletedCount > 0
  }

  // Count records with filters
  async count(filters = {}) {
    let query = this.db(this.tableName)
    
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined) {
        query = query.where(key, filters[key])
      }
    })
    
    const result = await query.count('* as count').first()
    return parseInt(result.count)
  }

  // Check if record exists
  async exists(filters) {
    const count = await this.count(filters)
    return count > 0
  }

  // Batch insert
  async batchInsert(records) {
    const now = new Date()
    const recordsWithTimestamps = records.map(record => ({
      id: uuidv4(),
      ...record,
      created_at: now,
      updated_at: now
    }))
    
    return await this.db(this.tableName).insert(recordsWithTimestamps).returning('*')
  }

  // Raw query execution
  async raw(query, bindings = []) {
    return await this.db.raw(query, bindings)
  }

  // Start transaction
  async transaction(callback) {
    return await this.db.transaction(callback)
  }
}

module.exports = BaseModel
