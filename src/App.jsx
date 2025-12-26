import { useState } from "react";

import "./App.css";

export default function App() {
  return (
    <>
      <Counter />
    </>
  );
}

function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  const date = new Date("June 21, 2027");
  date.setDate(date.getDate() + count);

  return (
    <>
      <button onClick={() => setStep((s) => s - 1)}>-</button>
      <span>Step: {step} </span>
      <button onClick={() => setStep((s) => s + 1)}>+</button>

      <br />
      <br />

      <button onClick={() => setCount((c) => c - step)}>-</button>
      <span>Count: {count} </span>
      <button onClick={() => setCount((c) => c + step)}>+</button>

      <p>
        <span>
          {count === 0
            ? "Today is "
            : count < 0
            ? `${Math.abs(count)} days ago was `
            : `${count} days from today is `}
        </span>
        {date.toDateString()}
      </p>
    </>
  );
}
