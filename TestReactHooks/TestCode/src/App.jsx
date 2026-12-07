import { useState } from "react";
import {useEffect} from "react";
import Student from "./Student";
import Counter from "./Counter";

function App() {
  const [count, setCount] = useState(0);
  const isLoggedIn = false;
  function handleClick() {
    alert("Button clicked!");
  }

   useEffect(() => {
    console.log("Count changed:", count);
  }, [count]);


  const StudentData = ["Manan", "Ved", "Hanuman", "Ram", "Krishna"];
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen gap-3">
        {/* <Student name="Manan Patel" age="22"/>
      <Student name="Dario Mathews" age="23"/>
      <Student name="Prince Shah" age="24"/> */}
        <Counter count={count} setCount={setCount} />
        {/* <button onClick={handleClick} className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 cursor-pointer">
      Click Me
    </button>
    <div className="text-lg font-bold ">{isLoggedIn && "Welcome, User!!"}</div> */}

         {StudentData.map((student, index) => (
        <h3 key={index}>{student}</h3>
      ))}
      </div>
    </>
  );
}

export default App;
