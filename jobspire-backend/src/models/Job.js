const BaseModel = require('./BaseModel')

class Job extends BaseModel {
  constructor() {
    super('jobs')
  }

  // Search jobs with filters
  async searchJobs(filters = {}, options = {}) {
    let query = this.db(this.tableName).where('is_active', true)

    // Text search in title, company, description
    if (filters.keyword) {
      query = query.where(function() {
        this.whereILike('title', `%${filters.keyword}%`)
          .orWhereILike('company', `%${filters.keyword}%`)
          .orWhereILike('description', `%${filters.keyword}%`)
      })
    }

    // Location filter
    if (filters.location) {
      query = query.whereILike('location', `%${filters.location}%`)
    }

    // Company filter
    if (filters.company) {
      query = query.whereILike('company', `%${filters.company}%`)
    }

    // Work type filter
    if (filters.work_type) {
      if (Array.isArray(filters.work_type)) {
        query = query.whereIn('work_type', filters.work_type)
      } else {
        query = query.where('work_type', filters.work_type)
      }
    }

    // Experience level filter
    if (filters.experience_level) {
      if (Array.isArray(filters.experience_level)) {
        query = query.whereIn('experience_level', filters.experience_level)
      } else {
        query = query.where('experience_level', filters.experience_level)
      }
    }

    // Salary range filter
    if (filters.salary_min) {
      query = query.where('salary_max', '>=', filters.salary_min)
    }
    if (filters.salary_max) {
      query = query.where('salary_min', '<=', filters.salary_max)
    }

    // Skills filter
    if (filters.skills && filters.skills.length > 0) {
      query = query.where(function() {
        filters.skills.forEach(skill => {
          this.orWhereRaw('? = ANY(skills)', [skill])
        })
      })
    }

    // Category filter
    if (filters.category) {
      query = query.where('category', filters.category)
    }

    // Source platform filter
    if (filters.source_platform) {
      query = query.where('source_platform', filters.source_platform)
    }

    // Date filters
    if (filters.published_after) {
      query = query.where('published_at', '>=', filters.published_after)
    }
    if (filters.published_before) {
      query = query.where('published_at', '<=', filters.published_before)
    }

    // Apply pagination and sorting
    const limit = options.limit || 20
    const offset = options.offset || 0
    const sortBy = options.sort_by || 'published_at'
    const sortOrder = options.sort_order || 'desc'

    query = query.limit(limit).offset(offset).orderBy(sortBy, sortOrder)

    return await query
  }

  // Get job with application count
  async findWithStats(jobId) {
    const result = await this.db('jobs')
      .leftJoin('job_applications', 'jobs.id', 'job_applications.job_id')
      .select(
        'jobs.*',
        this.db.raw('COUNT(job_applications.id) as application_count')
      )
      .where('jobs.id', jobId)
      .groupBy('jobs.id')
      .first()

    return result || null
  }

  // Get similar jobs based on skills and category
  async findSimilarJobs(jobId, limit = 5) {
    const job = await this.findById(jobId)
    if (!job) return []

    return await this.db(this.tableName)
      .where('is_active', true)
      .whereNot('id', jobId)
      .where(function() {
        // Same category
        if (job.category) {
          this.where('category', job.category)
        }
        // Similar skills (at least one matching skill)
        if (job.skills && job.skills.length > 0) {
          this.orWhere(function() {
            job.skills.forEach(skill => {
              this.orWhereRaw('? = ANY(skills)', [skill])
            })
          })
        }
      })
      .limit(limit)
      .orderBy('published_at', 'desc')
  }

  // Get jobs by company
  async getJobsByCompany(company, limit = 10) {
    return await this.findAll(
      { company, is_active: true },
      { limit, orderBy: 'published_at:desc' }
    )
  }

  // Get trending jobs (most applied to recently)
  async getTrendingJobs(limit = 10, days = 7) {
    const dateThreshold = new Date()
    dateThreshold.setDate(dateThreshold.getDate() - days)

    return await this.db('jobs')
      .leftJoin('job_applications', 'jobs.id', 'job_applications.job_id')
      .select(
        'jobs.*',
        this.db.raw('COUNT(job_applications.id) as recent_applications')
      )
      .where('jobs.is_active', true)
      .where('job_applications.created_at', '>=', dateThreshold)
      .groupBy('jobs.id')
      .orderBy('recent_applications', 'desc')
      .limit(limit)
  }

  // Update job as processed by AI
  async markAsProcessed(jobId, embedding = null) {
    return await this.updateById(jobId, {
      is_processed: true,
      embedding
    })
  }

  // Batch create jobs from crawler
  async batchCreateJobs(jobsData) {
    const now = new Date()
    const { v4: uuidv4 } = require('uuid')
    
    const jobsWithIds = jobsData.map(job => ({
      id: uuidv4(),
      ...job,
      created_at: now,
      updated_at: now
    }))

    return await this.db(this.tableName).insert(jobsWithIds).returning('*')
  }

  // Get job statistics
  async getJobStats() {
    const [totalJobs, activeJobs, byWorkType, byExperienceLevel, byCompany] = await Promise.all([
      this.count(),
      this.count({ is_active: true }),
      this.db(this.tableName)
        .select('work_type')
        .count('* as count')
        .where('is_active', true)
        .groupBy('work_type'),
      this.db(this.tableName)
        .select('experience_level')
        .count('* as count')
        .where('is_active', true)
        .groupBy('experience_level'),
      this.db(this.tableName)
        .select('company')
        .count('* as count')
        .where('is_active', true)
        .groupBy('company')
        .orderBy('count', 'desc')
        .limit(10)
    ])

    return {
      total_jobs: totalJobs,
      active_jobs: activeJobs,
      by_work_type: byWorkType.reduce((acc, item) => {
        acc[item.work_type] = parseInt(item.count)
        return acc
      }, {}),
      by_experience_level: byExperienceLevel.reduce((acc, item) => {
        acc[item.experience_level] = parseInt(item.count)
        return acc
      }, {}),
      top_companies: byCompany.map(item => ({
        company: item.company,
        job_count: parseInt(item.count)
      }))
    }
  }

  // Deactivate expired jobs
  async deactivateExpiredJobs() {
    const now = new Date()
    const result = await this.db(this.tableName)
      .where('expires_at', '<', now)
      .where('is_active', true)
      .update({ is_active: false, updated_at: now })

    return result
  }
}

module.exports = Job
