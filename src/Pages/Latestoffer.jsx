import React from 'react'

const Latestoffer = () => {
    return (
        <>
            <div className="w-[calc(100%-26px)] md:w-full max-w-[1140px] min-h-[180px] mx-auto rounded-[16px] md:rounded-[20px] bg-black px-[19px] py-[28px] md:px-10 md:py-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-[22px] md:gap-6">

                {/* LEFT HEADING */}

                <div className="w-full md:w-1/2">
                    <h2 className="text-white font-extrabold text-[26px] sm:text-[30px] lg:text-[36px] leading-[1.08] tracking-tight">
                        STAY UPTO DATE ABOUT OUR LATEST OFFERS
                    </h2>
                </div>

                {/* RIGHT EMAIL FORM */}

                <div className="w-full md:w-[350px] flex flex-col gap-[9px] md:gap-3">

                    {/* EMAIL INPUT */}

                    <div className="w-full h-[34px] md:h-[42px] bg-white rounded-full flex items-center px-3 md:px-4 gap-2">

                        <svg className="w-[15px] h-[15px] text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <rect x="3" y="5" width="18" height="14" rx="2" strokeWidth="1.8" />
                            <path d="m3 7 9 7 9-7" strokeWidth="1.8" />
                        </svg>

                        <input type="email" placeholder="Enter your email address" className="w-full outline-none text-[11px] md:text-[12px] text-black placeholder:text-gray-400" />

                    </div>

                    {/* SUBSCRIBE BUTTON */}

                    <button className="w-full h-[34px] md:h-[42px] bg-white rounded-full text-black text-[11px] md:text-[12px] font-medium hover:bg-gray-200 transition">
                        Subscribe to Newsletter
                    </button>

                </div>

            </div>
        </>
    )
}

export default Latestoffer