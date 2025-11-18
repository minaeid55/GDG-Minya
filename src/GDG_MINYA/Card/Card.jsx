import React from 'react'
import palon from '../../assets/images/Frame 110.svg'
import location from '../../assets/images/location.svg'
import date from '../../assets/images/date_card.svg'
import da from '../../assets/images/date_card_star.svg'


export default function Card({ title, img, speaker, version, EventDate, address, explainEvent, onClickBtn, activeId, checkClick }) {

  return (
    <>
      <main className=' container mb-20'>
        {/* div_title and palon */}

        <section>
          <h2 className="title_event text-[80px]  max-sm:text-5xl font-bold text-[#0B3282] relative text-center">{title}</h2>
          <img className='mt-10 mx-auto ' src={palon} alt="three palon" />
        </section>
        {/* inside_card */}

        <section className='event_details container -mt-[1%] rounded-2xl overflow-hidden border-[1.5px] border-[#0E4BC6] bg-[#D2E1FA] '>
          <img className='object-cover' src={speaker} alt="gdg-speakers-and-attendees" />
          {/* cursol */}

          <div className='cursol mt-5 flex justify-center'>
            <ul className='cursol flex gap-2'>
              {img.map((item) => {
                const colorClass = item.id == checkClick ? 'bg-[#0B3282]' : 'bg-white';
                return (
                  <li key={item.id} onClick={function () { onClickBtn(item.id) }} className={`w-[15px] h-[15px] ${colorClass} rounded-full cursor-pointer `}></li>
                )
              })}
            </ul>
          </div>
          <div className="detail w-11/12  mx-auto mt-5 mb-5">
            <h3 className='version text-4xl max-sm:text-3xl font-medium text-[#001540] relative'>{version}</h3>
            <div className="footer-card">
              <div className='grid grid-cols-3 mt-13 mb-13 max-sm:mb-5 max-md:gap-y-5 '>
                {/* date */}

                <ul className="flex items-center gap-5 md:col-span-2 md:col-start-1  max-md:col-span-3 w-fit ">
                  <li className='relative'>
                    <img className='object-cover' src={date} alt="calendar-date-image" />
                    <img src={da} alt="calendar-date-image" className='absolute top-[65%] left-1/2 -translate-1/2 ' />
                  </li>
                  <li className='text-3xl max-sm:text-xl font-medium'>{EventDate}</li>
                </ul>
                {/* location */}
                
                <ul className='flex items-center max-sm:gap-7 gap-5 md:col-span-1 md:col-start-3  max-md:col-span-3  w-fit '>
                  <li><img className='object-cover max-sm:ml-2 ' src={location} alt="mobile-location-view" /></li>
                  <li className='text-3xl max-sm:text-xl font-medium'>{address}</li>
                </ul>
              </div>
              <p className='text-4xl max-sm:text-2xl leading-11 max-sm:leading-8  my-8'><span className='font-bold'>First Step</span> {explainEvent}</p>
            </div>
          </div>
        </section>

      </main>
    </>
  )
}
