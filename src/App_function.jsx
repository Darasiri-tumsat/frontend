import { useState } from "react";

function App() {
  const name = "Tewter";
  const [age, setAge] = useState(30)

  // function add(){
  //   setAge(age+1)
  // }

  // function subtract(){
  //   setAge(age-1)
  // }

  // function reset(){
  //   setAge(30)
  // }
  return (
    <>
      <h1>Hello Mr. {name}</h1>
      <h2>Age : {age} years</h2>
      {/* <button onClick={add}>Increase</button> */}
      {/* <button onClick={subtract}>Decrease</button> */}
      {/* <button onClick={reset}>Reset</button> */}
      <button onClick={()=>setAge(age+1)}>Increase</button>
      <button onClick={()=>setAge(age-1)}>Decrease</button>
      <button onClick={()=>setAge(30)}>Reset</button>
    </> 
  );
}

export default App;

