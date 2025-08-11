import React, {useEffect, useState } from "react";
const Counter = () => {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("Counter dimulai");
    useEffect(() => {
    setStatus(`Count terakhir diubah menjadi: ${count}`);
  }, [count]);
  return (
    <>
      <p><em>{status}</em></p>
      <button onClick={() => setCount(c => c + 1)}>+1</button>
      <button onClick={() => setCount(c => c - 1)}>-1</button>
      <button onClick={() => setCount(0)}>reset</button>
    </>
  );
};

export default Counter;
