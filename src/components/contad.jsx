// abreviatura para crear componentes en React es rfc 
import React from 'react'
import { useState } from 'react'


export default function Contador(props) {
  const [contador, setContador] = useState(0)

  let contar = (e) => {
    setContador(contador + props.paso)
  }

  return (
    <>  
        
        <input type="button" className='btn btn-success' onClick={contar} value="Sumar"/>
        <h4>{contador}</h4>

    </>
  )
}