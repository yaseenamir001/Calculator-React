import React from "react";

function Display({ value }) {
  return (
    <input
      type="text"
      value={value}
      placeholder="0"
      readOnly
      className="form-control text-end fs-1 text-white bg-transparent border-0 shadow-sm my-2 mb-4"
      style={{
        width: "320px",
        boxShadow: "0 3px 15px rgba(36,36,36,0.2)",
      }}
    />
  );
}

export default Display;
