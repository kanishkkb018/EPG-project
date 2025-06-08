import React from 'react';

const InvestmentProcess = () => {
  const steps = [
    {
      number: 1,
      title: "Reserve Access",
      description: "Submit a request to access our portal; we'll notify you via email with your access code."
    },
    {
      number: 2,
      title: "Login to Panel",
      description: "Create account using access code to explore list of companies available for investment."
    },
    {
      number: 3,
      title: "Add Demat ID",
      description: "Select your desired investment and provide your Demat ID for seamless share transfer."
    },
    {
      number: 4,
      title: "Invest & Diversify",
      description: "Begin building and diversifying your portfolio with our user-friendly platform."
    }
  ];

  // bg-[url('https://res.cloudinary.com/kanishkkcloud18/image/upload/v1746365044/Kanishkk/xxkvcteuz5dmo72bjmvk.png')] 
  //    bg-cover bg-center

  return (
    <div className="md:py-16 py-10 -z-10 
     ">
      <div className="flex text-center">
    <h1 className='text-xl md:text-5xl text-center font-sans font-semibold mx-auto inline-block bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#888787_12.61%,#FFFFFF_50%,#888787_80%,#3B3B3B_100%)] bg-clip-text text-transparent '>The Process To Invest</h1>
   </div> 
   <div className="w-[40rem] mx-auto relative mt-4">
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-[2px] w-3/4 blur-sm" />
        <div className="absolute inset-x-20 top-0 bg-gradient-to-r from-transparent via-indigo-500 to-transparent h-px w-3/4" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-[3px] w-1/4 blur-sm" />
        <div className="absolute inset-x-60 top-0 bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px w-1/4" />
 </div>
      <section className='flex pt-28 justify-center space-x-6 px-10 '>
      <div className="card green">
    <div className="card-header">
      <div className="font-bold absolute -ml-5 -mt-48 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent ">STEP 1</div>
    <div className="w-[1px] h-32 -top-8 ml-3 inset-10 absolute z-[999] bg-neutral-600"/>

      <div className="p-2 -mb-36 ml-3 bg-neutral-600/40 rounded-full">
        <div className=" h-4 w-4 bg-green-500 rounded-full"/>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0" clipRule="evenodd" />
      </svg>
    </div>
    <div className="px-8 space-y-5 mt-10">
    <h3 className='text-3xl text-center '>Reserve <br/> Access</h3>

    <p className='text-sm text-start text-neutral-400'>Submit a request to access our portal; we'll notify you via email with your access code.</p>
</div>
  
  </div>
  <div className="card green">
    <div className="card-header">
    <div className="font-bold absolute -ml-5 -mt-48 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent">STEP 2</div>
    <div className="w-[1px] h-32 -top-8 ml-3 inset-10 absolute z-[999] bg-neutral-600"/>

      <div className="p-2 -mb-36 ml-3 bg-neutral-600/40 rounded-full">
        <div className=" h-4 w-4 bg-green-500 rounded-full"/>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0" clipRule="evenodd" />
      </svg>
    </div>
    <div className="px-8 space-y-5 mt-10">
    <h3 className='text-3xl text-end'>Login to Panel</h3>

    <p className='text-sm text-start text-neutral-400'>Create account using access code to explore list of companies available for investment.</p>
</div>
  
  </div>
  <div className="card green">
    <div className="card-header">
    <div className="font-bold absolute -ml-5 -mt-48 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent">STEP 3</div>
    <div className="w-[1px] h-32 -top-8 ml-3 inset-10 absolute z-[999] bg-neutral-600"/>

      <div className="p-2 -mb-36 ml-3 bg-neutral-600/40 rounded-full">
        <div className=" h-4 w-4 bg-green-500 rounded-full"/>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0" clipRule="evenodd" />
      </svg>
    </div>
    <div className="px-8 space-y-5 mt-10">
    <h3 className='text-3xl text-end'>Add Demat ID</h3>

    <p className='text-sm text-start text-neutral-400'>Select your desired investment and provide your Demat ID for seamless share transfer.</p>
</div>
   
  </div>
  <div className="card green">
    <div className="card-header">
    <div className="font-bold absolute -ml-5 -mt-48 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] bg-clip-text text-transparent">STEP 4</div>
    <div className="w-[1px] h-32 -top-8 ml-3 inset-10 absolute z-[999] bg-neutral-600"/>

      <div className="p-2 -mb-36 ml-3 bg-neutral-600/40 rounded-full">
        <div className=" h-4 w-4 bg-green-500 rounded-full"/>
      </div>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
        <path fillRule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0" clipRule="evenodd" />
      </svg>
    </div>
    <div className="px-8 space-y-5 mt-10">
    <h3 className='text-3xl text-center'>Invest & <br/> Diversify</h3>

    <p className='text-sm text-start text-neutral-400'>Begin building and diversifying your portfolio with our user-friendly platform.</p>
</div>
   
  </div>
</section>
    </div>
  );
};

export default InvestmentProcess;
