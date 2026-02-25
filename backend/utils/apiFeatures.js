class ApiFeatures {
    constructor(query, queryString) {
        this.query = query
        this.queryString = queryString
    }

    // Filter by category, carat, cut, color, clarity, origin
    filter() {
        const queryObj = { ...this.queryString }

        // Remove special fields
        const excludeFields = ['sort', 'page', 'limit', 'search']
        excludeFields.forEach(field => delete queryObj[field])

        // Price range filter
        if (queryObj.minPrice || queryObj.maxPrice) {
            queryObj.price = {}
            if (queryObj.minPrice) {
                queryObj.price.$gte = Number(queryObj.minPrice)
                delete queryObj.minPrice
            }
            if (queryObj.maxPrice) {
                queryObj.price.$lte = Number(queryObj.maxPrice)
                delete queryObj.maxPrice
            }
        }

        // Carat range filter
        if (queryObj.minCarat || queryObj.maxCarat) {
            queryObj.carat = {}
            if (queryObj.minCarat) {
                queryObj.carat.$gte = Number(queryObj.minCarat)
                delete queryObj.minCarat
            }
            if (queryObj.maxCarat) {
                queryObj.carat.$lte = Number(queryObj.maxCarat)
                delete queryObj.maxCarat
            }
        }

        this.query = this.query.find(queryObj)
        return this
    }

    // Search by name
    search() {
        if (this.queryString.search) {
            this.query = this.query.find({
                name: {
                    $regex: this.queryString.search,
                    $options: 'i'
                }
            })
        }
        return this
    }

    // Sort by price, newest, popular, best rated
    sort() {
        if (this.queryString.sort) {
            switch (this.queryString.sort) {
                case 'price_low':
                    this.query = this.query.sort({ price: 1 })
                    break
                case 'price_high':
                    this.query = this.query.sort({ price: -1 })
                    break
                case 'newest':
                    this.query = this.query.sort({ createdAt: -1 })
                    break
                case 'popular':
                    this.query = this.query.sort({ 'ratings.count': -1 })
                    break
                case 'best_rated':
                    this.query = this.query.sort({ 'ratings.average': -1 })
                    break
                default:
                    this.query = this.query.sort({ createdAt: -1 })
            }
        } else {
            // Default sort newest first
            this.query = this.query.sort({ createdAt: -1 })
        }
        return this
    }

    // Pagination
    paginate() {
        const page = Number(this.queryString.page) || 1
        const limit = Number(this.queryString.limit) || 10
        const skip = (page - 1) * limit

        this.query = this.query.skip(skip).limit(limit)
        return this
    }
}

module.exports = ApiFeatures