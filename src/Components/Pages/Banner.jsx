import React from 'react'
import { bannerLogo } from '../../assets/assets'

const Banner = () => {
  return (
    <div id='banner'>
      <div>
        {/* heading */}
        <div className='text-center my-10 mt-20'>
            <h1 className='text-3xl font-semibold text-black/80 my-5'>Our Clients</h1>
            <p className='text-md md:text-sm text-gray-600'>We have been working with some Fortune 500+ clients</p>
        </div>
        {/* logos */}
        <div className='grid md:grid-cols-6 place-items-center sm:grid-cols-3  cursor-pointer '>
           <img src={bannerLogo.logo1} alt="" className='h-12 mb-4'/>
           <img src={bannerLogo.logo2} alt="" className='h-15 mb-4'/>
           <img src={bannerLogo.logo3} alt="" className='h-15 mb-4'/>
           <img src={bannerLogo.logo4} alt="" className='h-15 mb-4'/>
           <img src={bannerLogo.logo5} alt="" className='h-15 mb-4'/>
           <img src={bannerLogo.logo6} alt="" className='h-15 mb-4'/>
        </div>
      </div>
    </div>
  )
}

export default Banner
