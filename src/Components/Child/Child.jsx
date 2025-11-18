import React from 'react'
import Form from '../Form/Form'
import { useContext } from 'react'
import { formContextObj } from '../../Context/FormContext'

export default function Child() {
  const data=useContext(formContextObj);
  return (
    <>
      <div className="bg-emerald-400 p-5">
        <h2 className='text-5xl text-center mb-5'>Child 1</h2>
        <Form />
      </div>

    </>
  )
}
