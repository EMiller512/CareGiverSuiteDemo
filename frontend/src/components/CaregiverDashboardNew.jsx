import React, { useState, useEffect } from 'react'
import { Menu, X, Home, Settings, HelpCircle, LogOut, Users, BookOpen, MapPin, MessageCircle, User, FileText, Info } from 'lucide-react'
import CaregiverSummaryNew from './CaregiverSummaryNew'
import TileDetailView from './TileDetailView'
import SettingsTab from './SettingsTab'
import GenericPage from './GenericPage'
import './CaregiverDashboardNew.css'

const CaregiverDashboardNew = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState('summary') // 'summary', 'detail', 'trends', 'settings', 'help'
  const [selectedTiles, setSelectedTiles] = useState(['vitals', 'activity', 'sleep', 'medication'])
  const [detailCategory, setDetailCategory] = useState(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('home')

  // Scroll to top when component mounts or view changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView])

  const handleNavigateToDetail = (categoryId) => {
    setDetailCategory(categoryId)
    setCurrentView('detail')
  }

  const handleReturnToSummary = () => {
    setCurrentView('summary')
    setDetailCategory(null)
    setActiveTab('home')
  }

  const handleSaveSettings = (newTiles) => {
    setSelectedTiles(newTiles)
    setCurrentView('summary')
    setActiveTab('home')
    alert('Dashboard settings saved successfully!')
  }

  const handleMenuItemClick = (view) => {
    setCurrentView(view)
    setIsMenuOpen(false)
    
    // Update active tab based on view
    if (view === 'summary') setActiveTab('home')
    else if (view === 'trends') setActiveTab('trends')
    else if (view === 'settings') setActiveTab('settings')
    else if (view === 'help') setActiveTab('help')
  }

  const handleTabClick = (tab) => {
    setActiveTab(tab)
    
    // Map tabs to views
    if (tab === 'home') setCurrentView('summary')
    else if (tab === 'trends') setCurrentView('trends')
    else if (tab === 'settings') setCurrentView('settings')
    else if (tab === 'help') setCurrentView('help')
  }

  const renderContent = () => {
    switch (currentView) {
      case 'summary':
        return (
          <CaregiverSummaryNew 
            selectedTiles={selectedTiles}
            onNavigateToDetail={handleNavigateToDetail}
          />
        )
      
      case 'detail':
        return (
          <TileDetailView 
            categoryId={detailCategory}
            onReturn={handleReturnToSummary}
          />
        )
      
      case 'about':
        return (
          <GenericPage 
            title="About"
            description="Learn about our company, meet our leadership team, and explore career opportunities. We are dedicated to providing innovative solutions for family caregivers."
            onNavigate={setCurrentView}
          />
        )
      
      case 'coordination':
        return (
          <GenericPage 
            title="Caregiver Coordination"
            description="Access group calendar and messaging tools to coordinate care with other caregivers associated with your account. Stay connected and organized."
            onNavigate={setCurrentView}
          />
        )
      
      case 'knowledge':
        return (
          <GenericPage 
            title="Caregiver Knowledge Center"
            description="Explore helpful content including videos, articles, and external resources to support your caregiving journey. Learn best practices and expert advice."
            onNavigate={setCurrentView}
          />
        )
      
      case 'resources':
        return (
          <GenericPage 
            title="Caregiver Resources"
            description="Find local community resources to support your caregiving needs. Connect with services, support groups, and assistance programs in your area."
            onNavigate={setCurrentView}
          />
        )
      
      case 'community':
        return (
          <GenericPage 
            title="Caregiver Community"
            description="Connect with other caregivers in our social network. Share experiences, exchange helpful information, and find support from those who understand."
            onNavigate={setCurrentView}
          />
        )
      
      case 'profile':
        return (
          <GenericPage 
            title="Profile"
            description="Manage your caregiver profile and provide information about yourself and your parent or parents. Keep your care information up to date."
            onNavigate={setCurrentView}
          />
        )
      
      case 'blog':
        return (
          <GenericPage 
            title="Blog"
            description="Read the latest articles, tips, and insights from our team. Stay informed about caregiving topics, product updates, and industry news."
            onNavigate={setCurrentView}
          />
        )
      
      case 'settings':
        return (
          <SettingsTab 
            selectedTiles={selectedTiles}
            onSave={handleSaveSettings}
            onNavigate={setCurrentView}
          />
        )
      
      case 'help':
        return (
          <GenericPage
            title="Help & Support"
            icon={HelpCircle}
            description="User guide and support resources will be available here. Find answers to common questions, access tutorials, and get assistance with using the Caregiver Suite."
            onNavigate={setCurrentView}
          />
        )
      
      default:
        return null
    }
  }

  return (
    <div className="caregiver-dashboard-new">
      {/* Top Navigation Bar */}
      {currentView !== 'detail' && (
        <header className="dashboard-header">
          <button 
            className="menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          
          <h1 className="dashboard-title">Caregiver Suite</h1>
          
          <button className="logout-button" onClick={onLogout}>
            <LogOut size={20} />
          </button>
        </header>
      )}

      {/* Dropdown Menu */}
      {isMenuOpen && currentView !== 'detail' && (
        <nav className="dropdown-menu">
          <button 
            className={`menu-item ${currentView === 'about' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('about')}
          >
            <Info size={20} />
            <span>About</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'summary' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('summary')}
          >
            <Home size={20} />
            <span>Home/Dashboard</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'coordination' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('coordination')}
          >
            <Users size={20} />
            <span>Caregiver Coordination</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'knowledge' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('knowledge')}
          >
            <BookOpen size={20} />
            <span>Caregiver Knowledge Center</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'resources' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('resources')}
          >
            <MapPin size={20} />
            <span>Caregiver Resources</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'community' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('community')}
          >
            <MessageCircle size={20} />
            <span>Caregiver Community</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'settings' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('settings')}
          >
            <Settings size={20} />
            <span>Setup</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'profile' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('profile')}
          >
            <User size={20} />
            <span>Profile</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'help' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('help')}
          >
            <HelpCircle size={20} />
            <span>Help</span>
          </button>
          <button 
            className={`menu-item ${currentView === 'blog' ? 'active' : ''}`}
            onClick={() => handleMenuItemClick('blog')}
          >
            <FileText size={20} />
            <span>Blog</span>
          </button>
          <div className="menu-divider"></div>
          <button className="menu-item logout-item" onClick={onLogout}>
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </nav>
      )}

      {/* Main Content Area */}
      <main className="dashboard-content">
        {renderContent()}
      </main>

      {/* Bottom Navigation Grid - Only on Dashboard */}
      {currentView === 'summary' && (
        <nav className="bottom-nav-grid">
          <button 
            className="nav-grid-item"
            onClick={() => handleMenuItemClick('coordination')}
          >
            <Users size={25} />
            <span>Caregiver Coordination</span>
          </button>
          <button 
            className="nav-grid-item"
            onClick={() => handleMenuItemClick('knowledge')}
          >
            <BookOpen size={25} />
            <span>Caregiver Knowledge Center</span>
          </button>
          <button 
            className="nav-grid-item"
            onClick={() => handleMenuItemClick('resources')}
          >
            <MapPin size={25} />
            <span>Caregiver Resources</span>
          </button>
          <button 
            className="nav-grid-item"
            onClick={() => handleMenuItemClick('community')}
          >
            <MessageCircle size={25} />
            <span>Caregiver Community</span>
          </button>
          <button 
            className="nav-grid-item"
            onClick={() => handleMenuItemClick('settings')}
          >
            <Settings size={25} />
            <span>Setup</span>
          </button>
          <button 
            className="nav-grid-item"
            onClick={() => handleMenuItemClick('help')}
          >
            <HelpCircle size={25} />
            <span>Help</span>
          </button>
        </nav>
      )}
    </div>
  )
}

export default CaregiverDashboardNew

