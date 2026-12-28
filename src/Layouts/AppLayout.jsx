import React from 'react'
import Header from './Header'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Latestoffer from '../Pages/Latestoffer'

const AppLayout = () => {
    return (
        <div className="w-full m-0 p-0">

            <Header />

            <main className="w-full m-0 p-0">
                <Outlet />
            </main>

            <div className="relative z-20 mb-[-90px]">
                <Latestoffer />
            </div>

            <Footer />

        </div>
    )
}

export default AppLayout