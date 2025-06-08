import React from 'react';

import { Card } from './card';

const Index = () => {
  return (

    <main className="flex-grow bg-gradient-to-b from-[#00B960] to-[#00552C]">
      {/* bg-gradient-to-b from-[#112A90] to-[#07073F] */}

      <div className="container mx-auto  px-20 py-20">
        <div className="flex justify-center items-center mb-12">
          <h2 className="text-3xl md:text-4xl text-center max-w-4xl font-bold text-white">Unlock significant returns by engaging in company's early growth stages</h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-14">
          <Card className="bg-gradient-to-tr from-[#000000] to-[#191a1c]  text-white p-6 rounded-xl border-none">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-start space-x-2">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16  rounded-full flex items-center justify-center">
                    <img src="https://kubergrow.com/wp-content/uploads/2024/10/1st.svg" alt="" />  </div>
                </div>

              </div>

              <div className=" space-y-4 text-start">
                <div className="text-xl font-bold">
                  <span className="text-md font-bold text-white ">Low Ticket Size</span>
                </div>
                <p className="text-sm text-white/60">Start investing in private opportunities with just ₹10,000 and access high-growth potential today!</p>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-tr from-[#000000] to-[#191a1c]  text-white p-6 rounded-xl border-none">
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-start space-x-2">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16  rounded-full flex items-center justify-center">
                    <img className='' src="https://kubergrow.com/wp-content/uploads/2024/10/3rd.svg" alt="" />  </div>
                </div>

              </div>

              <div className=" space-y-4 text-start">
                <div className="text-xl font-bold">
                  <span className="text-md font-bold text-white ">Research-driven</span>
                </div>
                <p className="text-sm text-white/70">Financial reports are extensively researched, analyzed, and documented by approved research analyst</p>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-tr from-[#000000] to-[#191a1c]  text-white p-6 rounded-xl border-none">
            {/* from-[#202065] to-[#203eb5] */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center justify-start space-x-2">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16  rounded-full flex items-center justify-center">
                    <img src="https://kubergrow.com/wp-content/uploads/2024/10/4th.svg" alt="" />  </div>
                </div>

              </div>

              <div className=" space-y-4 text-start">
                <div className="text-xl font-bold">
                  <span className="text-md font-bold text-white ">Fast & Simple</span>
                </div>
                <p className="text-sm text-white/70">Invest effortlessly in three simple steps: confirm, order, and pay for a smooth investment journey.</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </main>

  );
};

export default Index;
