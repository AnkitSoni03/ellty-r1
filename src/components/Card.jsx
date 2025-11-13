import { useState } from "react";
import "./Card.css";

const Card = () => {
  const pages = ["Page 1", "Page 2", "Page 3", "Page 4"];
  const [checked, setChecked] = useState([false, false, false, false]);

  const allSelected = checked.every((c) => c === true);

  const toggleSingle = (i) => {
    const updated = [...checked];
    updated[i] = !updated[i];
    setChecked(updated);
  };

  const toggleAll = () => {
    const updated = checked.map(() => !allSelected);
    setChecked(updated);
  };

  return (
    <div className="card">

      <div className="header-row">
        <span className="header-text">All pages</span>

        <label className="checkbox-wrapper">
          <input type="checkbox" checked={allSelected} onChange={toggleAll} />
          <span className="custom-checkbox"></span>
        </label>
      </div>

      <div className="divider"></div>

      <div className="page-list">
        {pages.map((page, index) => (
          <div key={index} className="page-item">
            <span className="page-name">{page}</span>

            <label className="checkbox-wrapper">
              <input
                type="checkbox"
                checked={checked[index]}
                onChange={() => toggleSingle(index)}
              />
              <span className="custom-checkbox"></span>
            </label>
          </div>
        ))}
      </div>

      <button className="done-btn">Done</button>
    </div>
  );
};

export default Card;
