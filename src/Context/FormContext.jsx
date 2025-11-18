import React, { createContext, useState } from 'react'

export const formContextObj = createContext();
export default function FormContext({ children }) {
  const [counter, setcounter] = useState(30);
  function Increment() {
    setcounter(counter + 1);
  }
  function Decrement() {
    setcounter(counter - 1);
  }
  return (

    <formContextObj.Provider value={{ name: "mina", age: 21, track: "Front End React", counter,Increment }}>
      {children}
    </formContextObj.Provider>
  )
}
