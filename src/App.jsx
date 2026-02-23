import { useState } from 'react'
import './App.css'

function App() {
  let [counter,setCounter] = useState(10);

  let addCount = ()=>{
    setCounter(counter + 1);
  }
  let removeCount = ()=>{
    if(counter == 0){
      counter = 0;
      setCounter(counter);
    }else{
      setCounter(counter - 1);
    }
  }
  return (
    <>
    <h1>Counter Update</h1>
    <p>Counter value is {counter}</p>
    <button onClick={addCount} >Increase Count : {counter}</button>
    <br />
    <button onClick={removeCount}>Decrease Count : {counter}</button>
    </>
  );
}

export default App
