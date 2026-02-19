import { useState } from "react";
import { data } from "../data/data";
function Accoridan() {
  const [active, setActiveIndex] = useState(null);

  function handleClick(i) {
    setActiveIndex(active !== i ? i : null);
  }

  return (
    <div className="accordian-main">
      <div className="accordian-container">
        {data.map((d, i) => (
          <div className="accordian-list-item" key={i}>
            <button onClick={() => handleClick(i)} className="accordian-button">
              {d.title}
            </button>
            {active === i && (
              <div className="accordian-content">{d.content}</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Accoridan;
