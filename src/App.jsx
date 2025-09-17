import { useState } from 'react'
import './App.css'
import Contador from './components/contad.jsx'
import Color from './components/color.jsx'


function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <h1>Contador :)</h1>
      <Contador paso={2}></Contador>
      <br/>
      <br/>
      <Color colorInicial="#000000" texto="Este texto cambia de color!!!!" />

    </>
  )
}

export default App
