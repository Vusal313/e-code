import React from "react";
import "./EKodTable.css";

function EKodTable({ eKodlar }) {
  const getStatusIcon = (halalliq) => {
    if (halalliq.includes("Haram")) {
      return "❌";
    } else if (halalliq.includes("şübhəli")) {
      return "⚠️";
    } else {
      return "✅";
    }
  };

  const getStatusClass = (halalliq) => {
    if (halalliq.includes("Haram")) {
      return "status-haram";
    } else if (halalliq.includes("şübhəli")) {
      return "status-subheli";
    } else {
      return "status-halal";
    }
  };

  if (eKodlar.length === 0) {
    return (
      <div className="empty-state">
        <p>
          Nəticə tapılmadı. Zəhmət olmasa axtarış kriteriyalarını dəyişdirin.
        </p>
      </div>
    );
  }

  return (
    <>
      {/* Mobil üçün Card Layout */}
      <div className="card-container">
        {eKodlar.map((kod, index) => (
          <div
            key={index}
            className={`ekod-card ${getStatusClass(kod.halalliq)}`}
          >
            <div className="card-header">
              <span className="card-kod">{kod.kod}</span>
              <span className={`card-status ${getStatusClass(kod.halalliq)}`}>
                {getStatusIcon(kod.halalliq)} {kod.halalliq}
              </span>
            </div>
            <div className="card-body">
              <div className="card-title">{kod.adi}</div>
              <div className="card-menbe">🌿 Mənbə: {kod.menbe}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Desktop üçün Table Layout */}
      <div className="table-container">
        <table className="ekod-table">
          <thead>
            <tr>
              <th>Kod</th>
              <th>Adı</th>
              <th>Mənbə</th>
              <th>Halallıq</th>
            </tr>
          </thead>
          <tbody>
            {eKodlar.map((kod, index) => (
              <tr key={index} className="table-row">
                <td className="kod-cell">
                  <strong>{kod.kod}</strong>
                </td>
                <td className="adi-cell">{kod.adi}</td>
                <td className="menbe-cell">{kod.menbe}</td>
                <td className={`halalliq-cell ${getStatusClass(kod.halalliq)}`}>
                  <span className="status-icon">
                    {getStatusIcon(kod.halalliq)}
                  </span>
                  <span className="status-text">{kod.halalliq}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default EKodTable;
