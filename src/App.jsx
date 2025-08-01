import React, { useState } from "react";
import "./index.css";
import Display from "./components/Display";
import ButtonPanel from "./components/ButtonPanel";
import Modal from "./components/Modal";

function App() {
  const [input, setInput] = useState("");
  const [firstValue, setFirstValue] = useState("");
  const [secondValue, setSecondValue] = useState("");
  const [operator, setOperator] = useState("");
  const [displayResult, setDisplayResult] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalMsg, setModalMsg] = useState("");

  const openModal = (msg) => {
    setModalMsg(msg);
    setShowModal(true);
  };

  const handleClick = (value) => {
    if ((value >= "0" && value <= "9") || value === ".") {
      if (displayResult) {
        setFirstValue("");
        setSecondValue("");
        setOperator("");
        setDisplayResult(false);
        setInput("");
      }

      if (operator === "") {
        const updated = firstValue + value;
        setFirstValue(updated);
        setInput(updated);
      } else {
        const updated = secondValue + value;
        setSecondValue(updated);
        setInput(firstValue + operator + updated);
      }
    } else if (value === "AC") {
      setFirstValue("");
      setSecondValue("");
      setOperator("");
      setInput("");
      setDisplayResult(false);
    } else if (value === "DEL") {
      if (displayResult) {
        const updated = firstValue.slice(0, -1);
        setFirstValue(updated);
        setInput(updated);
        if (updated === "") {
          setDisplayResult(false);
        }
      } else if (secondValue) {
        const updated = secondValue.slice(0, -1);
        setSecondValue(updated);
        setInput(firstValue + operator + updated);
      } else if (operator) {
        setOperator("");
        setInput(firstValue);
      } else if (firstValue) {
        const updated = firstValue.slice(0, -1);
        setFirstValue(updated);
        setInput(updated);
      }
    } else if (value === "=") {
      if (firstValue === "") {
        openModal("Please enter a number first!");
        return;
      }
      if (firstValue && secondValue && operator) {
        let result = calculate(firstValue, secondValue, operator);
        setInput(result.toString());
        setFirstValue(result.toString());
        setSecondValue("");
        setOperator("");
        setDisplayResult(true);
      } else {
        openModal("Invalid Expression!");
      }
    } else {
      if (firstValue === "") {
        openModal("Please enter a number first!");
        return;
      }

      if (displayResult) {
        setOperator(value);
        setInput(firstValue + value);
        setDisplayResult(false);
      } else if (secondValue !== "") {
        let result = calculate(firstValue, secondValue, operator);
        const resultStr = result.toString();
        setFirstValue(resultStr);
        setSecondValue("");
        setOperator(value);
        setInput(resultStr + value);
      } else {
        setOperator(value);
        setInput(firstValue + value);
      }
    }
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case "+":
        return parseFloat(a) + parseFloat(b);
      case "-":
        return parseFloat(a) - parseFloat(b);
      case "*":
        return parseFloat(a) * parseFloat(b);
      case "/":
        return parseFloat(a) / parseFloat(b);
      case "%":
        return parseFloat(a) % parseFloat(b);
      default:
        return 0;
    }
  };

  return (
    <div className="bg-dark min-vh-100 d-flex justify-content-center align-items-center">
      <div className="container d-flex justify-content-center">
        <div
          className="p-4 rounded-4 d-flex flex-column align-items-center w-100"
          style={{
            maxWidth: "360px",
            border: "1px solid rgb(83,83,83)",
            boxShadow: "0 3px 15px rgba(151,151,151,0.5)",
            background: "transparent",
          }}
        >
          <Display value={input} />
          <ButtonPanel onButtonClick={handleClick} />
        </div>
      </div>
      <Modal
        show={showModal}
        message={modalMsg}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
}

export default App;
