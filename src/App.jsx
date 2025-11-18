import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout'
import Login from './Components/Login/Login'
import Register from './Components/Register/Register'
import Home from './Components/Home/Home'
import Child from './Components/Child/Child'
import Child2 from './Components/Child_2/Child2'
import FormContext from './Context/FormContext';
import Event from './GDG_MINYA/Event/Event'
import Card from './GDG_MINYA/Card/Card'
import Footer from './GDG_MINYA/Footer/Footer'
// import Footer from './Components/Footer/Footer'

// const router = createBrowserRouter([
//   {
    // path: '', element: <Layout />, children: [
//       { path: '', element: <Home /> },
//       { path: 'login', element: <Login /> },
//       { path: 'register', element: <Register /> },
//       {path:'*',element:<h1>Page Not Founded</h1>},
//     ]
//   },
// ]);


export default function App() {
  return (
    <>
      {/* <FormContext>
        <Child />
        <Child2 />
      </FormContext> */}

      <Event/>
    </>
  )
}




