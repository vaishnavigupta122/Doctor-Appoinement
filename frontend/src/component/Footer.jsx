import React from 'react'
import { assets } from "../assets/assets_frontend/assets";

const Footer = () => {
    return (
        <div className='md:mx-10'>
            <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-50 text-sm' >
                {/* left side   */}
                <div>
                    <img className='mb-5 w-40' src={assets.logo} alt="" />
                    <p className='w-full md:w-2/3 text-gray-600 leading-6 ' >There is the appointement  of the doctors </p>
                </div>
                {/* center section */}
                <div>
                    <p className='text-xl font-medium mb-5'>
                        COMAPANY
                    </p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Contact Us</li>
                        <li>Privacy Policy</li>
                        <li></li>
                    </ul>
                </div>
                {/* right side */}
                <div>
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>+1-212-456-789</li>
                        <li>vaishnavigupta729@gmail.com</li>
                    </ul>
                </div>
            </div>
            {/* last part */}
            <div>
                <hr />
                <p className='py-5 text-sm text-center'>
                    Copyright 2026@ DocEase-All right Reserved....
                </p>
            </div>

        </div>
    )
}

export default Footer