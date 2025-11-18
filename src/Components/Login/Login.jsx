import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form';
import Input from '../Input/Input';
import * as zod from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import axios from 'axios';
import { ClipLoader } from 'react-spinners';
import {   } from 'react-router-dom';



export default function Login() {
  const z = zod.object({
    email: zod.email("is invalid Email").nonempty("Required"),
    password: zod.string().regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/),
  })

  const navigate = useNavigate();
  const { handleSubmit, register, formState, setError } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(z)
  });
  const [isSucceed, setisSucceed] = useState(false);
  const [isFailed, setisFailed] = useState(null);

  async function getData(data) {
    await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signin', data).
      then(function (x) {
        console.log(x.data.message)
        setisSucceed(true);
        setInterval(() => {
          setisSucceed(false);
          navigate("/home");
        }, 2000);
      }
      ).
      catch(function (x) {
        setisFailed(x.response.data.message);
        setInterval(() => {
          setisFailed(null)
        }, 2000);
      })

  }

  return (
    <>
      <section className='flex  justify-center mt-20 '>
        <form className='w-1/2  bg-linear-to-bl to-blue-700 from-gray-300 py-10 rounded-2xl ' action="" onSubmit={handleSubmit(getData)}>

          {isSucceed && <div className='success bg-green-500 w-fit p-5 rounded-2xl mx-auto mb-10'>The Register is succeed</div>}
          {isFailed && <div className='failure bg-red-500  w-fit p-5 rounded-2xl mx-auto mb-10'>{isFailed}</div>
          }
          <h1 className='font-bold text-5xl mb-10 text-center animate-pulse'>Login Page</h1>

          <Input {...register("email",

          )} type='email' name='email' label='Email' check={formState.errors.email} touch={formState.touchedFields.email} messageError={formState.errors.email?.message} />
          <Input {...register("password")} type='password' name='password' label='PassWord' />
          
          <div className="mb-4  w-10/12  mx-auto">
            <button type="submit" className='bg-red-400 px-4 py-1.5 rounded-3xl cursor-pointer hover:bg-red-700 hover:text-white' >{formState.isSubmitting && <ClipLoader />} Submit</button>
          </div>
        </form>
      </section>
    </>
  )
}
