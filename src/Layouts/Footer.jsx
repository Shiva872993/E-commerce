import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {

  const footerLinks = [
    { title: 'COMPANY', links: [{ label: 'About Us', to: '/about' }, { label: 'Shop', to: '/shop' }, { label: 'Brands', to: '/brands' }, { label: 'Contact Us', to: '/contact' }] },
    { title: 'HELP', links: [{ label: 'Customer Support', to: '/contact' }, { label: 'Delivery Details', to: '/delivery' }, { label: 'Returns & Refunds', to: '/returns' }, { label: 'Contact Us', to: '/contact' }] },
    { title: 'ACCOUNT', links: [{ label: 'My Profile', to: '/profile' }, { label: 'My Orders', to: '/orders' }, { label: 'Wishlist', to: '/WishList' }, { label: 'Cart', to: '/CartPages' }] },
    { title: 'LEGAL', links: [{ label: 'Terms & Conditions', to: '/terms' }, { label: 'Privacy Policy', to: '/privacy-policy' }] }
  ]

  return (
    <footer className="relative z-10 w-full bg-[#F0F0F0]">

      <div className="max-w-[1140px] mx-auto px-5 md:px-0">

        <div className="grid grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr] items-start gap-x-5 gap-y-8 pt-[105px] md:pt-[135px] pb-8">

          {/* SHOP.CO */}

          <div className="col-span-2 lg:col-span-1">

            <h2 className="text-[27px] leading-none font-extrabold text-black tracking-tight mb-3">
              SHOP.CO
            </h2>

            <p className="text-[12px] text-gray-500 leading-[20px] max-w-[250px]">
              We have clothes that suits your style and which you're proud to wear. From women to men.
            </p>

            {/* SOCIAL ICONS */}

            <div className="flex items-center gap-3 mt-5">

              <span aria-label="X social profile" className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[12px] text-black">𝕏</span>

              <span aria-label="Facebook social profile" className="w-7 h-7 rounded-full bg-black flex items-center justify-center text-[13px] text-white">f</span>

              <span aria-label="Instagram social profile" className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[13px] text-black">◎</span>

              <span aria-label="Social profile" className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[13px] text-black">◉</span>

            </div>

          </div>

          {/* FOOTER LINKS */}

          {footerLinks.map((item, index) => (

            <div key={index} className="min-w-0">

              <h3 className="text-[12px] leading-none font-semibold tracking-[2px] text-black mb-5 whitespace-nowrap">
                {item.title}
              </h3>

              <ul className="flex flex-col gap-3">

                {item.links.map((link, i) => (
                  <li key={i}>
                    <Link to={link.to} className="text-[12px] text-gray-500 hover:text-black transition">{link.label}</Link>
                  </li>
                ))}

              </ul>

            </div>

          ))}

        </div>

        {/* BOTTOM FOOTER */}

        <div className="border-t border-gray-300 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-[11px] text-gray-500 text-center">
            SHOP.CO © 2026, All Rights Reserved
          </p>

          {/* PAYMENT ICONS */}

          <div className="flex items-center justify-center gap-2">

            <div className="bg-white rounded px-2 py-1 text-[10px] font-bold italic text-blue-700">VISA</div>

            <div className="bg-white rounded px-2 py-1 flex items-center">
              <span className="w-3 h-3 rounded-full bg-red-500"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-400 -ml-1.5"></span>
            </div>

            <div className="bg-white rounded px-2 py-1 text-[10px] font-bold text-blue-700">PayPal</div>

            <div className="bg-white rounded px-2 py-1 text-[10px] font-bold text-black">Pay</div>

            <div className="bg-white rounded px-2 py-1 text-[10px] font-bold text-gray-600">G Pay</div>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer