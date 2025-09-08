'use client'

import { useState, useEffect } from 'react'
import { Search, MapPin, Calendar, Camera, Book, Compass, Star, Users, Globe2, Mountain } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import MonasteryMap from '@/components/MonasteryMap'
import VirtualTour360 from '@/components/VirtualTour360'
import MonasterySearch from '@/components/MonasterySearch'

const monasteries = [
  {
    id: '1',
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
    virtualTour: true
  },
  {
    id: '2',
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
    virtualTour: true
  },
  {
    id: '3',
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
    virtualTour: false
  },
  {
    id: '4',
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
    virtualTour: true
  }
]

const upcomingEvents = [
  {
    id: '1',
    title: 'Losar Festival',
    monastery: 'Rumtek Monastery',
    date: '2025-02-29',
    description: 'Tibetan New Year celebration with traditional dances and ceremonies.',
    price: 500,
    image: 'https://images.pexels.com/photos/33802772/pexels-photo-33802772.jpeg'
  },
  {
    id: '2',
    title: 'Meditation Retreat',
    monastery: 'Pemayangtse Monastery',
    date: '2025-03-15',
    description: 'Weekend meditation retreat with guided sessions and teachings.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1622506092974-38b108ee3436?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwyfHxCdWRkaGlzdCUyMHRlbXBsZXxlbnwwfHx8fDE3NTczNDcyODR8MA&ixlib=rb-4.1.0&q=85'
  }
]

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMonastery, setSelectedMonastery] = useState(null)
  const [showVirtualTour, setShowVirtualTour] = useState(false)
  const [activeSection, setActiveSection] = useState('explore')

  const filteredMonasteries = monasteries.filter(monastery =>
    monastery.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    monastery.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
    monastery.type.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleMonasterySelect = (monastery) => {
    setSelectedMonastery(monastery)
    setActiveSection('details')
  }

  const handleVirtualTour = (monastery) => {
    setSelectedMonastery(monastery)
    setShowVirtualTour(true)
  }

  const NavBar = () => (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Mountain className="h-8 w-8 text-amber-600" />
          <span className="text-2xl font-bold monastery-text-gradient">Monastery360</span>
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <button 
            onClick={() => setActiveSection('explore')}
            className={`text-sm font-medium transition-colors ${activeSection === 'explore' ? 'text-amber-600' : 'text-gray-600 hover:text-amber-600'}`}
          >
            Explore
          </button>
          <button 
            onClick={() => setActiveSection('map')}
            className={`text-sm font-medium transition-colors ${activeSection === 'map' ? 'text-amber-600' : 'text-gray-600 hover:text-amber-600'}`}
          >
            Map
          </button>
          <button 
            onClick={() => setActiveSection('search')}
            className={`text-sm font-medium transition-colors ${activeSection === 'search' ? 'text-amber-600' : 'text-gray-600 hover:text-amber-600'}`}
          >
            AI Search
          </button>
          <button 
            onClick={() => setActiveSection('events')}
            className={`text-sm font-medium transition-colors ${activeSection === 'events' ? 'text-amber-600' : 'text-gray-600 hover:text-amber-600'}`}
          >
            Events
          </button>
        </div>
        <Button size="sm" className="monastery-gradient text-white">
          Plan Visit
        </Button>
      </div>
    </nav>
  )

  const HeroSection = () => (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1634308670152-17f7f1aa4e79?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxTaWtraW0lMjBtb25hc3Rlcnl8ZW58MHx8fHwxNzU3MzQ3Mjc5fDA&ixlib=rb-4.1.0&q=85')`
        }}
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Discover Sikkim's
          <span className="block monastery-text-gradient">Sacred Monasteries</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
          Immerse yourself in centuries of spiritual heritage through virtual tours, 
          AI-powered exploration, and digital archives.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="monastery-gradient text-white text-lg px-8 py-3 h-auto"
            onClick={() => setActiveSection('explore')}
          >
            <Camera className="mr-2 h-5 w-5" />
            Start Virtual Tour
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-white/10 border-white/20 text-white hover:bg-white/20 text-lg px-8 py-3 h-auto"
            onClick={() => setActiveSection('map')}
          >
            <MapPin className="mr-2 h-5 w-5" />
            Explore Map
          </Button>
        </div>
      </div>
    </section>
  )

  const ExploreSection = () => (
    <section className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Sacred Monasteries of Sikkim
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Each monastery tells a unique story of faith, architecture, and cultural heritage. 
            Explore detailed information, virtual tours, and historical insights.
          </p>
        </div>

        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Search monasteries..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 py-3 text-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredMonasteries.map((monastery) => (
            <Card key={monastery.id} className="overflow-hidden monastery-shadow hover:shadow-2xl transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={monastery.image}
                  alt={monastery.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-amber-600 text-white">
                    {monastery.type}
                  </Badge>
                </div>
                {monastery.virtualTour && (
                  <Button
                    size="sm"
                    className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white hover:bg-white/30"
                    onClick={() => handleVirtualTour(monastery)}
                  >
                    <Camera className="h-4 w-4 mr-1" />
                    360° Tour
                  </Button>
                )}
              </div>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-xl mb-2">{monastery.name}</CardTitle>
                    <CardDescription className="flex items-center text-sm text-gray-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      {monastery.location}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center mb-1">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span className="text-sm font-medium">{monastery.rating}</span>
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-1" />
                      {monastery.visitors}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">{monastery.description}</p>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-500">Founded: {monastery.founded}</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {monastery.highlights.map((highlight, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {highlight}
                    </Badge>
                  ))}
                </div>
                <Button 
                  className="w-full monastery-gradient text-white"
                  onClick={() => handleMonasterySelect(monastery)}
                >
                  <Book className="mr-2 h-4 w-4" />
                  Learn More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )

  const EventsSection = () => (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Upcoming Events & Festivals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience authentic Buddhist festivals and participate in spiritual retreats
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {upcomingEvents.map((event) => (
            <Card key={event.id} className="overflow-hidden monastery-shadow">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-red-600 text-white">
                    <Calendar className="h-3 w-3 mr-1" />
                    {new Date(event.date).toLocaleDateString()}
                  </Badge>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                <p className="text-amber-600 font-medium mb-3">{event.monastery}</p>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-green-600">₹{event.price}</span>
                  <Button className="monastery-gradient text-white">
                    Book Tickets
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )

  const FeaturesSection = () => (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Digital Heritage Experience
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Cutting-edge technology meets ancient wisdom
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-8 bg-white rounded-lg monastery-shadow">
            <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Camera className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">360° Virtual Tours</h3>
            <p className="text-gray-600">
              Immersive panoramic experiences that transport you inside sacred halls and meditation chambers.
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-lg monastery-shadow">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">AI-Powered Search</h3>
            <p className="text-gray-600">
              Intelligent search capabilities to discover monasteries by history, architecture, or spiritual significance.
            </p>
          </div>

          <div className="text-center p-8 bg-white rounded-lg monastery-shadow">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Book className="h-8 w-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4">Digital Archives</h3>
            <p className="text-gray-600">
              Rare manuscripts, ancient murals, and historical documents preserved for future generations.
            </p>
          </div>
        </div>
      </div>
    </section>
  )

  if (showVirtualTour && selectedMonastery) {
    return (
      <VirtualTour360 
        monastery={selectedMonastery}
        onClose={() => setShowVirtualTour(false)}
      />
    )
  }

  return (
    <div className="min-h-screen">
      <NavBar />
      
      {activeSection === 'explore' && (
        <>
          <HeroSection />
          <ExploreSection />
          <FeaturesSection />
          <EventsSection />
        </>
      )}

      {activeSection === 'map' && (
        <div className="pt-16">
          <MonasteryMap monasteries={monasteries} onMonasterySelect={handleMonasterySelect} />
        </div>
      )}

      {activeSection === 'search' && (
        <div className="pt-16">
          <MonasterySearch />
        </div>
      )}

      {activeSection === 'events' && (
        <div className="pt-16">
          <EventsSection />
        </div>
      )}

      {activeSection === 'details' && selectedMonastery && (
        <div className="pt-16 min-h-screen bg-gray-50">
          <div className="container mx-auto px-4 py-12">
            <Button 
              onClick={() => setActiveSection('explore')}
              className="mb-8"
              variant="outline"
            >
              ← Back to Explore
            </Button>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <img
                  src={selectedMonastery.image}
                  alt={selectedMonastery.name}
                  className="w-full h-96 object-cover rounded-lg monastery-shadow"
                />
                {selectedMonastery.virtualTour && (
                  <Button
                    className="mt-4 w-full monastery-gradient text-white"
                    onClick={() => handleVirtualTour(selectedMonastery)}
                  >
                    <Camera className="mr-2 h-5 w-5" />
                    Start 360° Virtual Tour
                  </Button>
                )}
              </div>
              
              <div>
                <h1 className="text-4xl font-bold mb-4">{selectedMonastery.name}</h1>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-5 w-5 mr-2" />
                  {selectedMonastery.location}
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <Badge className="bg-amber-600 text-white">
                    {selectedMonastery.type}
                  </Badge>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span>{selectedMonastery.rating}</span>
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    <span>{selectedMonastery.visitors} visitors/year</span>
                  </div>
                </div>
                
                <p className="text-lg text-gray-700 mb-6">{selectedMonastery.description}</p>
                
                <div className="bg-white p-6 rounded-lg monastery-shadow mb-6">
                  <h3 className="text-xl font-bold mb-4">Highlights</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedMonastery.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-2 h-2 bg-amber-500 rounded-full mr-2"></div>
                        <span className="text-sm">{highlight}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <Button className="monastery-gradient text-white">
                    <Calendar className="mr-2 h-4 w-4" />
                    Plan Visit
                  </Button>
                  <Button variant="outline">
                    <Compass className="mr-2 h-4 w-4" />
                    Get Directions
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}