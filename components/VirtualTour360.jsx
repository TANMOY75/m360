'use client'

import { useState, useEffect, useRef } from 'react'
import { X, Play, Pause, RotateCcw, Maximize, Info, Camera } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export default function VirtualTour360({ monastery, onClose }) {
  const [isLoading, setIsLoading] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const [rotation, setRotation] = useState(0)
  const canvasRef = useRef(null)
  const animationRef = useRef(null)

  // Demo 360° scenes for different monasteries
  const tourScenes = {
    '1': {
      name: 'Main Prayer Hall',
      description: 'The magnificent prayer hall with golden Buddha statues and intricate murals.',
      image: monastery.image,
      hotspots: [
        { x: 30, y: 40, title: 'Golden Buddha', description: 'The central Buddha statue made of gold' },
        { x: 70, y: 60, title: 'Prayer Wheels', description: 'Traditional Tibetan prayer wheels' },
        { x: 50, y: 20, title: 'Ceiling Art', description: 'Ancient murals depicting Buddhist teachings' }
      ]
    },
    '2': {
      name: 'Mountain Vista',
      description: 'Breathtaking view of Kanchenjunga from the monastery terrace.',
      image: monastery.image,
      hotspots: [
        { x: 20, y: 45, title: 'Kanchenjunga Peak', description: 'The third highest mountain in the world' },
        { x: 80, y: 70, title: 'Valley View', description: 'The lush valley below the monastery' }
      ]
    }
  }

  const currentScene = tourScenes[monastery.id] || tourScenes['1']

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (isPlaying) {
      const animate = () => {
        setRotation(prev => (prev + 0.5) % 360)
        animationRef.current = requestAnimationFrame(animate)
      }
      animationRef.current = requestAnimationFrame(animate)
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying])

  const handleReset = () => {
    setRotation(0)
    setIsPlaying(false)
  }

  const handleFullscreen = () => {
    if (canvasRef.current) {
      if (canvasRef.current.requestFullscreen) {
        canvasRef.current.requestFullscreen()
      }
    }
  }

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black z-50 flex items-center justify-center">
        <div className="text-center text-white">
          <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold mb-2">Loading Virtual Tour</h2>
          <p className="text-gray-300">Preparing immersive experience...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <header className="bg-black/80 backdrop-blur-sm text-white p-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">{monastery.name}</h1>
          <p className="text-sm text-gray-300">{currentScene.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={() => setShowInfo(!showInfo)}
          >
            <Info className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Tour View */}
      <div className="flex-1 relative overflow-hidden">
        <div 
          ref={canvasRef}
          className="w-full h-full relative bg-gradient-to-b from-blue-900 to-blue-600"
          style={{
            background: `url('${currentScene.image}') center/cover`,
            transform: `rotate(${rotation * 0.1}deg)`,
            transformOrigin: 'center center',
          }}
        >
          {/* Simulated 360° overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent"></div>
          
          {/* Interactive Hotspots */}
          {currentScene.hotspots.map((hotspot, index) => (
            <div
              key={index}
              className="absolute group cursor-pointer"
              style={{ 
                left: `${hotspot.x}%`, 
                top: `${hotspot.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
            >
              <div className="w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <div className="w-4 h-4 bg-white rounded-full"></div>
              </div>
              <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-black/80 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="font-medium">{hotspot.title}</div>
                <div className="text-xs text-gray-300">{hotspot.description}</div>
              </div>
            </div>
          ))}

          {/* Center Navigation Indicator */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 border-2 border-white/50 rounded-full flex items-center justify-center backdrop-blur-sm">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Info Panel */}
        {showInfo && (
          <div className="absolute top-4 left-4 w-80">
            <Card className="bg-black/80 backdrop-blur-sm border-gray-700">
              <CardContent className="p-4 text-white">
                <h3 className="font-bold mb-2">{currentScene.name}</h3>
                <p className="text-sm text-gray-300 mb-4">{currentScene.description}</p>
                <div className="space-y-2">
                  <div className="text-xs text-gray-400">Hotspots in this scene:</div>
                  {currentScene.hotspots.map((hotspot, index) => (
                    <div key={index} className="text-xs">
                      <span className="text-amber-400">• {hotspot.title}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="bg-black/80 backdrop-blur-sm p-4 flex items-center justify-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? 'Pause' : 'Auto Rotate'}
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20"
          onClick={handleReset}
        >
          <RotateCcw className="h-4 w-4" />
          Reset View
        </Button>
        
        <Button
          variant="ghost"
          size="sm"
          className="text-white hover:bg-white/20"
          onClick={handleFullscreen}
        >
          <Maximize className="h-4 w-4" />
          Fullscreen
        </Button>

        <div className="text-white text-sm ml-4">
          <span className="text-gray-400">Rotation:</span> {Math.round(rotation)}°
        </div>
      </div>

      {/* Navigation Instructions */}
      <div className="absolute bottom-20 right-4 bg-black/60 backdrop-blur-sm text-white p-3 rounded-lg text-xs max-w-xs">
        <div className="font-medium mb-1">Navigation Tips:</div>
        <div>• Click hotspots to learn more</div>
        <div>• Use controls to rotate view</div>
        <div>• Click fullscreen for immersive experience</div>
      </div>
    </div>
  )
}