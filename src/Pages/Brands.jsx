import React from 'react'

const Brands = () => {

    const brandData = [
        {
            BrandName: 'VERSACE'
        },
        {
            BrandName: 'ZARA'
        },
        {
            BrandName: 'GUCCI'
        },
        {
            BrandName: 'PRADA'
        },
        {
            BrandName: 'Calvin Klein'
        }
    ]

    return (
        <>
            <div className='grid grid-cols-6 items-center justify-items-center gap-y-3 bg-black text-white w-full py-5 px-2 md:flex md:justify-around md:py-5 md:px-6 lg:px-0'>

                {
                    brandData.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className={`
                                    col-span-2
                                    ${index === 3 ? 'col-start-2' : ''}
                                    ${index === 4 ? 'col-start-4' : ''}
                                    md:col-auto
                                    md:col-span-1
                                    md:col-start-auto
                                `}
                            >

                                <h2 className='text-[18px] font-bold whitespace-nowrap sm:text-[20px] md:text-[20px] lg:text-[22px]'>
                                    {item.BrandName}
                                </h2>

                            </div>
                        )
                    })
                }

            </div>
        </>
    )
}

export default Brands