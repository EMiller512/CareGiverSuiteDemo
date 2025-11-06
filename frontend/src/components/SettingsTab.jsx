import React, { useState } from 'react'
import { Activity, Heart, Moon, Pill, Droplet, Smile, Brain, AlertTriangle, TrendingUp, GripVertical, Home, ArrowLeft } from 'lucide-react'
import MoodGaugeIcon from './MoodGaugeIcon'
import './SettingsTab.css'

const TILE_CATEGORIES = {
  vitals: { id: 'vitals', title: 'Vitals', icon: Heart, color: '#3b82f6' },
  activity: { id: 'activity', title: 'Activity', icon: Activity, color: '#10b981' },
  falls: { id: 'falls', title: 'Falls', icon: AlertTriangle, color: '#ef4444' },
  sleep: { id: 'sleep', title: 'Sleep', icon: Moon, color: '#8b5cf6' },
  medication: { id: 'medication', title: 'Medication', icon: Pill, color: '#f59e0b' },
  nutrition: { id: 'nutrition', title: 'Nutrition', icon: TrendingUp, color: '#ec4899' },
  hydration: { id: 'hydration', title: 'Hydration', icon: Droplet, color: '#06b6d4' },
  mood: { id: 'mood', title: 'Mood', icon: MoodGaugeIcon, color: '#8b5cf6' },
  cognition: { id: 'cognition', title: 'Cognition', icon: Brain, color: '#6366f1' }
}

const POSITION_LABELS = {
  0: 'Top Left',
  1: 'Top Right',
  2: 'Bottom Left',
  3: 'Bottom Right'
}

const SettingsTab = ({ selectedTiles, onSave, onNavigate }) => {
  const [localSelectedTiles, setLocalSelectedTiles] = useState([...selectedTiles])
  const [draggedItem, setDraggedItem] = useState(null)
  const [draggedFromPosition, setDraggedFromPosition] = useState(null)
  const [touchStartPos, setTouchStartPos] = useState(null)
  const [draggedElement, setDraggedElement] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [currentDropTarget, setCurrentDropTarget] = useState(null)

  const handleCheckboxChange = (categoryId) => {
    if (localSelectedTiles.includes(categoryId)) {
      // Remove the tile
      setLocalSelectedTiles(localSelectedTiles.filter(id => id !== categoryId))
    } else {
      // Add the tile if less than 4 selected
      if (localSelectedTiles.length < 4) {
        setLocalSelectedTiles([...localSelectedTiles, categoryId])
      }
    }
  }
  const handleDragStart = (e, categoryId, position) => {
    setDraggedItem(categoryId)
    setDraggedFromPosition(position)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e, targetPosition) => {
    e.preventDefault()
    
    if (draggedItem === null || draggedFromPosition === null) return
    
    const newTiles = [...localSelectedTiles]
    const sourceItem = newTiles[draggedFromPosition]
    const targetItem = newTiles[targetPosition]
    
    // Swap positions
    newTiles[targetPosition] = sourceItem
    newTiles[draggedFromPosition] = targetItem
    
    setLocalSelectedTiles(newTiles)
    setDraggedItem(null)
    setDraggedFromPosition(null)
  }

  const handleDragEnd = () => {
    // Re-enable text selection if drag is cancelled
    document.body.style.userSelect = ''
    setDraggedItem(null)
    setDraggedFromPosition(null)
  }

  const handleSave = () => {
    if (onSave) {
      onSave(localSelectedTiles)
    }
  }

  const handleReset = () => {
    setLocalSelectedTiles(['vitals', 'activity', 'sleep', 'medication'])
  }

  // Touch event handlers for mobile drag-and-drop
  const handleTouchStart = (e, categoryId, position) => {
    // Only handle actual touch events, not mouse events
    if (!e.touches || e.touches.length === 0) return
    
    const touch = e.touches[0]
    setTouchStartPos({ x: touch.clientX, y: touch.clientY })
    setDraggedItem(categoryId)
    setDraggedFromPosition(position)
    setDraggedElement(e.currentTarget)
    setIsDragging(false) // Not dragging yet, just touched
    
    // Disable text selection and context menu
    document.body.style.userSelect = 'none'
    document.body.style.webkitUserSelect = 'none'
    document.body.style.webkitTouchCallout = 'none'
  }

  const handleTouchMove = (e) => {
    if (!draggedItem || !touchStartPos) return
    // Only handle actual touch events
    if (!e.touches || e.touches.length === 0) return
    
    const touch = e.touches[0]
    const deltaX = touch.clientX - touchStartPos.x
    const deltaY = touch.clientY - touchStartPos.y
    const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY)
    
    // Only start dragging if moved more than 10 pixels (prevents accidental drags)
    if (distance > 10) {
      e.preventDefault() // Prevent scrolling only when actually dragging
      
      if (!isDragging) {
        setIsDragging(true)
        // Highlight the source tile when drag starts
        if (draggedElement) {
          draggedElement.classList.add('drag-source-highlight')
        }
      }
      
      // Visual feedback: move the dragged element
      if (draggedElement) {
        draggedElement.style.transform = `translate(${deltaX}px, ${deltaY}px)`
        draggedElement.style.opacity = '0.8'
        draggedElement.style.zIndex = '1000'
        
        // Detect and highlight the drop target based on overlap
        const draggedRect = draggedElement.getBoundingClientRect()
        const draggedArea = draggedRect.width * draggedRect.height
        const allTiles = document.querySelectorAll('.arrangement-tile')
        
        let maxOverlap = 0
        let targetTile = null
        
        // Calculate overlap with each tile
        allTiles.forEach(tile => {
          if (tile === draggedElement) return // Skip the dragged tile itself
          
          const tileRect = tile.getBoundingClientRect()
          
          // Calculate intersection rectangle
          const overlapLeft = Math.max(draggedRect.left, tileRect.left)
          const overlapRight = Math.min(draggedRect.right, tileRect.right)
          const overlapTop = Math.max(draggedRect.top, tileRect.top)
          const overlapBottom = Math.min(draggedRect.bottom, tileRect.bottom)
          
          // Calculate overlap area
          const overlapWidth = Math.max(0, overlapRight - overlapLeft)
          const overlapHeight = Math.max(0, overlapBottom - overlapTop)
          const overlapArea = overlapWidth * overlapHeight
          
          if (overlapArea > maxOverlap) {
            maxOverlap = overlapArea
            targetTile = tile
          }
        })
        
        // Calculate overlap percentage (relative to dragged tile size)
        const overlapPercentage = draggedArea > 0 ? (maxOverlap / draggedArea) : 0
        
        // Hysteresis thresholds to prevent flickering at boundaries
        const ADD_THRESHOLD = 0.25  // Add highlight when overlap exceeds 25%
        const REMOVE_THRESHOLD = 0.15  // Remove highlight when overlap drops below 15%
        
        // Handle highlight changes with hysteresis
        if (currentDropTarget) {
          // Already have a target highlighted
          if (targetTile === currentDropTarget) {
            // Same target - only remove if overlap drops below lower threshold
            if (overlapPercentage < REMOVE_THRESHOLD) {
              currentDropTarget.classList.remove('drop-target-highlight')
              setCurrentDropTarget(null)
            }
          } else {
            // Different target - remove old highlight
            currentDropTarget.classList.remove('drop-target-highlight')
            // Add new highlight only if it exceeds upper threshold
            if (targetTile && overlapPercentage > ADD_THRESHOLD) {
              targetTile.classList.add('drop-target-highlight')
              setCurrentDropTarget(targetTile)
            } else {
              setCurrentDropTarget(null)
            }
          }
        } else {
          // No current target - add highlight only if overlap exceeds upper threshold
          if (targetTile && overlapPercentage > ADD_THRESHOLD) {
            targetTile.classList.add('drop-target-highlight')
            setCurrentDropTarget(targetTile)
          }
        }
      }
    }
  }

  const handleTouchEnd = (e) => {
    if (!draggedItem || !draggedElement) return
    // Only handle actual touch events
    if (!e.changedTouches || e.changedTouches.length === 0) return
    
    // Remove source highlight
    draggedElement.classList.remove('drag-source-highlight')
    
    // Only swap if user actually dragged (moved more than threshold)
    if (isDragging) {
      e.preventDefault()
      
      // Find which tile has the most overlap with the dragged tile
      const draggedRect = draggedElement.getBoundingClientRect()
      const draggedArea = draggedRect.width * draggedRect.height
      const allTiles = Array.from(document.querySelectorAll('.arrangement-tile'))
      
      let maxOverlap = 0
      let targetPosition = -1
      
      allTiles.forEach((tile, index) => {
        if (tile === draggedElement) return // Skip the dragged tile itself
        
        const tileRect = tile.getBoundingClientRect()
        
        // Calculate intersection rectangle
        const overlapLeft = Math.max(draggedRect.left, tileRect.left)
        const overlapRight = Math.min(draggedRect.right, tileRect.right)
        const overlapTop = Math.max(draggedRect.top, tileRect.top)
        const overlapBottom = Math.min(draggedRect.bottom, tileRect.bottom)
        
        // Calculate overlap area
        const overlapWidth = Math.max(0, overlapRight - overlapLeft)
        const overlapHeight = Math.max(0, overlapBottom - overlapTop)
        const overlapArea = overlapWidth * overlapHeight
        
        if (overlapArea > maxOverlap) {
          maxOverlap = overlapArea
          targetPosition = index
        }
      })
      
      // Calculate overlap percentage and only proceed if it exceeds 20% threshold
      const overlapPercentage = draggedArea > 0 ? (maxOverlap / draggedArea) : 0
      if (overlapPercentage <= 0.20) {
        targetPosition = -1
      }
      
      console.log('Max overlap area:', maxOverlap)
      console.log('Target position:', targetPosition, 'Source position:', draggedFromPosition)
      console.log('Number of tiles:', allTiles.length)
      
      // Swap tiles if a valid target was found and it's different from source
      if (targetPosition !== -1 && targetPosition !== draggedFromPosition) {
        console.log('Swapping tiles!')
        
        // Get references to both tiles before swap
        const allTiles = document.querySelectorAll('.arrangement-tile')
        const sourceTile = allTiles[draggedFromPosition]
        const targetTileElement = allTiles[targetPosition]
        
        if (sourceTile && targetTileElement) {
          // Get current visual position of source tile (where it was dropped)
          const sourceCurrentRect = sourceTile.getBoundingClientRect()
          
          // Get grid positions (where tiles are in the DOM without transforms)
          sourceTile.style.transition = 'none'
          targetTileElement.style.transition = 'none'
          sourceTile.style.transform = ''
          targetTileElement.style.transform = ''
          
          const sourceGridRect = sourceTile.getBoundingClientRect()
          const targetGridRect = targetTileElement.getBoundingClientRect()
          
          // Calculate where source tile currently is relative to its grid position
          const sourceCurrentDeltaX = sourceCurrentRect.left - sourceGridRect.left
          const sourceCurrentDeltaY = sourceCurrentRect.top - sourceGridRect.top
          
          // Set source tile to its current dragged position
          sourceTile.style.transform = `translate(${sourceCurrentDeltaX}px, ${sourceCurrentDeltaY}px)`
          
          // Target tile starts at its grid position (no transform needed)
          
          // Keep highlights during swap
          sourceTile.classList.add('swapping-source')
          targetTileElement.classList.add('swapping-target')
          
          // Keep dragged element visible
          draggedElement.style.opacity = '1'
          draggedElement.style.zIndex = '1000'
          
          // Force reflow
          void sourceTile.offsetHeight
          
          // Calculate final positions
          // Source tile: from current position to target's grid position
          const sourceFinalDeltaX = targetGridRect.left - sourceGridRect.left
          const sourceFinalDeltaY = targetGridRect.top - sourceGridRect.top
          
          // Target tile: from its grid position to source's grid position
          const targetFinalDeltaX = sourceGridRect.left - targetGridRect.left
          const targetFinalDeltaY = sourceGridRect.top - targetGridRect.top
          
          // Now animate both tiles to their destination positions
          setTimeout(() => {
            sourceTile.style.transition = 'transform 0.6s ease-in-out'
            targetTileElement.style.transition = 'transform 0.6s ease-in-out'
            sourceTile.style.transform = `translate(${sourceFinalDeltaX}px, ${sourceFinalDeltaY}px)`
            targetTileElement.style.transform = `translate(${targetFinalDeltaX}px, ${targetFinalDeltaY}px)`
          }, 10)
          
          // After slide animation completes (600ms + 10ms delay)
          setTimeout(() => {
            // Update the state while tiles are still transformed in place
            const newTiles = [...localSelectedTiles]
            const sourceItem = newTiles[draggedFromPosition]
            const targetItem = newTiles[targetPosition]
            newTiles[targetPosition] = sourceItem
            newTiles[draggedFromPosition] = targetItem
            setLocalSelectedTiles(newTiles)
            
            // Wait for React to re-render and browser to paint
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                // Query tiles at their new positions after re-render
                const updatedTiles = document.querySelectorAll('.arrangement-tile')
                const newSourceTile = updatedTiles[targetPosition]
                const newTargetTile = updatedTiles[draggedFromPosition]
                
                // Remove highlights from new positions
                if (newSourceTile) {
                  newSourceTile.classList.remove('swapping-source')
                  newSourceTile.classList.remove('drag-source-highlight')
                  newSourceTile.style.transition = 'none'
                  newSourceTile.style.transform = ''
                }
                if (newTargetTile) {
                  newTargetTile.classList.remove('swapping-target')
                  newTargetTile.classList.remove('drop-target-highlight')
                  newTargetTile.style.transition = 'none'
                  newTargetTile.style.transform = ''
                }
                
                // Remove any lingering highlights
                document.querySelectorAll('.swapping-source, .swapping-target, .drag-source-highlight, .drop-target-highlight').forEach(el => {
                  el.classList.remove('swapping-source', 'swapping-target', 'drag-source-highlight', 'drop-target-highlight')
                })
                
                // Add completion pulse animation
                setTimeout(() => {
                  if (newSourceTile) {
                    newSourceTile.classList.add('swap-complete-pulse')
                    setTimeout(() => newSourceTile.classList.remove('swap-complete-pulse'), 400)
                  }
                  if (newTargetTile) {
                    newTargetTile.classList.add('swap-complete-pulse')
                    setTimeout(() => newTargetTile.classList.remove('swap-complete-pulse'), 400)
                  }
                }, 10)
              })
            })
          }, 610)
        }
      } else {
        console.log('No swap - same position or invalid target')
        // Animate dragged tile back to original position
        draggedElement.style.transition = 'transform 0.3s ease, opacity 0.3s ease'
        draggedElement.style.transform = ''
        draggedElement.style.opacity = ''
        setTimeout(() => {
          draggedElement.style.transition = ''
          draggedElement.style.zIndex = ''
        }, 300)
      }
    }
    
    // Remove drop target highlight
    if (currentDropTarget) {
      currentDropTarget.classList.remove('drop-target-highlight')
      setCurrentDropTarget(null)
    }
    
    // Re-enable text selection
    document.body.style.userSelect = ''
    document.body.style.webkitUserSelect = ''
    document.body.style.webkitTouchCallout = ''
    
    // Reset state
    setDraggedItem(null)
    setDraggedFromPosition(null)
    setTouchStartPos(null)
    setDraggedElement(null)
    setIsDragging(false)
  }

  return (
    <div className="settings-tab">
      <div className="settings-header">
        <button className="icon-button" onClick={() => onNavigate && onNavigate('summary')} title="Go Back">
          <ArrowLeft size={24} />
        </button>
        <h2 className="settings-title">Customize Your Dashboard</h2>
        <button className="icon-button" onClick={() => onNavigate && onNavigate('summary')} title="Go Home">
          <Home size={24} />
        </button>
      </div>
      <div className="settings-content">
      {/* Tile Selection */}
      <div className="settings-section">
        <h3>Select Tiles ({localSelectedTiles.length}/4)</h3>
        <p className="section-description">Choose up to 4 tiles to display on your dashboard</p>
        <div className="tile-selection-grid">
          {Object.values(TILE_CATEGORIES).map((category) => {
            const Icon = category.icon
            const isSelected = localSelectedTiles.includes(category.id)
            const isDisabled = !isSelected && localSelectedTiles.length >= 4

            return (
              <label
                key={category.id}
                className={`tile-checkbox-item ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => handleCheckboxChange(category.id)}
                  disabled={isDisabled}
                />
                <div className="tile-checkbox-content">
                  {category.id === 'mood' ? (
                    <MoodGaugeIcon size={24} color={category.color} context="setup" />
                  ) : (
                    <Icon size={24} color={category.color} style={{ color: category.color }} />
                  )}
                  <span>{category.title}</span>
                </div>
              </label>
            )
          })}
        </div>
      </div>

      {/* Tile Arrangement */}
      {localSelectedTiles.length === 4 && (
        <div className="settings-section">
          <h3>Arrange Tile Positions</h3>
          <p className="section-description">Drag and drop tiles to rearrange their positions</p>
          
          <div className="tile-arrangement-grid">
            {localSelectedTiles.map((categoryId, index) => {
              const category = TILE_CATEGORIES[categoryId]
              const Icon = category.icon

              return (
                <div
                  key={index}
                  className="arrangement-tile"
                  draggable
                  onDragStart={(e) => handleDragStart(e, categoryId, index)}
                  onDragOver={handleDragOver}
                  onDrop={(e) => handleDrop(e, index)}
                  onDragEnd={handleDragEnd}
                  onTouchStart={(e) => handleTouchStart(e, categoryId, index)}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  <div className="arrangement-tile-header">
                    <span className="position-label">{POSITION_LABELS[index]}</span>
                    <GripVertical size={20} className="drag-handle" />
                  </div>
                  <div className="arrangement-tile-content">
                    {category.id === 'mood' ? (
                      <MoodGaugeIcon size={32} color={category.color} context="setup" />
                    ) : (
                      <Icon size={32} color={category.color} style={{ color: category.color }} />
                    )}
                    <span className="arrangement-tile-title">{category.title}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="settings-actions">
        <button className="settings-button reset-button" onClick={handleReset}>
          Reset to Default
        </button>
        <button 
          className="settings-button save-button" 
          onClick={handleSave}
          disabled={localSelectedTiles.length !== 4}
        >
          Save Changes
        </button>
      </div>

      {localSelectedTiles.length < 4 && (
        <div className="settings-warning">
          ⚠️ Please select exactly 4 tiles to display on your dashboard
        </div>
      )}
      </div>
    </div>
  )
}

export default SettingsTab

