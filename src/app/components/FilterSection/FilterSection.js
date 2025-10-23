import React from "react";
import "./FilterSection.css";

export default function FilterSection({ toggleFilters }) {
  return (
    <div className="filter-section">
      <div>
        <span className="items-count">69 ITEMS</span>
        <span className="hide-filter" onClick={toggleFilters}>  - HIDE FILTER</span>
      </div>
      <div className="sort-dropdown">
        <select id="sortSelect">
          <option>RECOMMENDED ▼</option>
          <option>NEWEST FIRST  ▼</option>
          <option>POPULAR ▼</option>
          <option>PRICE: HIGH TO LOW ▼</option>
          <option>PRICE: LOW TO HIGH ▼</option>
        </select>
      </div>
    </div>
  );
}