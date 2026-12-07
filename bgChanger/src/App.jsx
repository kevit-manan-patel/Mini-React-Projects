import { useState } from "react";
import "./App.css";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <>
      <div
        className="w-full h-screen duration-200"
        style={{ background: color }}
      ></div>

      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          <button
            onClick={() => setColor("red")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "red" }}
          >
            Red
          </button>
          <button
            onClick={() => setColor("blue")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "blue" }}
          >
            Blue
          </button>
          <button
            onClick={() => setColor("green")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "green" }}
          >
            Green
          </button>
          <button
            onClick={() => setColor("purple")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "purple" }}
          >
            Purple
          </button>
          <button
            onClick={() => setColor("black")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "black" }}
          >
            Black
          </button>
          <button
            onClick={() => setColor("yellow")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "yellow" }}
          >
            Yellow
          </button>
          <button
            onClick={() => setColor("gray")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "gray" }}
          >
            Blue
          </button>
          <button
            onClick={() => setColor("skyBlue")}
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ backgroundColor: "skyblue" }}
          >
            Sky Blue
          </button>

          <button
            onClick={() =>
              setColor("linear-gradient(to right, #ff9a9e, #fecfef)")
            }
            className="outline-none px-4 py-1 rounded-full text-black shadow-lg"
            style={{
              background: "linear-gradient(to right, #ff9a9e, #fecfef)",
            }}
          >
            Cotton Candy
          </button>
          <button
            onClick={() =>
              setColor("linear-gradient(to right, #8e2de2, #4a00e0)")
            }
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{
              background: "linear-gradient(to right, #8e2de2, #4a00e0)",
            }}
          >
            Royal Purple
          </button>
          <button
            onClick={() =>
              setColor("linear-gradient(120deg, #11998e, #38ef7d)")
            }
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{ background: "linear-gradient(120deg, #11998e, #38ef7d)" }}
          >
            Emerald
          </button>
          <button
            onClick={() =>
              setColor("linear-gradient(to right, #2b5876, #4e4376)")
            }
            className="outline-none px-4 py-1 rounded-full text-white shadow-lg"
            style={{
              background: "linear-gradient(to right, #2b5876, #4e4376)",
            }}
          >
            Midnight Ocean
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
