import React, { useContext } from 'react'
import { formContextObj } from '../../Context/FormContext'

export default function Child2() {
  const x = useContext(formContextObj)
  return (
    <>
      <h2 className='text-center text-6xl'>Child 2</h2>
      <p>counter :{x.counter}</p>
      <button onClick={x.Increment} className='btn fs-3 me-2 '>+</button>
      <button className='btn fs-3'>-</button>
    </>
  )
}
