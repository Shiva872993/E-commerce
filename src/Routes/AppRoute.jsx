import React from 'react'
import AppLayout from '../Layouts/AppLayout'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Shop from '../Pages/Shop/Shop'
import ProductDetails from '../Pages/Shop/ProductsDetails'
import CartPages from '../Pages/CartPages'
import WishList from '../Pages/WishList'
import Category from '../Pages/Shop/Category'
import Signup from '../Pages/Auth/Signup'
import SignIn from '../Pages/Auth/SignIn'
import NewArrivalsPage from '../Pages/NewArrivalsPage'
import ScrollToTop from '../Components/common/ScrollToTop'
import Checkout from '../Pages/Checkout/Checkout'
import OrderSuccess from "../Pages/Checkout/OrderSuccess";
import MyOrders from '../Pages/Shop/MyOrders'
import Profile from '../Pages/Profile'
import NotFound from '../Pages/NotFound'
import Brands from '../Pages/Brands'
import SearchResults from '../Pages/SearchResults'
import ForgotPassword from '../Pages/ForgotPassword'
import About from '../Pages/Info/About'
import Contact from '../Pages/Info/Contact'
import Policy from '../Pages/Info/Policy'




const AppRoute = () => {
    return (
        <>
            <BrowserRouter>

                <ScrollToTop />
                <Routes>
                    <Route element={<AppLayout />}>
                        <Route path='/' element={<Home />} />
                        <Route path='/shop' element={<Shop />} />
                        <Route path='/products/:id' element={<ProductDetails />} />
                        <Route path='/CartPages' element={<CartPages />} />
                        <Route path='/WishList' element={<WishList />} />
                        <Route path="/category/:categoryName" element={<Category />} />

                        <Route path="/signup" element={<Signup />} />
                        <Route path="/signin" element={<SignIn />} />
                        <Route path='/new-arrivals' element={<NewArrivalsPage />} />
                        <Route path='/brands' element={<Brands />} />
                        <Route path='/search' element={<SearchResults />} />
                        <Route path='/forgot-password' element={<ForgotPassword />} />
                        <Route path='/about' element={<About />} />
                        <Route path='/contact' element={<Contact />} />
                        <Route path='/privacy-policy' element={<Policy />} />
                        <Route path='/terms' element={<Policy type='terms' />} />
                        <Route path='/returns' element={<Policy type='returns' />} />
                        <Route path='/delivery' element={<Policy type='delivery' />} />
                        <Route path='/policy/:type' element={<Policy />} />

                        <Route path='/checkout' element={<Checkout />} />
                        <Route path="/order-success" element={<OrderSuccess />} />

                        <Route path="/orders" element={<MyOrders/>} />
                        <Route path="/profile" element={<Profile/>} />
                        <Route path="*" element={<NotFound/>} />
                    </Route>
                </Routes>
            </BrowserRouter>
        </>
    )
}

export default AppRoute