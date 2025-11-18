import React, { useState, useEffect } from 'react'

import arrow from '../../assets/images/Group 8.svg'
export default function Footer() {
  return (
    <>
      <section className=''>
        {/* page head */}
        <header className="head text-center pt-40 pb-30 p-5">
          <h2 className=" text-[60px] font-bold max-sm:text-[50px] text-[#0B3282] relative "> GDG Minya </h2>
          <p className='text-[30px] max-sm:text-[25px] font-medium mt-8 mb-4 w-2/4 max-sm:w-full m-auto leading-10'>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
          <button className='bg-[#001540] pl-4 pr-2 py-1 text-[20px] font-bold text-white rounded-3xl '>
            <div class="flex items-center gap-5 group w-fit hover:blur-[1px] duration-500">
              <span class="transition-all duration-500 group-hover:translate-x-14">
                Explore the Committees
              </span>
              <img
                src={arrow}
                alt="arrow"
                class="transition-all duration-500 group-hover:-translate-x-62"
              />
            </div>
          </button>
        </header>
      </section>
    </>
  )
}

