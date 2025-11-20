import React from 'react'
import './FilterButtons.css'

function FilterButtons({ filterStatus, filterSource, onStatusChange, onSourceChange }) {
  return (
    <div className="filter-buttons">
      <div className="filter-group">
        <label className="filter-label">Halallıq Statusu:</label>
        <div className="button-group">
          <button
            className={`filter-btn ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => onStatusChange('all')}
          >
            Hamısı
          </button>
          <button
            className={`filter-btn ${filterStatus === 'halal' ? 'active' : ''}`}
            onClick={() => onStatusChange('halal')}
          >
            ✅ Halal
          </button>
          <button
            className={`filter-btn ${filterStatus === 'haram' ? 'active' : ''}`}
            onClick={() => onStatusChange('haram')}
          >
            ❌ Haram
          </button>
          <button
            className={`filter-btn ${filterStatus === 'subheli' ? 'active' : ''}`}
            onClick={() => onStatusChange('subheli')}
          >
            ⚠️ Şübhəli
          </button>
        </div>
      </div>

      <div className="filter-group">
        <label className="filter-label">Mənbə:</label>
        <div className="button-group">
          <button
            className={`filter-btn ${filterSource === 'all' ? 'active' : ''}`}
            onClick={() => onSourceChange('all')}
          >
            Hamısı
          </button>
          <button
            className={`filter-btn ${filterSource === 'bitki' ? 'active' : ''}`}
            onClick={() => onSourceChange('bitki')}
          >
            🌿 Bitki
          </button>
          <button
            className={`filter-btn ${filterSource === 'sintetik' ? 'active' : ''}`}
            onClick={() => onSourceChange('sintetik')}
          >
            ⚗️ Sintetik
          </button>
          <button
            className={`filter-btn ${filterSource === 'həşərat' ? 'active' : ''}`}
            onClick={() => onSourceChange('həşərat')}
          >
            🐛 Həşərat
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilterButtons

