import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://eteccamargoaranha.cps.sp.gov.br/" target="_blank">
          <img src="src/logo-etec.png" alt="."></img>
        </a>
      </div>
      <h1>ISRAEL</h1>
      <div className="card"> 
      <h1 
        id="contador"
        style={{color: count >= 10 ? "red" : "white" }}
      >
        {count}
      </h1>

        <button onClick={() => setCount((count) => count - 1)}>
          -1 
        </button>
        <button onClick={() => setCount((count) => count + 1)}>
          +1 
        </button>
        
      </div>
    <p>A soma de <b>2 + 3</b> é <b>{2 + 3}</b></p>
    <p>A subtração de <b>10 - 3</b> é <b>{10 - 3}</b></p>
    <p>O produto de <b>23 * 8</b> é <b>{23 * 8}</b></p>
    <p>A divisão de <b>50 / 10</b> é <b>{50 / 10}</b></p>
    </>
  )
}

export default App
