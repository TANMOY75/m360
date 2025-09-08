'use client'

import { useState, useEffect } from 'react'
import { Search, Loader2, Filter, MapPin, Calendar, Star, Book } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export default function MonasterySearch() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [searchHistory, setSearchHistory] = useState([])
  const [suggestions] = useState([
    'Ancient monasteries in Sikkim',
    'Nyingma tradition temples',
    'Monasteries with mountain views',
    'Buddhist art and murals',
    'Meditation retreats',
    'Festival celebrations',
    'Historical significance',
    'Architectural styles'
  ])

  // Mock search results since we don't have AI integration yet
  const mockSearchResults = {
    'ancient': [
      {
        name: 'Dubdi Monastery',
        location: 'Yuksom, Sikkim',
        description: 'The oldest monastery in Sikkim, built in 1701 by the first Chogyal.',
        relevance: 95,
        category: 'Historical',
        founded: '1701',
        tradition: 'Nyingma'
      },
      {
        name: 'Tashiding Monastery',
        location: 'Yuksom, Sikkim',
        description: 'Sacred monastery believed to cleanse sins with just a sight of its stupas.',
        relevance: 88,
        category: 'Sacred Site',
        founded: '1641',
        tradition: 'Nyingma'
      }
    ],
    'nyingma': [
      {
        name: 'Pemayangtse Monastery',
        location: 'Pelling, Sikkim',
        description: 'One of the most important Nyingma monasteries with stunning Kanchenjunga views.',
        relevance: 92,
        category: 'Religious',
        founded: '1705',
        tradition: 'Nyingma'
      },
      {
        name: 'Enchey Monastery',
        location: 'Gangtok, Sikkim',
        description: 'Beautiful Nyingma monastery with intricate architecture and peaceful gardens.',
        relevance: 85,
        category: 'Architecture',
        founded: '1909',
        tradition: 'Nyingma'
      }
    ],
    'mountain': [
      {
        name: 'Pemayangtse Monastery',
        location: 'Pelling, Sikkim',
        description: 'Offers breathtaking views of Kanchenjunga and the surrounding Himalayas.',
        relevance: 94,
        category: 'Scenic',
        founded: '1705',
        tradition: 'Nyingma'
      }
    ],
    'art': [
      {
        name: 'Rumtek Monastery',
        location: 'Gangtok, Sikkim',
        description: 'Features exquisite Buddhist art, golden stupas, and rare manuscripts.',
        relevance: 91,
        category: 'Art & Culture',
        founded: '1966',
        tradition: 'Kagyu'
      }
    ]
  }

  const handleSearch = async (searchQuery = query) => {
    if (!searchQuery.trim()) return

    setLoading(true)
    setError(null)

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Mock AI search logic
      const keywords = searchQuery.toLowerCase().split(' ')
      let searchResults = []

      keywords.forEach(keyword => {
        Object.keys(mockSearchResults).forEach(key => {
          if (keyword.includes(key) || key.includes(keyword)) {
            searchResults = [...searchResults, ...mockSearchResults[key]]
          }
        })
      })

      // Remove duplicates and sort by relevance
      const uniqueResults = searchResults.filter((result, index, self) =>
        index === self.findIndex(r => r.name === result.name)
      ).sort((a, b) => b.relevance - a.relevance)

      if (uniqueResults.length === 0) {
        // Default results if no match
        searchResults = [
          ...mockSearchResults.ancient,
          ...mockSearchResults.nyingma
        ].slice(0, 3)
      }

      setResults(uniqueResults.length > 0 ? uniqueResults : searchResults)
      
      // Add to search history
      setSearchHistory(prev => {
        const newHistory = [searchQuery, ...prev.filter(h => h !== searchQuery)]
        return newHistory.slice(0, 5)
      })

    } catch (err) {
      setError('Search failed. Please try again.')
      console.error('Search error:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion)
    handleSearch(suggestion)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            AI-Powered Monastery Search
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover monasteries using intelligent search. Ask about history, architecture, 
            spiritual significance, or cultural importance.
          </p>
        </div>

        {/* Search Interface */}
        <div className="mb-8">
          <div className="relative max-w-2xl mx-auto mb-6">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <Input
              type="text"
              placeholder="Ask about monasteries... (e.g., 'Ancient monasteries with mountain views')"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-12 pr-24 py-4 text-lg border-2 border-gray-200 focus:border-amber-500 rounded-xl"
            />
            <Button
              onClick={() => handleSearch()}
              disabled={loading || !query.trim()}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-amber-600 hover:bg-amber-700 text-white px-6"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                'Search'
              )}
            </Button>
          </div>

          {/* Search Suggestions */}
          <div className="max-w-2xl mx-auto mb-6">
            <p className="text-sm text-gray-600 mb-3">Try these suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="text-xs hover:bg-amber-50 hover:border-amber-300"
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>

          {/* Search History */}
          {searchHistory.length > 0 && (
            <div className="max-w-2xl mx-auto mb-6">
              <p className="text-sm text-gray-600 mb-2">Recent searches:</p>
              <div className="flex flex-wrap gap-2">
                {searchHistory.map((historyItem, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    size="sm"
                    onClick={() => handleSuggestionClick(historyItem)}
                    className="text-xs text-gray-500 hover:text-amber-600"
                  >
                    {historyItem}
                  </Button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 max-w-2xl mx-auto">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-4">
              <Loader2 className="h-8 w-8 animate-spin text-amber-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Searching monasteries...</h3>
            <p className="text-gray-600">AI is analyzing your query and finding relevant results</p>
          </div>
        )}

        {/* Search Results */}
        {results.length > 0 && !loading && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Search Results ({results.length})
              </h2>
              <div className="flex items-center text-sm text-gray-600">
                <Filter className="h-4 w-4 mr-1" />
                Sorted by relevance
              </div>
            </div>

            <div className="grid gap-6">
              {results.map((result, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2 flex items-center">
                          {result.name}
                          <div className="ml-3 flex items-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                            <span className="text-sm font-normal text-green-600">
                              {result.relevance}% match
                            </span>
                          </div>
                        </CardTitle>
                        <CardDescription className="flex items-center text-base">
                          <MapPin className="h-4 w-4 mr-1" />
                          {result.location}
                        </CardDescription>
                      </div>
                      <div className="flex flex-col gap-2">
                        <Badge className="bg-amber-100 text-amber-800 border-amber-300">
                          {result.category}
                        </Badge>
                        <Badge variant="outline">
                          {result.tradition}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {result.description}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          Founded {result.founded}
                        </div>
                        <div className="flex items-center">
                          <Star className="h-4 w-4 mr-1 text-yellow-500" />
                          Highly rated
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <MapPin className="h-4 w-4 mr-1" />
                          View on Map
                        </Button>
                        <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white">
                          <Book className="h-4 w-4 mr-1" />
                          Learn More
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* No Results */}
        {results.length === 0 && !loading && query && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
            <p className="text-gray-600 mb-4">
              Try different keywords or browse our suggestions above
            </p>
            <Button 
              onClick={() => {
                setQuery('')
                setResults([])
              }}
              variant="outline"
            >
              Clear Search
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}