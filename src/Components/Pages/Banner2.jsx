import React from 'react'
import { banner2} from '../../assets/assets'

function Banner2() {
  return (
    <div>
          <div>
            {/* heading */}
            <div className='text-center my-10'>
                <h1 className='md:text-3xl font-semibold text-black/80 mt-20 text-2xl'>Manage your entire community</h1>
                <h1 className='md:text-3xl font-semibold text-black/80 my-2 text-2xl'>in a single system</h1>
                <p className='text-md md:text-sm text-gray-600'>Who is Nexcent suitable for?</p>
            </div>
            {/* logos */}
           <div className='grid sm;grid-col-1 md:grid-cols-3 place-items-center text-center '>
            {banner2.map((data)=>(
                <div key={data.id} className=' flex flex-col items-center'>
                <img src={data.img} alt="img" className='h-12 w-12'/>
                <h1 className='text-2xl font-semibold md:text-3xl '>{data.title}</h1>
                <p className='text-md md:text-sm text-gray-600 px-8 py-3'>{data.description}</p>
                </div>
            ))

            }
           </div>
          </div>
        </div>
  )
}

export default Banner2
