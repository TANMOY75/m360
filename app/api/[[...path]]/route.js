import { NextResponse } from 'next/server'
import { MongoClient, ObjectId } from 'mongodb'
import { v4 as uuidv4 } from 'uuid'

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017'
const DB_NAME = process.env.DB_NAME || 'monastery360'

let cachedClient = null
let cachedDb = null

async function connectToDatabase() {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb }
  }

  const client = new MongoClient(MONGO_URL)
  await client.connect()
  const db = client.db(DB_NAME)

  cachedClient = client
  cachedDb = db

  return { client, db }
}

// Sample monastery data
const sampleMonasteries = [
  {
    id: uuidv4(),
    name: 'Rumtek Monastery',
    location: 'Gangtok, Sikkim',
    description: 'The largest monastery in Sikkim, known as the Dharma Chakra Centre, is the seat of the Karmapa.',
    image: 'https://images.unsplash.com/photo-1634308670152-17f7f1aa4e79?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxTaWtraW0lMjBtb25hc3Rlcnl8ZW58MHx8fHwxNzU3MzQ3Mjc5fDA&ixlib=rb-4.1.0&q=85',
    founded: '1966',
    type: 'Kagyu',
    visitors: 2500,
    rating: 4.8,
    coordinates: [27.3389, 88.5678],
    highlights: ['Golden Stupa', 'Buddhist Artifacts', 'Mountain Views'],
    virtualTour: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    name: 'Pemayangtse Monastery',
    location: 'Pelling, Sikkim',
    description: 'One of the oldest monasteries in Sikkim with stunning views of Kanchenjunga.',
    image: 'https://images.unsplash.com/photo-1687074106203-f3dad46d9eb6?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwyfHxTaWtraW0lMjBtb25hc3Rlcnl8ZW58MHx8fHwxNzU3MzQ3Mjc5fDA&ixlib=rb-4.1.0&q=85',
    founded: '1705',
    type: 'Nyingma',
    visitors: 1800,
    rating: 4.7,
    coordinates: [27.2120, 88.2150],
    highlights: ['Kanchenjunga Views', 'Ancient Murals', 'Sacred Texts'],
    virtualTour: true,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    name: 'Tashiding Monastery',
    location: 'Yuksom, Sikkim',
    description: 'Sacred monastery believed to cleanse sins with just a sight of its sacred stupas.',
    image: 'https://images.unsplash.com/photo-1543341724-c6f823532cac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHw0fHxTaWtraW0lMjBtb25hc3Rlcnl8ZW58MHx8fHwxNzU3MzQ3Mjc5fDA&ixlib=rb-4.1.0&q=85',
    founded: '1641',
    type: 'Nyingma',
    visitors: 1200,
    rating: 4.6,
    coordinates: [27.3480, 88.2640],
    highlights: ['Sacred Stupas', 'Festival Grounds', 'Pilgrimage Site'],
    virtualTour: false,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    name: 'Enchey Monastery',
    location: 'Gangtok, Sikkim',
    description: 'Beautiful monastery with intricate architecture and peaceful meditation halls.',
    image: 'https://images.unsplash.com/photo-1589862607042-7e09233f593b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxCdWRkaGlzdCUyMHRlbXBsZXxlbnwwfHx8fDE3NTczNDcyODR8MA&ixlib=rb-4.1.0&q=85',
    founded: '1909',
    type: 'Nyingma',
    visitors: 900,
    rating: 4.5,
    coordinates: [27.3314, 88.6138],
    highlights: ['Prayer Wheels', 'Temple Architecture', 'City Views'],
    virtualTour: true,
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

// Sample events data
const sampleEvents = [
  {
    id: uuidv4(),
    title: 'Losar Festival',
    monastery: 'Rumtek Monastery',
    monasteryId: sampleMonasteries[0].id,
    date: '2025-02-29',
    description: 'Tibetan New Year celebration with traditional dances and ceremonies.',
    price: 500,
    image: 'https://images.pexels.com/photos/33802772/pexels-photo-33802772.jpeg',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: uuidv4(),
    title: 'Meditation Retreat',
    monastery: 'Pemayangtse Monastery',
    monasteryId: sampleMonasteries[1].id,
    date: '2025-03-15',
    description: 'Weekend meditation retreat with guided sessions and teachings.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1622506092974-38b108ee3436?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxCdWRkaGlzdCUyMHRlbXBsZXxlbnwwfHx8fDE3NTczNDcyODR8MA&ixlib=rb-4.1.0&q=85',
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

// Initialize database with sample data
async function initializeDatabase(db) {
  const monasteries = db.collection('monasteries')
  const events = db.collection('events')
  const searches = db.collection('searches')

  // Check if data already exists
  const count = await monasteries.countDocuments()
  if (count === 0) {
    await monasteries.insertMany(sampleMonasteries)
    await events.insertMany(sampleEvents)
    console.log('Database initialized with sample data')
  }

  // Create indexes
  await monasteries.createIndex({ name: 'text', description: 'text', location: 'text' })
  await monasteries.createIndex({ type: 1 })
  await monasteries.createIndex({ coordinates: '2dsphere' })
  await events.createIndex({ date: 1 })
  await searches.createIndex({ createdAt: 1 }, { expireAfterSeconds: 2592000 }) // 30 days
}

// Handle API routes
export async function GET(request) {
  try {
    const { db } = await connectToDatabase()
    await initializeDatabase(db)

    const { pathname, searchParams } = new URL(request.url)
    const pathSegments = pathname.split('/').filter(segment => segment && segment !== 'api')

    // Root API endpoint
    if (pathSegments.length === 0) {
      return NextResponse.json({
        message: 'Monastery360 API is running',
        endpoints: {
          monasteries: '/api/monasteries',
          events: '/api/events',
          search: '/api/search',
          booking: '/api/booking'
        },
        timestamp: new Date().toISOString()
      })
    }

    // Monasteries endpoints
    if (pathSegments[0] === 'monasteries') {
      const collection = db.collection('monasteries')

      // Get specific monastery
      if (pathSegments[1]) {
        const monastery = await collection.findOne({ id: pathSegments[1] })
        if (!monastery) {
          return NextResponse.json({ error: 'Monastery not found' }, { status: 404 })
        }
        return NextResponse.json(monastery)
      }

      // Get all monasteries with optional filters
      const type = searchParams.get('type')
      const location = searchParams.get('location')
      const limit = parseInt(searchParams.get('limit') || '10')
      const offset = parseInt(searchParams.get('offset') || '0')

      let query = {}
      if (type) query.type = type
      if (location) query.location = { $regex: location, $options: 'i' }

      const monasteries = await collection
        .find(query)
        .sort({ rating: -1 })
        .limit(limit)
        .skip(offset)
        .toArray()

      const total = await collection.countDocuments(query)

      return NextResponse.json({
        monasteries,
        pagination: {
          total,
          limit,
          offset,
          hasMore: offset + limit < total
        }
      })
    }

    // Events endpoints
    if (pathSegments[0] === 'events') {
      const collection = db.collection('events')

      // Get specific event
      if (pathSegments[1]) {
        const event = await collection.findOne({ id: pathSegments[1] })
        if (!event) {
          return NextResponse.json({ error: 'Event not found' }, { status: 404 })
        }
        return NextResponse.json(event)
      }

      // Get all events
      const upcoming = searchParams.get('upcoming') === 'true'
      const monasteryId = searchParams.get('monastery')
      const limit = parseInt(searchParams.get('limit') || '10')

      let query = {}
      if (upcoming) {
        query.date = { $gte: new Date().toISOString().split('T')[0] }
      }
      if (monasteryId) {
        query.monasteryId = monasteryId
      }

      const events = await collection
        .find(query)
        .sort({ date: 1 })
        .limit(limit)
        .toArray()

      return NextResponse.json({ events })
    }

    // Search endpoint
    if (pathSegments[0] === 'search') {
      const query = searchParams.get('q')
      if (!query) {
        return NextResponse.json({ error: 'Search query required' }, { status: 400 })
      }

      const collection = db.collection('monasteries')
      const searchCollection = db.collection('searches')

      // Log search query
      await searchCollection.insertOne({
        query,
        timestamp: new Date(),
        ip: request.headers.get('x-forwarded-for') || 'unknown'
      })

      // Perform text search
      const results = await collection
        .find({ $text: { $search: query } })
        .sort({ score: { $meta: 'textScore' } })
        .limit(10)
        .toArray()

      return NextResponse.json({
        query,
        results,
        total: results.length,
        timestamp: new Date().toISOString()
      })
    }

    // Stats endpoint
    if (pathSegments[0] === 'stats') {
      const monasteries = db.collection('monasteries')
      const events = db.collection('events')
      const searches = db.collection('searches')

      const [
        totalMonasteries,
        totalEvents,
        recentSearches,
        typeStats
      ] = await Promise.all([
        monasteries.countDocuments(),
        events.countDocuments(),
        searches.countDocuments({ timestamp: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } }),
        monasteries.aggregate([
          { $group: { _id: '$type', count: { $sum: 1 } } }
        ]).toArray()
      ])

      return NextResponse.json({
        totalMonasteries,
        totalEvents,
        recentSearches,
        typeStats: typeStats.reduce((acc, item) => {
          acc[item._id] = item.count
          return acc
        }, {}),
        timestamp: new Date().toISOString()
      })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('API GET Error:', error)
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    const { db } = await connectToDatabase()
    const { pathname } = new URL(request.url)
    const pathSegments = pathname.split('/').filter(segment => segment && segment !== 'api')
    const body = await request.json()

    // Booking endpoint
    if (pathSegments[0] === 'booking') {
      const bookings = db.collection('bookings')
      
      const booking = {
        id: uuidv4(),
        ...body,
        status: 'pending',
        createdAt: new Date(),
        updatedAt: new Date()
      }

      await bookings.insertOne(booking)

      return NextResponse.json({
        message: 'Booking created successfully',
        booking: {
          id: booking.id,
          status: booking.status,
          createdAt: booking.createdAt
        }
      }, { status: 201 })
    }

    // Contact/Inquiry endpoint
    if (pathSegments[0] === 'contact') {
      const contacts = db.collection('contacts')
      
      const contact = {
        id: uuidv4(),
        ...body,
        createdAt: new Date()
      }

      await contacts.insertOne(contact)

      return NextResponse.json({
        message: 'Contact form submitted successfully',
        id: contact.id
      }, { status: 201 })
    }

    // Reviews endpoint
    if (pathSegments[0] === 'reviews') {
      const reviews = db.collection('reviews')
      const monasteries = db.collection('monasteries')
      
      const review = {
        id: uuidv4(),
        ...body,
        createdAt: new Date()
      }

      await reviews.insertOne(review)

      // Update monastery rating
      const monasteryReviews = await reviews
        .find({ monasteryId: body.monasteryId })
        .toArray()
      
      const avgRating = monasteryReviews.reduce((sum, r) => sum + r.rating, 0) / monasteryReviews.length

      await monasteries.updateOne(
        { id: body.monasteryId },
        { $set: { rating: Math.round(avgRating * 10) / 10, updatedAt: new Date() } }
      )

      return NextResponse.json({
        message: 'Review submitted successfully',
        id: review.id
      }, { status: 201 })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('API POST Error:', error)
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 })
  }
}

export async function PUT(request) {
  try {
    const { db } = await connectToDatabase()
    const { pathname } = new URL(request.url)
    const pathSegments = pathname.split('/').filter(segment => segment && segment !== 'api')
    const body = await request.json()

    // Update monastery
    if (pathSegments[0] === 'monasteries' && pathSegments[1]) {
      const collection = db.collection('monasteries')
      
      const result = await collection.updateOne(
        { id: pathSegments[1] },
        { 
          $set: {
            ...body,
            updatedAt: new Date()
          }
        }
      )

      if (result.matchedCount === 0) {
        return NextResponse.json({ error: 'Monastery not found' }, { status: 404 })
      }

      return NextResponse.json({ message: 'Monastery updated successfully' })
    }

    // Update event
    if (pathSegments[0] === 'events' && pathSegments[1]) {
      const collection = db.collection('events')
      
      const result = await collection.updateOne(
        { id: pathSegments[1] },
        { 
          $set: {
            ...body,
            updatedAt: new Date()
          }
        }
      )

      if (result.matchedCount === 0) {
        return NextResponse.json({ error: 'Event not found' }, { status: 404 })
      }

      return NextResponse.json({ message: 'Event updated successfully' })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('API PUT Error:', error)
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 })
  }
}

export async function DELETE(request) {
  try {
    const { db } = await connectToDatabase()
    const { pathname } = new URL(request.url)
    const pathSegments = pathname.split('/').filter(segment => segment && segment !== 'api')

    // Delete monastery
    if (pathSegments[0] === 'monasteries' && pathSegments[1]) {
      const collection = db.collection('monasteries')
      
      const result = await collection.deleteOne({ id: pathSegments[1] })

      if (result.deletedCount === 0) {
        return NextResponse.json({ error: 'Monastery not found' }, { status: 404 })
      }

      return NextResponse.json({ message: 'Monastery deleted successfully' })
    }

    // Delete event
    if (pathSegments[0] === 'events' && pathSegments[1]) {
      const collection = db.collection('events')
      
      const result = await collection.deleteOne({ id: pathSegments[1] })

      if (result.deletedCount === 0) {
        return NextResponse.json({ error: 'Event not found' }, { status: 404 })
      }

      return NextResponse.json({ message: 'Event deleted successfully' })
    }

    return NextResponse.json({ error: 'Endpoint not found' }, { status: 404 })

  } catch (error) {
    console.error('API DELETE Error:', error)
    return NextResponse.json({ 
      error: 'Internal server error',
      message: error.message 
    }, { status: 500 })
  }
}