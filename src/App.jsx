import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Count from "./component/Count.jsx";

function App() {
  const [count, setCount] = useState(0)

  function incrementcount(){
    setCount(previous => previous +1)
  }

  function decrementcount(){
     setCount(previous => previous - 1);
  }
  
  function resetcount(){
     setCount(0);
  }



  return (
    <>
      <div className="flex flex-col items-center mt-10 gap-4">
      <button onClick={incrementcount} className="bg-blue-500 p-2 " >INCREMENT</button>

      <button onClick={decrementcount} className="bg-blue-300 p-2 ">DECREMENT</button>
      
      <button onClick={resetcount} className="bg-cyan-400  p-2 " >RESET</button>

      <Count count={count} />
      </div>
    </>
  )
}

export default App
