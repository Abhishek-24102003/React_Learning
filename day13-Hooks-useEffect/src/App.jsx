import React, { useEffect, useState } from "react";
//useEffect is ahook used to run  any side effect when ui rerenders/stateChange,
// side effect like asynschr... task,like eventchange settime/intervl ..
const App = () => {
  function Achange() {
    setA((a) => a + 1);
  }
  function Bchange() {
    setB((b) => b + 10);
  }
  const [a, setA] = useState(0);
  const [b, setB] = useState(100);
  useEffect(() => {
    console.log("Achanges");
  }, [a]); // running a side effect on depenedency of a state changes

  useEffect(() => {
    console.log("Bchanges");
  }, [b]); //running a side effect on depenedency of b state changes
  return (
    <div>
      <h1>{a}</h1>
      <h1>{b}</h1>
      <button onClick={Achange}>Achange</button>
      <button onClick={Bchange}>Bchange</button>
    </div>
  );
};

export default App;
