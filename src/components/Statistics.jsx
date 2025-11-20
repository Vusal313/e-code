import React from 'react'
import './Statistics.css'

function Statistics({ stats }) {
  return (
    <div className="statistics">
      <div className="stat-card">
        <div className="stat-value">{stats.umumi}</div>
        <div className="stat-label">Ümumi</div>
      </div>
      <div className="stat-card stat-halal">
        <div className="stat-value">{stats.halal}</div>
        <div className="stat-label">✅ Halal</div>
      </div>
      <div className="stat-card stat-haram">
        <div className="stat-value">{stats.haram}</div>
        <div className="stat-label">❌ Haram</div>
      </div>
      <div className="stat-card stat-subheli">
        <div className="stat-value">{stats.subheli}</div>
        <div className="stat-label">⚠️ Şübhəli</div>
      </div>
    </div>
  )
}

export default Statistics

