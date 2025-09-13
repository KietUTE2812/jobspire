const BaseModel = require('./BaseModel')
const bcrypt = require('bcryptjs')

class User extends BaseModel {
  constructor() {
    super('users')
  }

  // Find user by email
  async findByEmail(email) {
    return await this.findOne({ email })
  }

  // Create user with hashed password
  async createUser(userData) {
    const { password, ...otherData } = userData
    
    // Hash password
    const saltRounds = 12
    const hashedPassword = await bcrypt.hash(password, saltRounds)
    
    return await this.create({
      ...otherData,
      password: hashedPassword
    })
  }

  // Verify password
  async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword)
  }

  // Update user password
  async updatePassword(userId, newPassword) {
    const saltRounds = 12
    const hashedPassword = await bcrypt.hash(newPassword, saltRounds)
    
    return await this.updateById(userId, { password: hashedPassword })
  }

  // Get user with profile
  async findWithProfile(userId) {
    const result = await this.db('users')
      .leftJoin('user_profiles', 'users.id', 'user_profiles.user_id')
      .select(
        'users.*',
        'user_profiles.date_of_birth',
        'user_profiles.location',
        'user_profiles.website',
        'user_profiles.linkedin',
        'user_profiles.github',
        'user_profiles.current_title',
        'user_profiles.experience_level',
        'user_profiles.expected_salary',
        'user_profiles.preferred_location',
        'user_profiles.work_type',
        'user_profiles.bio',
        'user_profiles.skills'
      )
      .where('users.id', userId)
      .first()
    
    return result || null
  }

  // Get user's CVs
  async getUserCVs(userId) {
    return await this.db('cvs')
      .where('user_id', userId)
      .where('is_active', true)
      .orderBy('created_at', 'desc')
  }

  // Get user's job applications with job details
  async getUserApplications(userId, filters = {}) {
    let query = this.db('job_applications')
      .join('jobs', 'job_applications.job_id', 'jobs.id')
      .join('cvs', 'job_applications.cv_id', 'cvs.id')
      .select(
        'job_applications.*',
        'jobs.title as job_title',
        'jobs.company',
        'jobs.location as job_location',
        'jobs.salary_min',
        'jobs.salary_max',
        'jobs.work_type',
        'cvs.title as cv_title'
      )
      .where('job_applications.user_id', userId)
    
    // Apply status filter
    if (filters.status) {
      query = query.where('job_applications.status', filters.status)
    }
    
    return await query.orderBy('job_applications.created_at', 'desc')
  }

  // Deactivate user account
  async deactivateUser(userId) {
    return await this.updateById(userId, { is_active: false })
  }

  // Activate user account
  async activateUser(userId) {
    return await this.updateById(userId, { is_active: true })
  }

  // Check if email is already taken
  async isEmailTaken(email, excludeUserId = null) {
    let query = this.db(this.tableName).where('email', email)
    
    if (excludeUserId) {
      query = query.whereNot('id', excludeUserId)
    }
    
    const count = await query.count('* as count').first()
    return parseInt(count.count) > 0
  }

  // Get user statistics
  async getUserStats(userId) {
    const [applications, cvs] = await Promise.all([
      this.db('job_applications').where('user_id', userId).count('* as count').first(),
      this.db('cvs').where('user_id', userId).where('is_active', true).count('* as count').first()
    ])

    const applicationsByStatus = await this.db('job_applications')
      .select('status')
      .count('* as count')
      .where('user_id', userId)
      .groupBy('status')

    return {
      total_applications: parseInt(applications.count),
      total_cvs: parseInt(cvs.count),
      applications_by_status: applicationsByStatus.reduce((acc, item) => {
        acc[item.status] = parseInt(item.count)
        return acc
      }, {})
    }
  }
}

module.exports = User
