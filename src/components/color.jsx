import React from 'react'
import { useState } from 'react'

export default function TextoColor(props) {
  const [colorInicial, setColor] = useState(props.colorInicial)
  const {texto} = props
  const [colorN, setColorN] = useState(props.colorInicial)

  let cambioColor = (e) => {
    setColor(e.target.value)
  }


  return (
    <>  
         <h3 style={{ color: colorN }}>{texto}</h3>
         <input type="color" value={colorInicial} onChange={(e) => setColor(e.target.value)} />
         <input type="text" placeholder={colorInicial} class="form-control" onChange={(e) => setColor(e.target.value)}/>
         <br/>
         <input type="button" className='btn btn-warning' onClick={() => setColorN(colorInicial)} value="Cambiar color"/> 
        

    </>
  )

}