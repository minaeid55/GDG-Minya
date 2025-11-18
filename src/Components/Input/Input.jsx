import React from 'react'
import Register from '../Register/Register'

export default function Input({ name, label, type, onChange, value, check, messageError, touch, ...register }) {
  return (
    <>
      <div className="mb-4 w-10/12  mx-auto ">
        <label htmlFor={name} className='text-center '>{label} :</label>
        <input className="mina bg-white w-full px-2 py-1 rounded-sm block mt-2  outline-0" {...register} type={type} name={name} onChange={onChange} value={value} id={name} placeholder={name} />
        {check && touch && <p className='text-red-600'>{messageError}</p>}
      </div>
    </>
  )
}
