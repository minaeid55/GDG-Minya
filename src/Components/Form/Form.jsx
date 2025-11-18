import React, { useContext } from 'react'
import { formContextObj } from '../../Context/FormContext'
// import { useContext } from 'react'
// import { formContextObj } from '../../Context/FormContext'

export default function Form() {
  const data=useContext(formContextObj);
  return (
    <>
      <div className='bg-blue-300 '>
        <h2>Name :{data.name}</h2>
        <p>Age :{data.age}</p>
        <p>Track :{data.track}</p>
      </div>
    </>
  )
}

