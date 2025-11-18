import React from 'react'
import Child from './../Child/Child';
import Child2 from '../Child_2/Child2';

export default function Home({x,children}) {
  return (
    <>
      <div className='p-5 bg-blue-700 text-center'>
      {children}
      {x}   
      </div>
    </>

  )
}
