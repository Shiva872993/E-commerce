import tshirt1 from '../assets/images/tshirt1.png'
import tshirt2 from '../assets/images/tshirt2.png'
import jeans from '../assets/images/jeans.png'
import shirt from '../assets/images/shirt.png'

import Tshirt3 from '../assets/images/Tshirt3.png'
import Shirt2 from '../assets/images/Shirt2.png'
import Shorts from '../assets/images/Shorts.png'
import blackjeans from '../assets/images/blackjeans.png'


// NEW ARRIVALS - ONLY 4 PRODUCTS

export const NewArrivalsProducts = [
    {
        id: 1,
        name: 'T-shirt with Tape Details',
        image: tshirt2,
        price: 120,
        rating: 4.5
    },
    {
        id: 2,
        name: 'Skinny Fit Jeans',
        image: jeans,
        price: 240,
        oldPrice: 260,
        discount: 20,
        rating: 3.5
    },
    {
        id: 3,
        name: 'Checkered Shirt',
        image: shirt,
        price: 180,
        rating: 4.5
    },
    {
        id: 4,
        name: 'Sleeve Striped T-shirt',
        image: tshirt1,
        price: 130,
        oldPrice: 160,
        discount: 30,
        rating: 4.5
    }
]


// TOP SELLING - ONLY 4 PRODUCTS

export const TopSellingProducts = [
    {
        id: 101,
        name: 'VERTICAL STRIPED SHIRT',
        image: Shirt2,
        price: 212,
        rating: 5.0
    },
    {
        id: 102,
        name: 'COURAGE GRAPHIC T-SHIRT',
        image: Tshirt3,
        price: 145,
        rating: 4.0
    },
    {
        id: 103,
        name: 'LOOSE FIT BERMUDA SHORTS',
        image: Shorts,
        price: 80,
        rating: 3.0
    },
    {
        id: 104,
        name: 'FADED SKINNY JEANS',
        image: blackjeans,
        price: 210,
        rating: 4.5
    }
]


// COMBINED DATA - ONLY FOR PRODUCT DETAILS PAGE

const Products = [
    ...NewArrivalsProducts,
    ...TopSellingProducts
]

export default Products