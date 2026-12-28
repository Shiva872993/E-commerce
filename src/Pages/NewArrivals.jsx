import React from 'react'



import ProductCard from '../Components/products/ProductCard'
import Button from '../Components/common/Button'
import { NewArrivalsProducts } from '../data/Products'
import { Link } from 'react-router-dom';


const NewArrivals = () => {



    return (
        <section className="w-full bg-white py-10 sm:py-12 md:py-14 px-4 sm:px-6 lg:px-10 xl:px-[100px]">

            {/* Heading */}
            <h2 className="font-integral font-bold text-[24px] sm:text-[30px] md:text-[36px] lg:text-[40px] text-center mb-8 sm:mb-10">
                NEW ARRIVALS
            </h2>

            {/* Mobile Slider / Desktop Grid */}
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 scrollbar-hide md:grid md:grid-cols-3 lg:grid-cols-4 md:overflow-visible md:pb-0">

                {NewArrivalsProducts.map((item) => (
                    <div key={item.id} className="min-w-[75%] sm:min-w-[45%] snap-start md:min-w-0">
                        <ProductCard
                            key={item.id}
                            id={item.id}
                            name={item.name}
                            image={item.image}
                            price={item.price}
                            oldPrice={item.oldPrice}
                            discount={item.discount}
                            rating={item.rating}
                        />
                    </div>
                ))}

            </div>

            {/* View All */}


            <div className="flex justify-center mt-8 sm:mt-10">
                <Link to={'/new-arrivals'}>
                    <Button text='View All' />
                </Link>
            </div>

            {/* Divider */}
            <div className="w-full border-t border-black/10 mt-10 sm:mt-12"></div>

        </section>
    )
}

export default NewArrivals