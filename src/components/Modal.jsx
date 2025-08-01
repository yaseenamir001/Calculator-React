import React from "react";

function Modal({ show, message, onClose }) {
  if (!show) return null;

  return (
    <div
      className="modal d-block"
      tabIndex="-1"
      style={{ backgroundColor: "rgba(0,0,0,0.5)" }} // backdrop
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content bg-dark text-white text-center p-4">
          <p className="mb-3">{message}</p>
          <button className="btn btn-danger px-4" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
