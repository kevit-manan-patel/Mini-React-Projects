
function Counter({ count, setCount }) {
  return (
    <>
      <div className="flex flex-col items-center justify-center h-screen gap-3">
        <h2 className="text-3xl font-bold text-gray-800 tracking-tight mb-4">{count}</h2>
        <button onClick={() => setCount(count + 1)} className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 cursor-pointer">Increase</button>

         <button onClick={() => setCount(count - 1)} className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-200 cursor-pointer">Decrease</button>
      </div>
    </>
  );
}

export default Counter;
