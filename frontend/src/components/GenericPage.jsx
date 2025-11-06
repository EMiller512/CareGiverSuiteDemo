import React from 'react'
import { Home, ArrowLeft } from 'lucide-react'
import './GenericPage.css'

const GenericPage = ({ title, description, onNavigate }) => {
  return (
    <div className="generic-page">
      <div className="page-header">
        <button className="icon-button" onClick={() => onNavigate && onNavigate('summary')} title="Go Back">
          <ArrowLeft size={24} />
        </button>
        <h1>{title}</h1>
        <button className="icon-button" onClick={() => onNavigate && onNavigate('summary')} title="Go Home">
          <Home size={24} />
        </button>
      </div>
      <div className="page-content">
        <p className="page-description">{description}</p>
      </div>
    </div>
  )
}

export default GenericPage

