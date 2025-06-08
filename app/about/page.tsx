import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-background">      
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-brand-darkblue to-brand-purple/30 py-16">
        <div className="container mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-4">About</h1>
        </div>
      </div>
      
      {/* Who We Are Section */}
      <div className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block bg-brand-purple/20 rounded-full px-6 py-2 text-brand-purple font-medium mb-2">
                ABOUT US
              </div>
              <h2 className="text-4xl font-bold mb-6">Who We Are?</h2>
              <p className="text-lg text-gray-300 leading-relaxed">
                At <span className="text-brand-green font-medium">EPG Financials</span>, We are a premier Pre-IPO investment <span className="text-brand-green font-medium">platform connecting accredited investors with high-growth private companies </span>before they go public. Backed by expert due diligence and deep industry networks, we offer exclusive access to pre-IPO equity opportunities—empowering investors to capitalize on early-stage growth and support the next generation of market leaders.
              </p>
              
              <div className="bg-gradient-to-r from-brand-purple to-brand-green/30 rounded-2xl p-6 mt-8">
                <div className="flex items-center justify-center">
                  <div className="text-2xl font-bold">SINCE 2020</div>
                </div>
              </div>
            </div>
            <div className="bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] p-1 rounded-xl flex justify-center">
              <img 
                src="https://i.pinimg.com/736x/44/9a/2e/449a2e2d3e6669e3285e716638c437f1.jpg" 
                alt="Team discussing investment strategies" 
                className="rounded-xl shadow-xl max-w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Our Values Section */}
      <div className="py-20 bg-gradient-to-br from-[#00B960] to-[#00552C]">
        <div className="container mx-auto">
          <div className="inline-block bg-brand-purple/20 rounded-full px-6 py-2 text-brand-purple font-medium mb-2">
            OUR VALUES
          </div>
          <div className="flex items-center">
            <div className='w-full '>
              <h2 className="text-4xl font-bold mb-6">Impact & Goals</h2>
              <div className="grid grid-cols-2 gap-6 mt-10">
                <div className="bg-black rounded-xl p-6  border-[1px] border-[#AD8211] relative overflow-hidden">
                  <div className="bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#AD8211_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] h-16 w-16 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="
                    text-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)]"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><path d="m9 11 3 3L22 4"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Integrity & Transparency</h3>
                  <p className="text-sm text-gray-300">We believe in full disclosure and ethical business practices.</p>
                  <div className="absolute bottom-0 right-0 bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#3B3B3B_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] h-10 w-10 rounded-tl-xl flex items-center justify-center">
                    <span className="text-black">01</span>
                  </div>
                </div>
                
                <div className="bg-black rounded-xl p-6  border-[1px] border-[#AD8211] relative overflow-hidden">
                  <div className="bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#AD8211_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] h-16 w-16 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"></path><path d="M10 2c1 .5 2 2 2 5"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Innovation & Excellence</h3>
                  <p className="text-sm text-gray-300">We leverage cutting-edge technology to refine our investment strategies.</p>
                  <div className="absolute bottom-0 right-0 bg-brand-purple/20 h-10 w-10 rounded-tl-xl flex items-center justify-center">
                    <span className="text-brand-purple">02</span>
                  </div>
                </div>
                
                <div className="bg-black rounded-xl p-6  border-[1px] border-[#AD8211] relative overflow-hidden">
                  <div className="bg-[radial-gradient(61.17%_178.53%_at_38.83%_-13.54%,#AD8211_0%,#AD8211_12.61%,#FFE6A4_50%,#AD8211_80%,#FFE6A4_100%)] h-16 w-16 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-purple"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Client-Centric Approach</h3>
                  <p className="text-sm text-gray-300">Your financial success is our top priority.</p>
                  <div className="absolute bottom-0 right-0 bg-brand-purple/20 h-10 w-10 rounded-tl-xl flex items-center justify-center">
                    <span className="text-brand-purple">03</span>
                  </div>
                </div>
                
                <div className="bg-black rounded-xl p-6  border-[1px] border-[#AD8211] relative overflow-hidden">
                  <div className="bg-brand-purple/30 h-16 w-16 rounded-xl flex items-center justify-center mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-purple"><path d="M21.42 10.922a1 1 0 0 0-.55-1.32l-1.72-.7a1 1 0 0 1-.62-.93v-1c0-.918-.73-1.65-1.65-1.65h-2a1 1 0 0 1-.926-.61l-.17-.42a1 1 0 0 0-1.851 0l-.17.42a1 1 0 0 1-.928.61h-3.28l-2.209-1.99a1.05 1.05 0 0 0-1.43 0L2 6.112a1 1 0 0 0 0 1.4l3.02-2.11L2 8.112"></path><path d="m17.43 15.044-1.7-.7a1 1 0 0 1-.62-.93v-1c0-.92-.73-1.65-1.65-1.65h-4.1a1 1 0 0 0-1 1v2.07a1 1 0 0 1-.62.93l-2.68 1.1a1 1 0 0 0-.63 1.28l.28.69a1 1 0 0 0 1.28.63l2.67-1.1a1 1 0 0 1 .38-.08h5.03a1 1 0 0 1 .4.09l3.8 1.55a1 1 0 0 0 1.33-.48l.4-.98a1 1 0 0 0-.57-1.33Z"></path></svg>
                  </div>
                  <h3 className="text-xl font-bold mb-3">Continuous Learning & Growth</h3>
                  <p className="text-sm text-gray-300">We empower investors through webinars, reports, and consultations.</p>
                  <div className="absolute bottom-0 right-0 bg-brand-purple/20 h-10 w-10 rounded-tl-xl flex items-center justify-center">
                    <span className="text-brand-purple">04</span>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
          <div className="space-y-6 text-center">
              <p className="text-lg text-gray-300 leading-relaxed">
                Through these values, KuberGrow Financials aim to positively impact the financial industry and help investors build lasting wealth.
              </p>
            </div>
        </div>
      </div>
      
      {/* Our Approach Section */}
      <div className="py-20 bg-background">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex h-full  justify-center">
              <img 
                src="https://i.pinimg.com/736x/af/aa/9e/afaa9e93bdb96d7ad9b8f5c9cd273f49.jpg" 
                alt="Financial analysts working" 
                className="rounded-xl shadow-xl max-w-full h-full"
              />
            </div>
            <div className="space-y-6 ">
              <div className="inline-block bg-white rounded-full px-6 py-2 text-black font-medium mb-2">
                Commitment to Integrity
              </div>
              <h2 className="text-4xl font-bold mb-6">Our Approach</h2>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-brand-green/20 flex items-center justify-center mt-1 mr-3">
                    <div className="h-2 w-2 rounded-full bg-brand-green"></div>
                  </div>
                  <div>
                    <span className="font-bold text-brand-green">Verified & Transparent:</span>
                    <span className="text-gray-300"> We conduct thorough due diligence before listing any investment opportunity.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-brand-green/20 flex items-center justify-center mt-1 mr-3">
                    <div className="h-2 w-2 rounded-full bg-brand-green"></div>
                  </div>
                  <div>
                    <span className="font-bold text-brand-green">Secure & Compliant:</span>
                    <span className="text-gray-300"> Transactions are directly linked to your demat account, ensuring complete safety.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-brand-green/20 flex items-center justify-center mt-1 mr-3">
                    <div className="h-2 w-2 rounded-full bg-brand-green"></div>
                  </div>
                  <div>
                    <span className="font-bold text-brand-green">Risk-Assessed & Growth-Oriented:</span>
                    <span className="text-gray-300"> Our investment options are curated based on market performance, risk mitigation, and growth potential.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <div className="h-6 w-6 rounded-full bg-brand-green/20 flex items-center justify-center mt-1 mr-3">
                    <div className="h-2 w-2 rounded-full bg-brand-green"></div>
                  </div>
                  <div>
                    <span className="font-bold text-brand-green">Backed by Expert Guidance:</span>
                    <span className="text-gray-300"> Our seasoned financial experts provide strategic insights and continuous support to help investors navigate the pre-IPO market with confidence.</span>
                  </div>
                </li>
              </ul>
              <div className="mt-8">
                <Button className="rounded-full px-8 py-6 bg-brand-green hover:bg-brand-lightgreen text-white text-lg">
                  GET STARTED <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Key Elements of Our Mission Section */}
      <div className="py-20 bg-gradient-to-br from-[#00B960] to-[#00552C]">
        <div className="container mx-auto">
          <div className="inline-block  rounded-full px-6 py-2 bg-black text-white font-medium mb-4">
            Our Journey
          </div>
          <h2 className="text-4xl font-bold mb-12">Key Elements of Our Mission</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="flex gap-6">
              <div className="h-16 w-16 bg-gradient-to-br from-[#FFE6A4] to-[#AD8211] rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect x="3" y="8" width="18" height="12" rx="2"></rect><path d="M7 8v1"></path><path d="M17 8v1"></path><path d="M15 12H9"></path><rect x="7" y="2" width="10" height="6" rx="2"></rect></svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Democratizing Investment Opportunities</h3>
                <p className="text-gray-300">
                  Making high-value pre-IPO & Private Equity investments accessible to everyone.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="h-16 w-16 bg-gradient-to-br from-[#FFE6A4] to-[#AD8211] rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M3 21h18"></path><path d="m9 8 3-5 3 5"></path><path d="M10 12v4h4v-4"></path><path d="m8 16 4-4 4 4"></path><path d="M18 12h.01"></path><path d="M6 12h.01"></path><path d="M13 12h.01"></path><path d="M18 16h.01"></path><path d="M6 16h.01"></path><path d="M13 16h.01"></path></svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Empowering Investors</h3>
                <p className="text-gray-300">
                  Providing in-depth research, expert insights, and financial education for informed decision-making.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="h-16 w-16 bg-gradient-to-br from-[#FFE6A4] to-[#AD8211] rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M18 8c0 4.5-6 9-6 9s-6-4.5-6-9a6 6 0 0 1 12 0"></path><circle cx="12" cy="8" r="2"></circle></svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Building Long-Term Wealth</h3>
                <p className="text-gray-300">
                  Focusing on sustainable and strategic financial growth and market trends to identify lucrative opportunities.
                </p>
              </div>
            </div>
            
            <div className="flex gap-6">
              <div className="h-16 w-16 bg-gradient-to-br from-[#FFE6A4] to-[#AD8211] rounded-full flex items-center justify-center shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Ensuring Security & Compliance</h3>
                <p className="text-gray-300">
                  Offering 100% demat based investments, ensuring full transparency and reliability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>     
    </div>
  );
};

export default About;