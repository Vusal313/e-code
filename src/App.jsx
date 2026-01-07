import React, { useState, useMemo } from "react";
import "./App.css";
import { eKodlar } from "./data/eKodlar";
import EKodTable from "./components/EKodTable";
import SearchBar from "./components/SearchBar";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredEKodlar = useMemo(() => {
    return eKodlar.filter((kod) => {
      // Axtarış filtri
      return (
        kod.kod.toLowerCase().includes(searchTerm.toLowerCase()) ||
        kod.adi.toLowerCase().includes(searchTerm.toLowerCase()) ||
        kod.menbe.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [searchTerm]);

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍽️ E-Kod Halallıq</h1>
        <p>Qida əlavələrinin halallıq statusunu yoxlayın</p>

        {/* Ana səhifəyə geri düyməsi */}
        <button
          className="back-btn"
          onClick={() =>
            (window.location.href = "https://eclectic-cucurucho-e6eb2d.netlify.app/")
          }
        >
          🔙 Ana səhifəyə qayıt
        </button>
      </header>

      <div className="app-content">
        <div className="controls">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        <div className="results-info">
          <p>
            {filteredEKodlar.length === 0
              ? "❌ Nəticə tapılmadı"
              : `✅ ${filteredEKodlar.length} nəticə tapıldı`}
          </p>
        </div>

        <EKodTable eKodlar={filteredEKodlar} />
      </div>
    </div>
  );
}

export default App;
