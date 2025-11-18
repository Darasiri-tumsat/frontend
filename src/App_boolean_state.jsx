import { useState } from "react";

function App() {
  const [data, setData] = useState([
    {id:1, name: "Tewter", gender: "male"},
    {id:2, name: "Faye", gender: "female"},
    {id:3, name: "Jo", gender: "male"}
  ])
  const [show, setShow] = useState(true)
  return (
    <>
    <h1>Population {data.length} People </h1>
    <button onClick={()=>setShow(!show)}>{show ? "Hide": "Show"}</button>
    <ul>
      {show && data.map((item)=>(
        <li key={item.id}> <h3>{item.id} | {item.name} | {item.gender}</h3></li>
      ))}
    </ul>
    </> 
  );
}

export default App;

