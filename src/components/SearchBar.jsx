import React from 'react'
import './SearchBar.css'

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-bar">
      <label htmlFor="search" className="search-label">
        🔍 Axtarış
      </label>
      <input
        id="search"
        type="text"
        className="search-input"
        placeholder="E-kod, ad və ya mənbəyə görə axtar..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar

