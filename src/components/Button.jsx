import React from "react";

function Button({ label, onClick, className }) {
  return (
    <button
      onClick={() => onClick(label)}
      className={`btn d-flex justify-content-center align-items-center text-white m-2 ${className}`}
      style={{
        height: "60px",
        width: label === "0" ? "144px" : "60px",
        borderRadius: label === "0" ? "42px" : "50%",
        background: label === "=" ? "rgb(228,59,59)" : "transparent",
        boxShadow:
          label === "="
            ? "0 0 2px rgba(83,83,83,0.5)"
            : "-3px -3px 12px rgba(255,255,255,0.2)",
      }}
    >
      {label}
    </button>
  );
}

export default Button;
