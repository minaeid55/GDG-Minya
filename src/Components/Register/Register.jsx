import React from 'react'
import { useState } from 'react'
import { useForm } from 'react-hook-form';
import Input from '../Input/Input';
import * as zod from 'zod';
import { zodResolver } from "@hookform/resolvers/zod"
import axios from 'axios';
import { ClipLoader } from 'react-spinners';
import { useNavigate } from 'react-router-dom';

// import { target } from './../../../node_modules/enhanced-resolve/lib/util/entrypoints';


export default function Register() {
  const z = zod.object({
    name: zod.string("must have only char").nonempty("Required").min(3, "at least 3 char").max(15, "the most 15 char"),
    email: zod.email("is invalid Email").nonempty("Required"),
    password: zod.string().regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/),
    rePassword: zod.string().regex(/^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[a-zA-Z]).{8,}$/),
    phone: zod.string("enter the number").regex(/^01[0125][0-9]{8}$/),
  }).refine(function (data) {
    if (data.password === data.rePassword) {
      return true;
    }
    return false;
  }, { message: "repassword must match password", path: ["rePassword"] });

  const navigate = useNavigate();
  const { handleSubmit, register, formState, setError } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(z)
  });
  const [isSucceed, setisSucceed] = useState(false);
  const [isFailed, setisFailed] = useState(null);
  // const [spinner, setspinner] = useState(false);

  async function getData(data) {
    // setspinner(true);  
    await axios.post('https://ecommerce.routemisr.com/api/v1/auth/signup', data).
      then(function (x) {
        console.log(x.data.message)
        setisSucceed(true);
        // setspinner(false);
        setInterval(() => {
          setisSucceed(false);
          navigate("/login");
        }, 2000);
      }
      ).
      catch(function (x) {
        setisFailed(x.response.data.message);
        // setspinner(false);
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
          <h1 className='font-bold text-5xl mb-10 text-center animate-pulse'>Register Page</h1>
          <Input {...register("name",

          )} type='text' name='name' label='UserName' check={formState.errors.name} touch={formState.touchedFields.name} messageError={formState.errors.name?.message} />
          <Input {...register("email",

          )} type='email' name='email' label='Email' check={formState.errors.email} touch={formState.touchedFields.email} messageError={formState.errors.email?.message} />
          <Input {...register("password")} type='password' name='password' label='PassWord' />
          <Input {...register("rePassword")} type='password' name='rePassword' label='rePassword' check={formState.errors.rePassword} touch={formState.touchedFields.rePassword} messageError={formState.errors.rePassword?.message} />
          <Input {...register("phone")} type="number" name="phone" label="Number" check={formState.errors.phone} touch={formState.touchedFields.phone} messageError={formState.errors.phone?.message} />
          {/* <Input {...register("date",
            // {
            //   required: {
            //     value: true,
            //     message: "Required!!!"
            //   },
            //   valueAsDate: true,
            //   validate: function (value) {
            //     console.log(value.getFullYear());
            //   }
            // }
          )} type='date' name='date' label='BirthDay' check={formState.errors.date} touch={formState.touchedFields.date} messageError={formState.errors.date?.message} /> */}
          {/* <div className="mb-4  w-10/12  mx-auto">
            <input {...register("gender")} className="me-1 " type="radio" name="gender" id="male" value='male' />
            <label htmlFor="male" className=''>male</label>
            <br />
            <input {...register("gender",
              // {
              //   required: {
              //     value: true,
              //     message: "please enter gender"
              //   }
              // }
            )} className="me-1" type="radio" name="gender" id="female" value='female' />
            <label htmlFor="female" className='text-center'>female</label>
          </div> */}
          <div className="mb-4  w-10/12  mx-auto">
            <button type="submit" className='bg-red-400 px-4 py-1.5 rounded-3xl cursor-pointer hover:bg-red-700 hover:text-white' >{formState.isSubmitting && <ClipLoader />} Submit</button>
          </div>
        </form>
      </section>
    </>
  )
}
