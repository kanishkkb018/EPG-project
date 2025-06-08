import React from 'react'
import { Cobe } from './globe'

export default function WorldSection() {
  return (
    <div className="flex flex-col min-h-screen">

      <main className="flex-grow bg-gradient-to-r from-[#00552C]  to-[#01924c] text-white">
        {/* bg-gradient-to-r from-[#162e97]  to-[#0c196a] text-white */}
        <div className="container mx-auto  py-16">
          <div className="grid md:grid-cols-2 px-16 gap-8 items-center">
          <div className="space-y-10">
  <h1 className="text-4xl md:text-4xl font-bold leading-relaxed inline-block bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent">
    Empowering stock market journeys,  
    From India to global investors
  </h1>

  <div className="grid grid-cols-2 gap-10">
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex items-center">
          <span className="text-2xl font-bold">
            <span className="text-white">Zer</span>
            <span className="text-green-500">odha</span>
          </span>
        </div>
        <p className="text-sm text-gray-300">Leading stock brokerage (India)</p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center">
          <span className="text-2xl font-bold">
            <span className="text-white">Grow</span>
            <span className="text-green-500">w</span>
          </span>
        </div>
        <p className="text-sm text-gray-300">Stock investing made simple</p>
      </div>
    </div>

    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center mr-2">
            <span className="text-blue-500 font-bold">M</span>
          </div>
          <span className="text-xl font-bold">Moneycontrol</span>
        </div>
        <p className="text-sm text-gray-300">Trusted stock market news & insights</p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center">
          <span className="text-xl font-bold">India Invest 2025</span>
        </div>
        <p className="text-sm text-gray-300">Premier stock market investor summit</p>
      </div>
    </div>
  </div>
</div>


<div className="flex items-center justify-center">
              <div className="relative w-[500px] pt-8 h-[500px]">
                {/* <div className="relative w-full h-full">
                 
					<video className="h-full w-full object-cover " src="https://res.cloudinary.com/kanishkkcloud18/video/upload/v1746571984/epg/mfmepynzcqxcvghpf4lq.mp4" autoPlay loop muted playsInline controlsList="nodownload"></video>
                </div> */}
                <Cobe/>
              </div>
            </div>
            
          </div>
          <div className="flex w-full md:max-w-[78rem] mx-auto  mt-4 justify-between items-center">
                <h2 className="text-2xl font-bold">Trusted by global investors</h2>
                <div className="w-[40rem] relative">
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[3px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
 </div>
              </div>
        </div>
      </main>
    </div>
  )
}

