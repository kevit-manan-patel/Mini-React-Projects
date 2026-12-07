import "./App.css";
import { useState } from "react";

function App() {
  let [counter, setCounter, removeCounter] = useState(15);
  const addValue = () => {
    console.log("clicked", counter);
    if (counter < 20) counter = counter + 1;
    setCounter(counter);
  };
  const ReduceValue = () => {
    if (counter > 0) counter = counter - 1;
    setCounter(counter);
  };

  return (
    <>
      <h1>This Chai aur code</h1>
      <h2>Counter Value {counter}</h2>
      <button onClick={addValue}>Add Value {counter}</button>
      <br />
      <button onClick={ReduceValue}>Remove Value {counter} </button>
      <p>footer: {counter} </p>
    </>
  );
}
export default App;
