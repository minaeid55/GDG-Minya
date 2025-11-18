import React, { useState } from 'react'
import date from '../../assets/images/Vector.svg'
import da from '../../assets/images/Vector_2.svg'
import location from '../../assets/images/Layer_2.svg'
import img from '../../assets/images/Group 33.svg'
import person from '../../assets/images/person.jpg'
import Card from '../Card/Card'
export default function Event() {
  const images = [
    { id: 0, src: person },
    { id: 1, src: person },
    { id: 2, src: person },
    { id: 3, src: person },
    { id: 4, src: person },
    { id: 5, src: person },
  ]
  const [srcImg, setsrcImg] = useState(images[0].src);
  const [activeId, setactiveId] = useState(images[0].id);
  function change(id) {
    const em = images.find((item) => item.id === id);
    if (em){
      setsrcImg(em.src)
      setactiveId(em.id)
    }
    
  }

  return (
    <>
      <main className="event relative overflow-hidden">
        {/* page head */}
        <section className="head text-center pt-40 pb-30  p-5  ">
          <h2 className="title text-7xl font-bold max-sm:text-5xl text-[#0B3282] relative ">Our Events</h2>
          <p className='text-3xl max-sm:text-2xl font-medium mt-15 w-1/2 max-sm:w-full m-auto leading-10'>Stay tuned for our latest workshops, sessions, and exciting activities.</p>
        </section>

        {/* event details */}
        <section className='bg-[#EEE9E97D]'>
          <div className="container grid place-items-center  grid-cols-6 gap-7 max-lg:gap-15  py-10">
            <div className="lg:col-span-4  col-start-1 max-lg:col-span-6">
              <h3 className='text-[#0B3282] text-5xl max-sm:text-4xl font-bold  '>Event Coming Soon!</h3>
              <p className='text-4xl max-sm:text-2xl leading-11 max-sm:leading-8 my-8'><span className='font-bold'>First Step</span> Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
              <div className='grid grid-cols-2 max-md:gap-y-5'>
                {/* date */}
                <ul className="event_date flex items-center gap-5  max-md:col-span-2  w-fit ">
                  <li className='relative  '>
                    <img className='object-cover' src={date} alt="date the event" />
                    <img src={da} alt="calendar-date-image" className='absolute top-[65%] left-1/2 -translate-1/2 ' />
                  </li>
                  <li className='text-3xl max-sm:text-xl font-medium '>17 NOV 2025</li>
                </ul>

                {/* location */}
                <ul className='event_location flex items-center gap-5 max-sm:gap-7 max-md:col-span-2  w-fit  '>
                  <li><img className='object-cover max-sm:ml-2' src={location} alt="mobile-location-view" /></li>
                  <li className='text-3xl max-sm:text-xl font-medium'>Creativa</li>
                </ul>
              </div>
            </div>
            {/* img */}
            <div className="lg:col-span-2  max-lg:col-span-6">
              <img className='object-cover max-lg:hidden' src={img} alt="person" />
            </div>
          </div>
        </section>

        {/* three cards event */}
        <section className='cards mt-5'>
          <Card title={"First Step"} onClickBtn={change} version={"Version 1.0"} checkClick={activeId}  img={images} speaker={srcImg} EventDate={"17 Nov 2025"} address={"Creativa"} explainEvent={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."} />
          <Card title={"Devfest"} onClickBtn={change} version={"Version 2.0"} checkClick={activeId} img={images} speaker={srcImg} EventDate={"10 MAY 2026"} address={"Cima Star"} explainEvent={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."} />
          <Card title={"IWD"} onClickBtn={change} version={"Version 3.0"} checkClick={activeId} img={images} speaker={srcImg} EventDate={"4 MAR 2026"} address={"C-Boat"} explainEvent={"Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s."} />
          <div className="random_shadow">
          </div>
        </section>
        <div
          className="absolute -left-48 top-20  w-[529px] h-[542px] bg-[#488DF5]/25 rounded-full  blur-[108.3px] -z-10">
        </div>
        <div
          className="absolute left-[1231px] top-[14px] w-[302px] h-[272px] bg-[#F8C53C] rounded-full  blur-[116.5px] -z-10">
        </div>
        <div
          className="absolute left-[1221px] top-[1130px] w-[611px] h-[652px] bg-[#079C54]/30 rounded-full opacity-[91%] blur-[108.3px] -z-10">
        </div>
        <div
          className="absolute left-[-371px] top-[1837px] w-[616px] h-[652px] bg-[#F8C53C40] rounded-full  blur-[116.5px] -z-10">
        </div>
        <div
          className="absolute left-[-416px] top-[2826px] w-[611px] h-[652px] bg-[#079C544D] rounded-full opacity-[91%] blur-[108.3px] -z-10">
        </div>
        <div
          className="absolute left-[-348px] top-[4068px] w-[546px] h-[505px] bg-[#D8423840] rounded-full  blur-[108.3px] -z-10">
        </div>
        <div
          className="absolute left-[516px] top-[4491px] w-[370px] h-[202px] bg-[#488DF54D] rounded-full  blur-[108.3px] -z-10">
        </div>
      </main>

    </>
  )
}
