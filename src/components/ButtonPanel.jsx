import React from "react";
import Button from "./Button";

function ButtonPanel({ onButtonClick }) {
  const layout = [
    ["AC", "DEL", "%", "/"],
    ["7", "8", "9", "*"],
    ["4", "5", "6", "-"],
    ["1", "2", "3", "+"],
    ["0", ".", "="],
  ];

  return (
    <div className="d-flex flex-column align-items-center">
      {layout.map((row, index) => (
        <div key={index} className="d-flex justify-content-center">
          {row.map((btn) => (
            <Button
              key={btn}
              label={btn}
              onClick={onButtonClick}
              className={
                btn === "AC" || btn === "DEL"
                  ? "operator"
                  : btn === "="
                  ? "btn-clr"
                  : btn === "0"
                  ? "zero-btn"
                  : ["+", "-", "*", "/", "%"].includes(btn)
                  ? "operator"
                  : ""
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default ButtonPanel;
