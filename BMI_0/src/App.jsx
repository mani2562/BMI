import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  const calculateBMI = (e) => {
    e.preventDefault();

    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError("Please enter valid height and weight");
      setBmi(null);
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(2));
    setError("");

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obese");
    }
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
    setError("");
  };

  return (
    <div className="container">
      <div className="bmi-card">
        <h1>BMI Calculator</h1>
        <p>Enter your height and weight</p>

        <form onSubmit={calculateBMI}>
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />

          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <button type="submit">Calculate BMI</button>
        </form>

        {error && <p className="error">{error}</p>}

        {bmi !== null && (
          <div className="result">
            <h2>Your BMI: {bmi}</h2>
            <h3>Category: {category}</h3>
            <button onClick={reset}>Calculate Again</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;