import React, { useState } from 'react'
import { Activity, Heart, Moon, Pill, Droplet, Smile, Brain, AlertTriangle, TrendingUp } from 'lucide-react'
import MoodGaugeIcon from './MoodGaugeIcon'
import './CaregiverSummary.css'

// Tile category definitions
const TILE_CATEGORIES = {
  vitals: {
    id: 'vitals',
    title: 'Vitals',
    icon: Heart,
    color: '#3b82f6' // blue
  },
  activity: {
    id: 'activity',
    title: 'Activity',
    icon: Activity,
    color: '#10b981' // green
  },
  falls: {
    id: 'falls',
    title: 'Falls',
    icon: AlertTriangle,
    color: '#ef4444' // red
  },
  sleep: {
    id: 'sleep',
    title: 'Sleep',
    icon: Moon,
    color: '#8b5cf6' // purple
  },
  medication: {
    id: 'medication',
    title: 'Medication',
    icon: Pill,
    color: '#f59e0b' // amber
  },
  nutrition: {
    id: 'nutrition',
    title: 'Nutrition',
    icon: TrendingUp,
    color: '#ec4899' // pink
  },
  hydration: {
    id: 'hydration',
    title: 'Hydration',
    icon: Droplet,
    color: '#06b6d4' // cyan
  },
  mood: {
    id: 'mood',
    title: 'Mood',
    icon: MoodGaugeIcon,
    color: '#8b5cf6' // purple
  },
  cognition: {
    id: 'cognition',
    title: 'Cognition',
    icon: Brain,
    color: '#6366f1' // indigo
  }
}

// Mock data for prototype
const getMockTileData = (categoryId) => {
  const mockData = {
    vitals: { value: '120/80' },
    activity: { value: '8,432 steps' },
    falls: { value: '0 today' },
    sleep: { value: '5.2 hrs' },
    medication: { value: '3/3 doses' },
    nutrition: { value: '2/3 meals' },
    hydration: { value: '4/8 glasses' },
    mood: { value: '<span style="font-size: 40px">🙂</span>' },
    cognition: { value: '3/5 answers' }
  }
  return mockData[categoryId] || { value: '--' }
}

const CaregiverSummaryNew = ({ selectedTiles, onNavigateToDetail }) => {
  // selectedTiles now comes from parent component (CaregiverDashboardNew)
  // Default fallback if not provided
  const tiles = selectedTiles || ['vitals', 'activity', 'sleep', 'medication']

  const [heartRate, setHeartRate] = useState(72) // Mock heart rate
  const [isPulsing, setIsPulsing] = useState(true) // Normal heart rate = pulsing

  const handleTileClick = (categoryId) => {
    if (onNavigateToDetail) {
      onNavigateToDetail(categoryId)
    }
  }

  const handleHeartRateClick = () => {
    if (onNavigateToDetail) {
      onNavigateToDetail('heartrate')
    }
  }

  const renderTile = (categoryId, position) => {
    const category = TILE_CATEGORIES[categoryId]
    const data = getMockTileData(categoryId)
    const Icon = category.icon

    return (
      <div
        key={categoryId}
        className={`summary-tile summary-tile-${position} tile-normal`}
        onClick={() => handleTileClick(categoryId)}
      >
        <div className="tile-icon" style={{ color: category.color }}>
          {categoryId === 'mood' ? (
            <MoodGaugeIcon size={32} color={category.color} context="dashboard" />
          ) : (
            <Icon size={32} color={category.color} />
          )}
        </div>
        <div className="tile-content">
          <h3 className="tile-title">{category.title}</h3>
          <p className="tile-value" dangerouslySetInnerHTML={{ __html: data.value }}></p>
        </div>
      </div>
    )
  }

  return (
    <div className="caregiver-summary-container">
      <div className="summary-grid">
        {/* Top-left tile */}
        {renderTile(tiles[0], 'top-left')}
        
        {/* Top-right tile */}
        {renderTile(tiles[1], 'top-right')}
        
        {/* Heart rate circle in center */}
        <div 
          className={`heart-rate-circle ${isPulsing ? 'pulse-animation' : ''}`}
          onClick={handleHeartRateClick}
        >
          <Heart className="heart-icon" size={24} />
          <div className="heart-rate-value">{heartRate || '--'}</div>
          <div className="heart-rate-label">bpm</div>
        </div>
        
        {/* Bottom-left tile */}
        {renderTile(tiles[2], 'bottom-left')}
        
        {/* Bottom-right tile */}
        {renderTile(tiles[3], 'bottom-right')}
      </div>
    </div>
  )
}

export default CaregiverSummaryNew

