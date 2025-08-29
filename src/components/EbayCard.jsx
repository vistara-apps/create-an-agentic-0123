import React from 'react'
import { Smartphone } from 'lucide-react'
import './EbayCard.css'

const EbayCard = () => {
  return (
    <div className="ebay-card">
      <div className="ebay-card-inner">
        <div className="ebay-logo-section">
          <div className="ebay-icon">
            <div className="icon-background">
              <div className="color-segment green"></div>
              <div className="color-segment yellow"></div>
              <div className="color-segment red"></div>
              <div className="color-segment blue"></div>
            </div>
            <Smartphone className="phone-icon" size={24} />
          </div>
          <h3 className="ebay-title">Ebay</h3>
        </div>
        <div className="status-indicator">
          <div className="status-dot"></div>
          <span className="status-text">Active Status</span>
        </div>
      </div>
      <div className="dashed-border"></div>
    </div>
  )
}

export default EbayCard