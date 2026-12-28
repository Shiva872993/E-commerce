import React from 'react'

import Casual from '../assets/images/Casual.png'
import Formal from '../assets/images/Formal.png'
import party from '../assets/images/party.png'
import Gym from '../assets/images/Gym.png'
import { Link } from 'react-router-dom';

const Dressstyle = () => {

  const styles = [
    {
      name: 'Casual',
      image: Casual,
      className: 'md:col-span-3'
    },
    {
      name: 'Formal',
      image: Formal,
      className: 'md:col-span-5'
    },
    {
      name: 'Party',
      image: party,
      className: 'md:col-span-5'
    },
    {
      name: 'Gym',
      image: Gym,
      className: 'md:col-span-3'
    }
  ]

  return (
    <section className="w-full px-4 sm:px-6 lg:px-[100px] py-8">
      <Link>
        <div className="max-w-[1240px] mx-auto bg-[#F0F0F0] rounded-[30px] px-5 sm:px-8 md:px-10 py-8 md:py-12">

          {/* Heading */}
          <h2 className="text-center font-extrabold text-black text-[24px] sm:text-[30px] md:text-[36px] leading-tight mb-6 md:mb-10">
            BROWSE BY DRESS STYLE
          </h2>

          {/* Dress Categories */}
          <div className="grid grid-cols-1 md:grid-cols-8 gap-3 md:gap-4">

            {styles.map((style, index) => (

              <div
                key={index}
                className={`
                relative overflow-hidden
                bg-white rounded-[20px]
                w-full h-[190px]
                md:h-[289px]
                ${style.className}
              `}
              >

                {/* Category Name */}
                <h3 className="absolute top-4 left-4 md:top-6 md:left-5 z-10 text-[17px] md:text-xl font-semibold text-black">
                  {style.name}
                </h3>

                {/* Category Image */}
                <img
                  src={style.image}
                  alt={style.name}
                  className="absolute inset-0 w-full h-full object-cover scale-x-[-1]"
                />

              </div>

            ))}

          </div>

        </div>
      </Link>

    </section>
  )
}

export default Dressstyle