import React from 'react'
import { Search, Bell, Shield, User, Star, Clock, Tag } from 'lucide-react'
import './PhoneFrame.css'

const PhoneFrame = () => {
  return (
    <div className="phone-frame">
      <div className="phone-screen">
        {/* Status Bar */}
        <div className="status-bar">
          <span className="carrier">Bell</span>
          <div className="notch"></div>
          <div className="status-right">
            <span className="signal">•••</span>
            <span className="wifi">📶</span>
            <span className="battery">🔋</span>
          </div>
        </div>

        {/* Header */}
        <div className="header">
          <div className="header-left">
            <h1>Emporium</h1>
          </div>
          <div className="header-right">
            <Search size={20} />
            <Bell size={20} />
          </div>
        </div>

        {/* Main Content */}
        <div className="content">
          <div className="section-header">
            <h2>Auction Sniper</h2>
            <span className="view-all">View all</span>
          </div>

          {/* Auction Items */}
          <div className="auction-items">
            {/* Item 1 */}
            <div className="auction-item">
              <div className="item-icon blue">
                <Shield size={16} />
              </div>
              <div className="item-content">
                <div className="item-header">
                  <span className="item-title">Auction Information</span>
                  <span className="item-price">$9.00</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{width: '75%'}}></div>
                </div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="auction-item">
              <div className="item-icon purple">
                <User size={16} />
              </div>
              <div className="item-content">
                <div className="item-header">
                  <span className="item-title">Profiling Lifetimes</span>
                  <span className="item-price">$8.00</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{width: '60%'}}></div>
                </div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="auction-item">
              <div className="item-icon orange">
                <Star size={16} />
              </div>
              <div className="item-content">
                <div className="item-header">
                  <span className="item-title">Listing Method for</span>
                  <span className="item-price">$12.00</span>
                </div>
                <div className="item-subtitle">Professionals strategy and various optimal practices</div>
                <div className="progress-bar">
                  <div className="progress" style={{width: '40%'}}></div>
                </div>
              </div>
            </div>

            {/* Item 4 */}
            <div className="auction-item">
              <div className="item-icon green">
                <Clock size={16} />
              </div>
              <div className="item-content">
                <div className="item-header">
                  <span className="item-title">Priority 1B Reselling</span>
                </div>
                <div className="item-tags">
                  <span className="tag tag-red">Bidding</span>
                  <span className="tag tag-yellow">Auto</span>
                  <span className="tag tag-orange">Live</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{width: '90%'}}></div>
                </div>
              </div>
            </div>

            {/* Item 5 */}
            <div className="auction-item">
              <div className="item-icon gray">
                <Tag size={16} />
              </div>
              <div className="item-content">
                <div className="progress-bar">
                  <div className="progress" style={{width: '20%'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="bottom-nav">
          <button className="nav-button active">
            <span>Popularity</span>
          </button>
          <div className="nav-right">
            <div className="nav-icon">
              <Shield size={16} />
            </div>
            <span className="nav-text">Position Exactly</span>
            <div className="nav-toggle">
              <span>A</span>
              <div className="toggle-switch">
                <div className="toggle-slider"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhoneFrame