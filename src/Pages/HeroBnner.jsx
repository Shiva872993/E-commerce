import React from 'react'
import herobanner from '../assets/images/herobanner.jpg'
import { Star } from 'lucide-react'
import Button from '../Components/common/Button'
import { Link } from 'react-router-dom';

const HeroBnner = () => {
    return (
        <section className="relative w-full bg-[#F2F0F1] overflow-hidden lg:h-[663px]">

            {/* Main Container */}
            <div className="relative mx-auto max-w-[1440px] px-4 md:px-8 lg:flex lg:h-full lg:pl-[100px] lg:pr-[64px]">

                {/* Left Content */}
                <div className="relative z-10 w-full pt-10 lg:w-1/2 lg:pt-[103px]">

                    {/* Heading */}
                    <h1 className="max-w-[577px] font-['Integral_CF'] text-[36px] font-bold leading-[34px] text-black lg:text-[64px] lg:leading-[64px]">
                        FIND CLOTHES THAT MATCHES YOUR STYLE
                    </h1>

                    {/* Description */}
                    <p className="mt-5 max-w-[545px] font-['Satoshi'] text-[14px] leading-[20px] text-black/60 lg:mt-8 lg:text-[16px] lg:leading-[22px]">
                        Browse through our diverse range of meticulously crafted garments,
                        designed to bring out your individuality and cater to your sense of style.
                    </p>

                    {/* Shop Now Button */}
                    {/* <button className="">
                        Shop Now
                    </button> */}

                    <div className='mt-6 '>
                        <Link to="/shop" className="inline-block">
                            <Button text='Shop Now' />
                        </Link>
                    </div>

                    {/* Statistics */}
                    <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-5 pb-[90px] lg:mt-[48px] lg:justify-start lg:gap-x-8">

                        {/* Brands */}
                        <div className="flex flex-col">
                            <h2 className="font-['Satoshi'] text-[24px] font-bold leading-none text-black lg:text-[40px]">
                                200+
                            </h2>

                            <p className="mt-2 font-['Satoshi'] text-[12px] leading-[22px] text-black/60 lg:text-[16px]">
                                International Brands
                            </p>
                        </div>

                        {/* Products */}
                        <div className="flex flex-col">
                            <h2 className="font-['Satoshi'] text-[24px] font-bold leading-none text-black lg:text-[40px]">
                                2,000+
                            </h2>

                            <p className="mt-2 font-['Satoshi'] text-[12px] leading-[22px] text-black/60 lg:text-[16px]">
                                High-Quality Products
                            </p>
                        </div>

                        {/* Customers */}
                        <div className="flex flex-col items-center">
                            <h2 className="font-['Satoshi'] text-[24px] font-bold leading-none text-black lg:text-[40px]">
                                30,000+
                            </h2>

                            <p className="mt-2 font-['Satoshi'] text-[12px] leading-[22px] text-black/60 lg:text-[16px]">
                                Happy Customers
                            </p>
                        </div>

                    </div>

                </div>

                {/* Right Image Section */}
                <div className="relative h-[448px] w-full lg:h-full lg:w-1/2">

                    {/* Hero Image */}
                    <img
                        src={herobanner}
                        alt="Fashion models"
                        className="h-full w-full object-cover object-top"
                    />

                    {/* Small Star */}
                    <Star
                        fill="black"
                        stroke="black"
                        className="absolute left-[27px] top-[137px] h-[44px] w-[44px] lg:left-[30px] lg:top-[297px] lg:h-[56px] lg:w-[56px]"
                    />

                    {/* Big Star */}
                    <Star
                        fill="black"
                        stroke="black"
                        className="absolute right-[17px] top-[40px] h-[76px] w-[76px] lg:right-[20px] lg:top-[86px] lg:h-[104px] lg:w-[104px]"
                    />

                </div>

            </div>

        </section>
    )
}

export default HeroBnner