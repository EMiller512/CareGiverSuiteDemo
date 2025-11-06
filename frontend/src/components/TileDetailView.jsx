import React from 'react'
import { ArrowLeft, X } from 'lucide-react'
import { Activity, Heart, Moon, Pill, Droplet, Smile, Brain, AlertTriangle, TrendingUp } from 'lucide-react'
import './TileDetailView.css'

const TILE_ICONS = {
  vitals: Heart,
  activity: Activity,
  falls: AlertTriangle,
  sleep: Moon,
  medication: Pill,
  nutrition: TrendingUp,
  hydration: Droplet,
  mood: Smile,
  cognition: Brain,
  heartrate: Heart
}

const TILE_TITLES = {
  vitals: 'Vitals',
  activity: 'Activity',
  falls: 'Falls',
  sleep: 'Sleep',
  medication: 'Medication',
  nutrition: 'Nutrition',
  hydration: 'Hydration',
  mood: 'Mood',
  cognition: 'Cognition',
  heartrate: 'Heart Rate'
}

const TileDetailView = ({ categoryId, onReturn }) => {
  const Icon = TILE_ICONS[categoryId] || Heart
  const title = TILE_TITLES[categoryId] || 'Detail View'

  // Mock hourly data for today
  const getMockHourlyData = () => {
    const hours = []
    for (let i = 0; i < 24; i++) {
      hours.push({
        hour: i,
        label: i === 0 ? '12 AM' : i < 12 ? `${i} AM` : i === 12 ? '12 PM' : `${i - 12} PM`,
        value: Math.floor(Math.random() * 100) + 50
      })
    }
    return hours
  }

  const getPlaceholderContent = () => {
    switch (categoryId) {
      case 'vitals':
        return {
          current: 'Blood Pressure: 120/80 mmHg',
          description: 'Current vital signs are within normal range.',
          chartTitle: 'Blood Pressure Trend - Today vs Historical Average',
          chartDescription: '[Placeholder: Line chart showing hourly blood pressure readings for today compared to 30-day average trend line]'
        }
      case 'activity':
        return {
          current: 'Steps Today: 8,432',
          description: 'Activity level is higher than usual - great progress!',
          chartTitle: 'Activity Trend - Today vs Historical Average',
          chartDescription: '[Placeholder: Bar chart showing hourly step counts for today compared to typical daily pattern]'
        }
      case 'falls':
        return {
          current: 'Falls Today: 0',
          description: 'No falls detected today.',
          chartTitle: 'Fall Detection History - Last 7 Days',
          chartDescription: '[Placeholder: Timeline showing any detected falls or near-falls in the past week]'
        }
      case 'sleep':
        return {
          current: 'Last Night: 5.2 hours',
          description: 'Sleep duration is below the recommended 7-8 hours.',
          chartTitle: 'Sleep Pattern - Today vs Historical Average',
          chartDescription: '[Placeholder: Sleep stages chart showing deep sleep, light sleep, and wake periods compared to typical pattern]'
        }
      case 'medication':
        return {
          current: 'Doses Taken: 3/3',
          description: 'All medications taken on schedule today.',
          chartTitle: 'Medication Adherence - Last 7 Days',
          chartDescription: '[Placeholder: Calendar view showing medication adherence with green checkmarks for taken doses]'
        }
      case 'nutrition':
        return {
          current: 'Meals Today: 2/3',
          description: 'Breakfast and lunch recorded, dinner pending.',
          chartTitle: 'Nutrition Trend - Today vs Historical Average',
          chartDescription: '[Placeholder: Chart showing meal timing and estimated calorie intake compared to typical pattern]'
        }
      case 'hydration':
        return {
          current: 'Water Intake: 4/8 glasses',
          description: 'Hydration is below daily goal. Reminder sent.',
          chartTitle: 'Hydration Trend - Today vs Historical Average',
          chartDescription: '[Placeholder: Bar chart showing hourly water intake compared to recommended levels]'
        }
      case 'mood':
        return {
          current: 'Mood Score: 8/10',
          description: 'Self-reported mood is positive today.',
          chartTitle: 'Mood Trend - Last 7 Days',
          chartDescription: '[Placeholder: Line chart showing daily mood scores with color coding (green=good, yellow=neutral, red=poor)]'
        }
      case 'cognition':
        return {
          current: 'Status: Normal',
          description: 'No cognitive concerns detected.',
          chartTitle: 'Cognitive Assessment - Last 30 Days',
          chartDescription: '[Placeholder: Chart showing results from periodic cognitive check-ins and memory tests]'
        }
      case 'heartrate':
        return {
          current: 'Current: 72 bpm',
          description: 'Heart rate is within normal resting range (60-100 bpm).',
          chartTitle: 'Heart Rate Trend - Today vs Historical Average',
          chartDescription: '[Placeholder: Line chart showing hourly heart rate readings with normal range shaded in green]'
        }
      default:
        return {
          current: 'Data unavailable',
          description: 'No data to display.',
          chartTitle: 'Data Trend',
          chartDescription: '[Placeholder: Chart area]'
        }
    }
  }

  const content = getPlaceholderContent()

  return (
    <div className="tile-detail-view">
      {/* Header with return buttons */}
      <div className="detail-header">
        <button className="return-button-top" onClick={onReturn}>
          <ArrowLeft size={20} />
          <span>Return to Summary</span>
        </button>
        <button className="close-button-top" onClick={onReturn}>
          <X size={24} />
        </button>
      </div>

      {/* Title section */}
      <div className="detail-title-section">
        <div className="detail-icon">
          <Icon size={40} />
        </div>
        <h1 className="detail-title">{title}</h1>
      </div>

      {/* Current status card */}
      <div className="detail-current-status">
        <h2>Current Status</h2>
        <p className="status-value">{content.current}</p>
        <p className="status-description">{content.description}</p>
      </div>

      {/* Chart section */}
      <div className="detail-chart-section">
        <h2>{content.chartTitle}</h2>
        <div className="chart-placeholder">
          <p>{content.chartDescription}</p>
        </div>
      </div>

      {/* Hourly breakdown */}
      <div className="detail-hourly-section">
        <h2>Today's Hourly Breakdown</h2>
        <div className="hourly-grid">
          {getMockHourlyData().slice(6, 22).map((hour) => (
            <div key={hour.hour} className="hourly-item">
              <div className="hourly-label">{hour.label}</div>
              <div className="hourly-bar" style={{ height: `${hour.value}%` }}></div>
              <div className="hourly-value">{hour.value}</div>
            </div>
          ))}
        </div>
        <p className="hourly-note">[Placeholder: Showing 6 AM - 10 PM hourly data]</p>
      </div>

      {/* Bottom return button */}
      <div className="detail-footer">
        <button className="return-button-bottom" onClick={onReturn}>
          <ArrowLeft size={20} />
          <span>Return to Caregiver Summary</span>
        </button>
      </div>
    </div>
  )
}

export default TileDetailView

