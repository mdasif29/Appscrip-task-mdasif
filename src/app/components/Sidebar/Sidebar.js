import React from "react";
import "./Sidebar.css";

export default function Sidebar({ toggleFilterSection }) {
  return (
    <aside className="sidebar" id="sidebar">
      <div className="filter-group">
        <div className="filter-option">
          <input type="checkbox" id="customizable" />
          <label htmlFor="customizable">CUSTOMIZABLE</label>
        </div>
      </div>

      {["IDEAL FOR", "OCCASION", "WORK", "FABRIC", "SEGMENT", "SUITABLE FOR", "RAW MATERIALS"].map((title, i) => (
        <div className="filter-group" key={i}>
          <div className="filter-header" onClick={toggleFilterSection}>
            <h3>{title}</h3>
            <span>▼</span>
          </div>
          <div className="filter-options">
            <div className="filter-option">
              <input type="checkbox" id={`all-${i}`} />
              <label htmlFor={`all-${i}`}>All</label>
            </div>
            <div className="filter-option">
              <input type="checkbox" id={`men-${i}`} />
              <label htmlFor={`men-${i}`}>Men</label>
            </div>
            <div className="filter-option">
              <input type="checkbox" id={`women-${i}`} />
              <label htmlFor={`women-${i}`}>Women</label>
            </div>
            <div className="filter-option">
              <input type="checkbox" id={`kids-${i}`} />
              <label htmlFor={`kids-${i}`}>Baby & Kids</label>
            </div>
          </div>
        </div>
      ))}
    </aside>
  );
}