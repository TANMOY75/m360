'use client'

import { useState, useEffect } from 'react'
import { MapPin, Navigation, Star, Users } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function MonasteryMap({ monasteries, onMonasterySelect }) {
  const [selectedMonastery, setSelectedMonastery] = useState(null)
  const [map, setMap] = useState(null)

  // Sikkim center coordinates
  const center = [27.3389, 88.6065]

  useEffect(() => {
    // Dynamic import of leaflet to avoid SSR issues
    const loadMap = async () => {
      if (typeof window !== 'undefined') {
        const L = (await import('leaflet')).default
        
        // Fix for default markers
        delete L.Icon.Default.prototype._getIconUrl
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        })

        const mapContainer = document.getElementById('monastery-map')
        if (mapContainer && !map) {
          const newMap = L.map('monastery-map').setView(center, 10)
          
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
          }).addTo(newMap)

          // Add monastery markers
          monasteries.forEach((monastery) => {
            const customIcon = L.divIcon({
              html: `
                <div class="bg-amber-600 text-white rounded-full w-8 h-8 flex items-center justify-center shadow-lg border-2 border-white">
                  <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"/>
                  </svg>
                </div>
              `,
              className: 'monastery-marker',
              iconSize: [32, 32],
              iconAnchor: [16, 16],
            })

            const marker = L.marker(monastery.coordinates, { icon: customIcon })
              .addTo(newMap)
              .bindPopup(`
                <div class="p-2">
                  <h3 class="font-bold text-lg">${monastery.name}</h3>
                  <p class="text-sm text-gray-600 mb-2">${monastery.location}</p>
                  <p class="text-sm mb-2">${monastery.description.substring(0, 100)}...</p>
                  <div class="flex items-center gap-2 mb-2">
                    <span class="bg-amber-100 text-amber-800 px-2 py-1 rounded text-xs">${monastery.type}</span>
                    <span class="text-yellow-500">★ ${monastery.rating}</span>
                  </div>
                  <button 
                    class="bg-amber-600 text-white px-3 py-1 rounded text-sm hover:bg-amber-700 transition-colors"
                    onclick="window.selectMonastery('${monastery.id}')"
                  >
                    Learn More
                  </button>
                </div>
              `, { maxWidth: 300 })

            marker.on('click', () => {
              setSelectedMonastery(monastery)
            })
          })

          setMap(newMap)
        }
      }
    }

    loadMap()

    // Cleanup function
    return () => {
      if (map) {
        map.remove()
        setMap(null)
      }
    }
  }, [monasteries])

  // Global function for popup buttons
  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.selectMonastery = (monasteryId) => {
        const monastery = monasteries.find(m => m.id === monasteryId)
        if (monastery && onMonasterySelect) {
          onMonasterySelect(monastery)
        }
      }
    }
  }, [monasteries, onMonasterySelect])

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-4">Interactive Monastery Map</h1>
          <p className="text-xl text-gray-600">
            Explore the geographical distribution of Sikkim's sacred monasteries
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <div id="monastery-map" className="h-96 lg:h-[600px] w-full"></div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MapPin className="h-5 w-5 mr-2 text-amber-600" />
                  Map Legend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <div className="bg-amber-600 text-white rounded-full w-6 h-6 flex items-center justify-center mr-3">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M10 2L3 7v11h4v-6h6v6h4V7l-7-5z"/>
                      </svg>
                    </div>
                    <span className="text-sm">Monastery Location</span>
                  </div>
                  <div className="text-xs text-gray-600">
                    Click on any marker to view monastery details and explore more information.
                  </div>
                </div>
              </CardContent>
            </Card>

            {selectedMonastery && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">{selectedMonastery.name}</CardTitle>
                  <CardDescription className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {selectedMonastery.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="aspect-video relative mb-4 overflow-hidden rounded-lg">
                    <img
                      src={selectedMonastery.image}
                      alt={selectedMonastery.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-amber-600 text-white">
                      {selectedMonastery.type}
                    </Badge>
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      {selectedMonastery.rating}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="h-4 w-4 mr-1" />
                      {selectedMonastery.visitors}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    {selectedMonastery.description}
                  </p>
                  
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-amber-600 hover:bg-amber-700 text-white"
                      onClick={() => onMonasterySelect && onMonasterySelect(selectedMonastery)}
                    >
                      Learn More
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline"
                      className="flex items-center"
                      onClick={() => {
                        const [lat, lng] = selectedMonastery.coordinates
                        window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank')
                      }}
                    >
                      <Navigation className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Total Monasteries</span>
                    <span className="font-medium">{monasteries.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Nyingma Tradition</span>
                    <span className="font-medium">
                      {monasteries.filter(m => m.type === 'Nyingma').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Kagyu Tradition</span>
                    <span className="font-medium">
                      {monasteries.filter(m => m.type === 'Kagyu').length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Average Rating</span>
                    <span className="font-medium">
                      {(monasteries.reduce((acc, m) => acc + m.rating, 0) / monasteries.length).toFixed(1)} ★
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}