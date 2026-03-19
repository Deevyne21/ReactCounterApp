import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("count");
    return savedCount ? Number(savedCount) : 0;
  });

  const [step, setStep] = useState(1);
  const [history, setHistory] = useState([]);
  const date = new Date("March 20 2026");
  date.setDate(date.getDate() + count);

  useEffect(() => {
    localStorage.setItem("count", count);
  }, [count]);

  function increase() {
    const newValue = count + step;
    setCount(newValue);
    setHistory((prev) => [...prev, newValue]);
  }

  function decrease() {
    const newValue = count - step;
    setCount(newValue);
    setHistory((prev) => [...prev, newValue]);
  }

  function reset() {
    setCount(0);
    setHistory([]);
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-6">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center w-full max-w-md">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">React Counter</h1>

        <p className="text-6xl font-bold text-blue-600 mb-6">{count}</p>

        {/* Step Input */}
        <div className="mb-6">
          <label className="block text-gray-600 mb-2 font-medium">
            Step Value
          </label>
          <input
            type="number"
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            className="border rounded-lg px-3 py-2 w-24 text-center focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center mb-8 flex-wrap">
          <button
            onClick={increase}
            className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition"
          >
            Increase
          </button>

          <button
            onClick={decrease}
            className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
          >
            Decrease
          </button>

          <button
            onClick={reset}
            className="px-6 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition"
          >
            Reset
          </button>
          <p>
            {" "}
            <span>
              {" "}
              {count === 0
                ? "Today is "
                : count > 0
                  ? `${count} days from today is`
                  : `${Math.abs(count)} days ago was `}
            </span>
            <span>{date.toDateString()}</span>
          </p>
        </div>

        {/* History Section */}
        <div className="text-left">
          <h2 className="text-lg font-semibold mb-2 text-gray-700">History</h2>

          {history.length === 0 ? (
            <p className="text-gray-400 text-sm">No history yet</p>
          ) : (
            <ul className="max-h-32 overflow-y-auto border rounded-lg p-3 bg-gray-50 text-sm">
              {history.map((item, index) => (
                <li key={index} className="border-b last:border-none py-1">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// import { useState } from "react";

// export default function App() {
//   return (
//     <div>
//       <Counter />
//     </div>
//   );
// }

// function Counter() {
//   const [count, setCount] = useState(0);
//   const [step, setStep] = useState(1);
//   const date = new Date("March 9 2026");
//   date.setDate(date.getDate() + count);

//   return (
//     <div>
//       <div className="App">
//         <button onClick={() => setCount((c) => c + 1)}>+</button>
//         <span>Count:{count} </span>
//         <button onClick={() => setCount((c) => c - 1)}>-</button>
//       </div>

//       <div>
//         <button onClick={() => setStep((c) => c + step)}>+</button>
//         <span>Step:{step} </span>
//         <button onClick={() => setStep((c) => c - step)}>-</button>
//       </div>
//       <p>
//         <span>
//           {" "}
//           {count === 0
//             ? "Today is "
//             : count > 0
//               ? `${count} days from today is`
//               : `${Math.abs(count)} days ago was `}
//         </span>
//         <span>{date.toDateString()}</span>
//       </p>
//     </div>
//   );
// }
