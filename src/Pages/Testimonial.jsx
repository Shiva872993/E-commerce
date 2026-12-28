import React from 'react'

import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

import { Pagination,  HashNavigation, Autoplay } from 'swiper/modules'

const Testimonial = () => {

    const Review = [
        {
            id: 1,
            name: 'Sarah M.',
            review: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
        },
        {
            id: 2,
            name: 'Alex K.',
            review: "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable."
        },
        {
            id: 3,
            name: 'James L.',
            review: "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection is fantastic!"
        },
        {
            id: 4,
            name: 'Emily R.',
            review: "Shop.co has completely changed my shopping experience. Their clothes are stylish, comfortable and affordable."
        },
        {
            id: 5,
            name: 'Michael D.',
            review: "Great quality, amazing designs and fast delivery. I would definitely recommend Shop.co to everyone."
        }
    ]

    return (
        <section className="w-full py-12 md:py-16 overflow-hidden">

            <div className="max-w-[1240px] mx-auto px-4">

                {/* Heading */}
                <div className="mb-8">

                    <h1 className="text-[28px] sm:text-[32px] md:text-[36px] font-extrabold text-black">
                        OUR HAPPY CUSTOMERS
                    </h1>

                </div>

                {/* Swiper Slider */}
                <Swiper
                    slidesPerView={1}
                    spaceBetween={20}
                    loop={true}
                    navigation={true}
                    pagination={{
                        clickable: true,
                    }}

                    autoplay={{
                        delay: 1000,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}

                    modules={[Pagination, HashNavigation, Autoplay]}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                        },
                        1024: {
                            slidesPerView: 3,
                            spaceBetween: 20,
                        }
                    }}
                    className="mySwiper"
                >

                    {Review.map((item) => (

                        <SwiperSlide key={item.id}>

                            <div className="w-full min-h-[190px] border border-gray-200 rounded-[18px] p-5 bg-white">

                                {/* Stars */}
                                <div className="flex gap-1 text-[#FFC633] text-xl mb-2">
                                    ★★★★★
                                </div>

                                {/* Customer Name */}
                                <div className="flex items-center gap-2 mb-3">

                                    <h3 className="text-[15px] font-bold text-black">
                                        {item.name}
                                    </h3>

                                    <span className="w-[14px] h-[14px] rounded-full bg-green-600 text-white text-[10px] flex items-center justify-center">
                                        ✓
                                    </span>

                                </div>

                                {/* Customer Review */}
                                <p className="text-[13px] leading-[19px] text-black/60">
                                    "{item.review}"
                                </p>

                            </div>

                        </SwiperSlide>

                    ))}

                </Swiper>

            </div>

        </section>
    )
}

export default Testimonial