import { useState } from 'react'

import { FaHeadset, FaArrowRight, FaRegCompass, FaCartShopping, FaLocationDot, FaMessage, FaBookOpen, FaFileCode, FaFileExport, FaSquareXTwitter } from "react-icons/fa6";
import { MdWebhook, } from "react-icons/md";
import { TbPlugConnected } from "react-icons/tb";
import { FiLink2 } from "react-icons/fi";
import { BsFillMenuButtonFill } from "react-icons/bs";
import { IoIosWarning } from "react-icons/io";
import { FaFacebookSquare, FaInstagramSquare, FaGithubSquare, FaLinkedin } from "react-icons/fa";

import img1 from './assets/img_1.png'
import img2 from './assets/img_2.png'
import img3 from './assets/img_3.png'
import img4 from './assets/img_4.png'

import img5 from './assets/img_5.png'
import img6 from './assets/img_6.png'
import img7 from './assets/img_7.png'
import img8 from './assets/img_8.png'

import img9 from './assets/img_9.png'
import img10 from './assets/img_10.png'
import img11 from './assets/img_11.png'
import img12 from './assets/img_12.png'

import img13 from './assets/img_13.png'
import img14 from './assets/img_14.png'
import img15 from './assets/img_15.png'
import img16 from './assets/img_16.png'

import img20 from './assets/img_20.png'

import card1 from './assets/card1.png'
import card2 from './assets/card2.png'
import card3 from './assets/card3.png'



function App() {

  return (
    <>
      {/* Navbar */}
      <div className='flex justify-between min-h-1 w-full fixed bg-white shadow-lg z-3'>
        <div className='flex justify-between w-[94%] mx-auto'>
          <div className='w-50'>
            <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-7IH0VPsfmHwYVxNapdCiwGNUK8rWk4JBuE9usOoZiHn_h7osooUNzmnGZJaCjvwn52LM9AoZi_DKpLQxzl270uLNS86RBNSktG907Fyt5WSob0C2iASq9r3sSUBv1zecOdaAeVNbcu_AYIO-b_4ZHtQmuDLMJmCYEX6-r5OzNtqT6f2fbttEZMiUMfs/s740/razorpay.png" alt="" />
          </div>

          <div className='mt-4 flex items-center'>
            <div className='me-30'>
              <ul className='flex gap-5'>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Payment</a></li>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Banking+</a></li>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Payroll</a></li>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Engage</a></li>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Partners</a></li>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Resources</a></li>
                <li><a href="" className='hover:text-blue-600 hover:border-b-2 pb-3.5'>Pricing</a></li>
              </ul>
            </div>

            <div className='items-center'>
              <ul className='flex gap-5 items-center'>
                <li><a href="" className='hover:text-blue-600 text-2xl'><FaHeadset /></a></li>
                <li><a href=""><img className='w-10' src="data:image/png;base64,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" alt="" /></a></li>

                <div className='flex'>
                  <button className='bg-white text-blue-600 border border-blue-600 px-5 py-2 rounded-lg hover:bg-blue-50 me-3'>Login</button>
                  <button className='flex bg-blue-600 text-white border border-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700'>SignUp <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
                </div>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* First Section */}
      <div className='bg-linear-to-b from-white to-blue-200'>
        <div className='flex flex-col h-150 w-[94%]'>
          <div className='flex mt-20 items-center'>
            <div className='-mt-20 ms-15 me-auto'>
              <h1 className='text-[40px] font-semibold text-blue-700'>Easy In-Store Payments</h1>
              <h1 className='text-[40px] -mt-2 font-semibold text-gray-900'>for India's boldest distruptors</h1>

              <p className='mt-3 text-gray-700 text-[15px]'>Quick Payments | Seamless Intigration | Top-tier UPI Stack</p>

              <div className='flex mt-5'>
                <button className='flex bg-blue-600 font-semibold text-white border border-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700'>SignUp Now <span className='ms-3 mt-1'><FaArrowRight /></span> </button>

                <button className='text-blue-600 font-semibold px-5 py-2 hover:underline'>Know More</button>
              </div>
            </div>


            <div className='flex -ms-20'>
              <img src="https://framerusercontent.com/images/wbiGlgM3MnvENjxeAwDiWdOGWRA.png?scale-down-to=1024" className='h-130 absolute z-1' alt="" />
              <img src="https://framerusercontent.com/images/K67zqxljSwqr3qyboWbs4TwnLME.png?scale-down-to=1024" className='h-130 ms-65' alt="" />

              <div className='absolute ms-110 mt-10 justify-center w-50'>
                <div className='bg-blue-100 p-3 text-center'>
                  <h1 className='text-blue-950 font-bold text-lg'>Razorpay POS</h1>
                  <p className='text-xs text-gray-600'>POWERS <b className='font-mono text-lg'>WOW</b></p>
                </div>

                <div className='bg-black/20 backdrop-blur-none'>
                  <img src="https://framerusercontent.com/images/oMZUEP5jITUghScw1adVdQiJDM4.png?scale-down-to=512" className='h-50' alt="" />

                </div>
                <p className='text-white text-center font-mono'>WOW! MOMO FOUNDER</p>
              </div>

            </div>
          </div>
        </div>


        <div className='flex bg-white w-[94%] rounded-xl mx-auto py-5'>
          <div className='bg-blue-700 h-5 w-1 rounded-r-sm me-4'></div>

          <ul className='flex gap-4 text-sm'>
            <li className='flex'><FaRegCompass className='mt-0.5 me-2' />I'm here to</li>
            <li><a href="" className='bg-gray-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 hover:text-blue-800'>Accecpt Payments</a></li>
            <li><a href="" className='bg-gray-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 hover:text-blue-800'>Make Payments</a></li>
            <li><a href="" className='bg-gray-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 hover:text-blue-800'>Start Business Banking</a></li>
            <li><a href="" className='bg-gray-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 hover:text-blue-800'>Get Credit Loans</a></li>
            <li><a href="" className='bg-gray-200 px-3 py-1.5 rounded-lg hover:bg-blue-100 hover:text-blue-800'>Automate Payroll</a></li>
          </ul>
        </div>

        <div className='w-[98%] p-6 align-middle mx-auto'>
          <ul className='flex gap-5 items-center'>
            <li><img src="https://framerusercontent.com/images/DaICki1qSQnwmkpLsl3KuKS7eg.png?scale-down-to=512" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/x2Zm6zi427C3aYm224pjFo5WA.png?scale-down-to=512" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/aFO8PmSrDButYhI8cb5WRNGitQ.png?scale-down-to=512" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/loQFVf8midy8jXbZfBVgQJaH27o.png?scale-down-to=512" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/5MawuwWfqVlf62PdluvVangBqk.png" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/GxEjqBJwBqszrAT7J3yxzd8JNvY.png?scale-down-to=512" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/Ilr3bxmQOETtoVodcxWBbTmfg.png?scale-down-to=512" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
            <li><img src="https://framerusercontent.com/images/vObQP9CoD4bZz7StLm9YcIqua4.png" alt="" className='h-15 bg-white px-3 py-2 rounded-lg border border-gray-400' /></li>
          </ul>
        </div>
      </div>


      {/* -------------------------------------------- */}


      {/* Second Section*/}
      <div className='second w-[94%] mt-10 mb-10 mx-auto'>
        <div className='flex'>
          <div className='bg-blue-800 h-90 p-5 rounded-bl-3xl rounded-tr-3xl'>
            <h1 className='text-green-300 text-[110px] font-stretch-ultra-expanded'>Celebrating <br /> <span className='text-[80px] text-white mt-10'>The</span> Boldest of India</h1>

            <hr className='border border-white -mt-4' />

            <div className='flex mt-18 justify-between'>
              <p className='text-white text-sm'>Bold ambition. Relentless grit.</p>
              <button className='font-semibold text-white underline'> Explore</button>
            </div>
          </div>

          <div className='bg-blue-800 h-90 p-5 mb-9'>
            <img src="https://framerusercontent.com/images/paW0DPSLT1oGu0wz6hVyRlyGJQ.png?scale-down-to=2048" className='w-[800px] items-center rounded-bl-3xl rounded-tr-3xl' />
          </div>
        </div>


        <h2 className='text-5xl font-semibold'>The all in One <i className='text-green-600'>Finance Platform</i></h2>
        <h2 className='text-5xl font-semibold'>you’ve been looking for </h2>

        <div className='mt-7'>
          <ul className='flex gap-1 text-lg'>
            <li className='text-gray-500'>With Razorpay, you can : | </li>
            <li><a href="" className='font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-200'>Accecpt Payments</a></li>
            <li><a href="" className='font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-200'>Make Payments</a></li>
            <li><a href="" className='font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-200'>Start Business Banking</a></li>
            <li><a href="" className='font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-200'>Automate Payroll</a></li>
            <li><a href="" className='font-semibold px-3 py-1.5 rounded-lg hover:bg-gray-200'>Get Credit Loans</a></li>
          </ul>
        </div>
      </div>


      {/* ------------------------------------------------------------ */}

      {/* Third Section */}
      <div className='w-[94%] mb-10 bg-white p-12 mx-auto rounded-2xl shadow-lg'>
        <h1 className='text-3xl font-bold'>Accept Payments</h1>
        <ul className='flex gap-7 mt-6 '>
          <li className='font-semibold text-lg border-b-5 pb-2 border-green-700'><a href="">Top Products</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">On Website/App</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">Plugins</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">On Social Media</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">In Store</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">Cross Border</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">With Smart Ad-Ons</a></li>
        </ul>

        <hr className='mt-[-3px] border border-gray-400' />

        <div className='flex mt-10 gap-4 justify-between'>
          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img1} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payment Gateways</h1>
              <p className='text-sm text-gray-600'>Offer a Seamless Payment Experince on Your website or app.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img2} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payment Button</h1>
              <p className='text-sm text-gray-600'>Effortlessly add a pay now button without any code requirement</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img3} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payment Links</h1>
              <p className='text-sm text-gray-600'>Creates and share links over email, text to assest payment instantly.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img4} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Razorpay POS</h1>
              <p className='text-sm text-gray-600'>Accept seamless in-store payments with india's host POS Solution.</p>
            </div>
          </div>
        </div>
      </div>



      {/* ---------------------------------------------------------------------- */}

      {/* Fourth Section */}
      <div className='w-[94%] bg-white mb-10 p-12 mx-auto rounded-xl shadow-lg'>
        <h1 className='text-3xl font-bold'>Make Payouts</h1>

        <div className='flex mt-10 gap-4 justify-between'>
          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img5} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>API & Bulk Payouts</h1>
              <p className='text-sm text-gray-600'>Make Multiple layouts with a single click for your dashboard.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img6} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Source To Pay</h1>
              <p className='text-sm text-gray-600'>Control and optimize vendor payments with an integrated payable solution.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img7} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payout Links</h1>
              <p className='text-sm text-gray-600'>Share payout links to instants payments, no bank details needed.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img8} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Tax Payments</h1>
              <p className='text-sm text-gray-600'>Online Tax payments in a single click.</p>
            </div>
          </div>
        </div>
      </div>




      {/* ---------------------------------------------------------------------- */}

      {/* Fifth Section */}
      <div className='w-[94%] bg-white mb-10 p-12 mx-auto rounded-xl shadow-lg'>
        <h1 className='text-3xl font-bold'>Start Business Banking</h1>

        <div className='flex mt-10 gap-4 justify-between'>
          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img9} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Create Account</h1>
              <p className='text-sm text-gray-600'>Automate Banking with India's top current accounts standard.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img10} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Escrow Account</h1>
              <p className='text-sm text-gray-600'>Automate Escrow money transfers with total safety and compliances.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img11} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payout Links</h1>
              <p className='text-sm text-gray-600'>Share payout links to instants payments, no bank details needed.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img12} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Accounting Intigration</h1>
              <p className='text-sm text-gray-600'>Easy Intigration with your accounting software.</p>
            </div>
          </div>
        </div>
      </div>





      {/* ---------------------------------------------------------------------- */}

      {/* Sixth Section */}
      <div className='w-[94%] bg-white mb-10 p-12 mx-auto rounded-xl shadow-lg'>
        <h1 className='text-3xl font-bold'>Automate Payroll</h1>

        <div className='flex mt-10 gap-4 justify-between'>
          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img13} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payroll for Startup's</h1>
              <p className='text-sm text-gray-600'>Master Payrolls and compliance with a solution built just for a stratup.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img14} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payroll of CAs</h1>
              <p className='text-sm text-gray-600'>Trasfer payroll and compliance for your clients with RazorpayX.</p>
            </div>
          </div>

          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img15} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Payroll for Enterprises</h1>
              <p className='text-sm text-gray-600'>Get India's No.1 payroll software for enterprises with RazorpayX.</p>
            </div>
          </div>

          <div className='third  rounded-xl w-[25%]'>
            {/* <a href=""><img src={img15} className='rounded-t-xl' alt="" /></a> */}
            <div className='third_1 bg-white rounded-b-xl p-3'>
              {/* <h1 className='text-lg font-semibold'>Payout Links</h1>
              <p className='text-sm text-gray-600'>Share payout links to instants payments, no bank details needed.</p> */}
            </div>
          </div>
        </div>
      </div>




      {/* ---------------------------------------------------------------------- */}

      {/* Seventh Section */}
      <div className='w-[94%] bg-white mb-10 p-12 mx-auto rounded-xl shadow-lg'>
        <h1 className='text-3xl font-bold'>Get Credit & Loans</h1>

        <div className='flex mt-10 gap-4 justify-between'>
          <div className='third border border-gray-400 rounded-xl w-[25%]'>
            <a href=""><img src={img16} className='rounded-t-xl' alt="" /></a>
            <div className='third_1 bg-white rounded-b-xl p-3'>
              <h1 className='text-lg font-semibold'>Instant Settlements</h1>
              <p className='text-sm text-gray-600'>Get Customers payments in your bank acoount Instantly.</p>
            </div>
          </div>
        </div>
      </div>




      {/* ---------------------------------------------------------------- */}

      {/* Eight Section */}
      <div className='bg-white w-full px-10 py-20 '>
        <div className='flex justify-between items-center'>
          <div className='w-[50%]'>
            <h1 className='text-5xl font-bold'>Powering every industry.</h1>
            <h1 className='text-5xl font-bold'>Powering all disruptors.</h1>
          </div>

          <div>
            <ul className='flex text-2xl text-gray-600 gap-10'>
              <li><FaCartShopping /></li>
              <li><FaLocationDot /></li>
              <li><FaMessage /></li>
              <li><FaBookOpen /></li>
              <li><FaFileCode /></li>
            </ul>
          </div>
        </div>
        <ul className='flex gap-7 mt-15 '>
          <li className='font-semibold text-lg border-b-5 pb-2 border-green-700'><a href="">E-Commerce</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">Education</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">BFSI</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">SaaS</a></li>
          <li className='font-semibold text-lg text-gray-500 hover:text-black'><a href="">FreeLancer</a></li>
        </ul>

        <hr className='mt-[-3px] border border-gray-400' />

        <div className='bg-[url(https://framerusercontent.com/images/F3BzYQjHmEPoe0X0YmHXSTO2hiE.png)] bg-local h-[90vh] mt-5 items-center p-10 py-14'>
          <div className='bg-white w-[46%] p-7 rounded-2xl'>
            <h1 className='text-4xl font-semibold'>Empower your </h1>
            <h1 className='text-4xl font-semibold text-green-600'>e-commerce business </h1>
            <p className='text-gray-600 mt-2'>Streamline payment management with a unified dashboard, enabling both online and in-person payment collection while enhancing conversion rates and minimizing fraud.</p>

            <ul className='flex items-center gap-4 mt-20'>
              <li><img src="https://framerusercontent.com/images/YsvuSiklWagcyzwUFy5DAVZkjY.png" className='w-17' alt="" /></li>
              <li><img src="https://framerusercontent.com/images/NLUTOlvMNLQrms90Dn203naq8.png?scale-down-to=512" className='w-17' alt="" /></li>
              <li><img src="https://framerusercontent.com/images/k5UdVvwCfB0xBQ9CvoCFo8B8Nx4.png?scale-down-to=512" className='w-17' alt="" /></li>
              <li><img src="https://framerusercontent.com/images/kysqFYZar2auXuCuRNXifiHezBI.png?scale-down-to=512" className='w-17' alt="" /></li>
              <li className='text-sm text-gray-600 font-bold '>+ 70,000 others</li>
            </ul>

            <button className='flex bg-blue-600 font-semibold text-white border border-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700 mt-10'>See Solutions <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
          </div>
        </div>
      </div>



      {/* ---------------------------------------------------------------- */}

      {/* Eight Section */}
      <div className='w-full px-13 py-20 '>
        <h1 className='text-4xl font-bold'>We have innovated at every instance, creating a disruption.</h1>

        <div className='flex mt-10 justify-between w-full gap-8'>
          <div className='bg-white p-6 w-[70%] rounded-2xl'>
            <h3 className='text-xl font-semibold text-gray-500'>MoneySaver Export Account</h3>

            <h1 className='text-[40px] font-bold mt-5'><span className='text-blue-700'>Open a virtual account in 200+ countries,</span> save up to 50% on international bank transfer charges. Receive ACH/SWIFT/SEPA/BACS payments</h1>

            <p className='text-gray-500 mt-10'>Receive international wire transfers with ease with a smart account</p>

            <div className='flex gap-4 mt-5'>
              <button className='flex bg-blue-600 font-semibold text-white border border-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700'>Sign Up <span className='ms-3 mt-1'><FaArrowRight /></span> </button>

              <button className='font-semibold text-blue-600 px-5 py-2 hover:underline underline-offset-2'>Know More</button>
            </div>
          </div>

          <div className='bg-white p-6 w-[30%] rounded-2xl'>
            <h3 className='text-xl font-semibold text-gray-500'>Turbo UPI</h3>

            <h1 className='text-[25px] font-bold mt-5'><span className='text-blue-700'>Experience a 5X faster checkout,</span> achieve a 10% success rate boost, all without any redirections to UPI apps.</h1>

            <p className='text-gray-500 mt-23'>Get India's fastest one-step UPI payment solution for businesses</p>

            <div className='flex gap-4 mt-5'>
              <button className='flex bg-blue-600 font-semibold text-white border border-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700'>Sign Up <span className='ms-3 mt-1'><FaArrowRight /></span> </button>

              <button className='font-semibold text-blue-600 px-5 py-2 hover:underline underline-offset-2'>Know More</button>
            </div>
          </div>
        </div>
      </div>




      {/* -------------------------------------------------------------------------------------- */}

      {/* Ninth Section */}

      <div className='ninth w-full py-5'>
        <div className='bg-green-600 p-2 text-2xl'>
          <marquee>
            <div className='flex gap-5 font-bold'>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
              <h3>JAVA  ●  PYTHON  ●  PHP  ●  NODE-JS  ●  CURL  ●  </h3>
            </div></marquee>
        </div>

        <div className='mt-7 px-10 pb-20'>
          <h1 className='text-6xl text-white font-semibold'>Razorpay is built <br /><span className='text-green-600 '>`for developers by developers`</span></h1>

          <div className='flex gap-10 justify-between'>
            <div className='rounded-2xl border-b-2 border-t-2 border-gray-500 w-[30%] p-6'>
              <h2 className='text-2xl text-white font-bold'><FaFileCode /></h2>
              <h2 className='text-2xl text-white font-semibold mt-3'>Integrations</h2>
              <p className='text-gray-500 text-sm mt-3'>Find all popular platform SDKs, plugin, server integrations in our integration stack.</p>
              <button className='flex font-semibold text-white hover:underline underline-offset-5 mt-5'>View Docs <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
            </div>

            <div className='rounded-2xl border-b-2 border-t-2 border-gray-500 w-[30%] p-6'>
              <h2 className='text-2xl text-white font-bold'><MdWebhook /></h2>
              <h2 className='text-2xl text-white font-semibold mt-3'>API Reference</h2>
              <p className='text-gray-500 text-sm mt-3'>Comprehensive documentation to build powerful payment solutions.</p>
              <button className='flex font-semibold text-white hover:underline underline-offset-5 mt-5'>View Docs <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
            </div>

            <div className='rounded-2xl border-b-2 border-t-2 border-gray-500 w-[30%] p-6 '>
              <h2 className='text-2xl text-white font-bold'><TbPlugConnected /></h2>
              <h2 className='text-2xl text-white font-semibold mt-3'>Webhooks</h2>
              <p className='text-gray-500 text-sm mt-3'>Receive real-time notifications for all payment related transactions and events.</p>
              <button className='flex font-semibold text-white hover:underline underline-offset-5 mt-5'>View Docs <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
            </div>
          </div>


          <div className='flex justify-between mt-15'>
            <h2 className='text-2xl text-white font-semibold'>Try It our <br />for yourself</h2>
            <img src={img20} alt="" className='w-200 rounded-2xl' />
          </div>
        </div>
      </div>



      {/* --------------------------------------------------------------------------------- */}

      <div className='w-[94%] mx-auto py-15'>
        <p className='text-lg text-gray-500'>what html?</p>
        <h1 className='text-[45px] -mt-2 text-green-700 font-semibold'>Not a developer? </h1>
        <h1 className='text-[43px] -mt-4 font-semibold'>Our No-Code products have you covered</h1>

        <div className='flex gap-5 mt-10 w-full'>

          <div className='bg-white w-[32%] p-5 rounded-2xl shadow-lg'>
            <div className='flex justify-between'>
              <h1 className='text-lg'>Payment Links</h1>
              <h1 className='text-3xl text-blue-600'><FiLink2 /></h1>
            </div>

            <h1 className='mt-5 text-2xl font-semibold'>Accept payments instantly: <span className='text-blue-700'>Share links</span> via email, text, or social.</h1>

            <div className='flex mt-10 gap-10'>
              <button className='flex font-semibold text-blue-700 hover:underline underline-offset-5 mt-5'>Sign Up <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
              <button className='flex font-semibold text-blue-700 hover:underline underline-offset-5 mt-5'>Know More <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
            </div>
          </div>

          <div className='bg-white w-[32%] p-5 rounded-2xl shadow-lg'>
            <div className='flex justify-between'>
              <h1 className='text-lg'>Payment Pages</h1>
              <h1 className='text-3xl text-blue-600'><FaFileExport /></h1>
            </div>

            <h1 className='mt-5 text-2xl font-semibold'>Accept payments without <span className='text-blue-700'>coding on a custom-branded store</span></h1>

            <div className='flex mt-10 gap-10'>
              <button className='flex font-semibold text-blue-700 hover:underline underline-offset-5 mt-5'>Sign Up <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
              <button className='flex font-semibold text-blue-700 hover:underline underline-offset-5 mt-5'>Know More <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
            </div>
          </div>

          <div className='bg-white w-[32%] p-5 rounded-2xl shadow-lg'>
            <div className='flex justify-between'>
              <h1 className='text-lg'>Payment Buttons</h1>
              <h1 className='text-3xl text-blue-600'><BsFillMenuButtonFill /></h1>
            </div>

            <h1 className='mt-5 text-2xl font-semibold'>Effortlessly <span className='text-blue-700'>add a Pay Now button</span> without any coding knowledge</h1>

            <div className='flex mt-10 gap-10'>
              <button className='flex font-semibold text-blue-700 hover:underline underline-offset-5 mt-5'>Sign Up <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
              <button className='flex font-semibold text-blue-700 hover:underline underline-offset-5 mt-5'>Know More <span className='ms-3 mt-1'><FaArrowRight /></span> </button>
            </div>
          </div>
        </div>
      </div>




      {/* ---------------------------------------------------------------------- */}

      {/* Card */}
      <div className='bg-white py-10 '>
        <div className='w-[94%] mx-auto'>
          <div className='flex justify-between items-center'>
            <h1 className='text-5xl font-semibold'>Razorpay grows with <span className='text-blue-700'>you!</span></h1>
            <p className='text-2xl font-semibold'>1,50,000 + Business</p>
          </div>


          <div className='flex mt-30 gap-3'>
            <div className='card_1'>
              <div className='card1'>
                <div className='front'>
                  <img src={card1} className='h-20 rounded-2xl' alt="" />
                </div>

                <div className='back bg-white border border-gray-400 shadow-2xl rounded-2xl p-4'>
                  <h1 className='text-2xl font-semibold'>Razorpay Magic Checkout is truly a magical solution. Our conversion rate has increased by 35% & our COD, RTO has drastically decreased.</h1>

                  <h3 className='text-lg font-semibold mt-43'>Durlabh Rawat</h3>
                  <p className='text-gray-600'> Fouder, Barosi</p>
                </div>
              </div>
            </div>

            <div className='card_1 -mt-20'>
              <div className='card1'>
                <div className='front'>
                  <img src={card2} className='h-20 rounded-2xl' alt="" />
                </div>

                <div className='back bg-white border border-gray-400 shadow-2xl rounded-2xl p-4'>
                  <h1 className='text-2xl font-semibold'>Razorpay simplifies cross-border bank transfers with the MoneySaver Exporter Account, reducing FIRC generation time from up to 5 days to seconds.</h1>

                  <h3 className='text-lg font-semibold mt-36'>Nikita Gujaral</h3>
                  <p className='text-gray-600'> Fouder, AN Fashions</p>
                </div>
              </div>
            </div>

            <div className='card_1'>
              <div className='card1'>
                <div className='front'>
                  <img src={card3} className='h-20 rounded-2xl' alt="" />
                </div>

                <div className='back bg-white border border-gray-400 shadow-2xl rounded-2xl p-4'>
                  <h1 className='text-2xl font-semibold'>We chose Razorpay because Razorpay is easy to setup, there are different options for my customers & millions of businesses already trust Razorpay.</h1>

                  <h3 className='text-lg font-semibold mt-36'>Anushree Goenka</h3>
                  <p className='text-gray-600'> Co-Fouder, Spark Studio</p>
                </div>
              </div>
            </div>
          </div>

          <div className='bg-red-50 border border-red-300 mt-20 p-3 rounded-xl mb-5'>
            <div className='flex gap-2'>
              <p className='text-sm text-red-700'><IoIosWarning /></p>
              <p className='text-xs text-gray-600'>To the fullest extent permitted by law, Razorpay Software Private Limited, its affiliates, and each of their respective officers, directors, members, employees, and agents (“Razorpay”) NEVER ask you or any individual to share their personal or financial details for the purpose of any investments, trading, employment or any other related or incidental activity. It has recently come to our attention that some unknown individuals are reaching out to gullible people through WhatsApp, Telegram... <a href="" className='text-blue-600'>Read more</a></p>
            </div>

            <button className='flex text-xs ms-5 px-2 py-1 border rounded-sm font-semibold text-blue-700 hover:bg-blue-50 mt-3'>Support <span className='ms-1 mt-1'><FaArrowRight /></span> </button>
          </div>
        </div>
      </div>


      {/* ---------------------------------------------------- */}

      {/* Tenth Section */}
      <div className='p-10 py-15'>
        <h1 className='text-5xl font-semibold'>Supercharge your business <br /> with Razorpay</h1>

        <button className='flex text-xl px-4 py-2 border rounded-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 mt-8'>Sign Up Now <span className='ms-1 mt-1'><FaArrowRight /></span> </button>
      </div>





      {/* ------------------------------------------------------------- */}

      {/* Footer */}
      <div className='bg-white w-full'>
        <div className='flex px-10 py-15 gap-5'>
          <div className='w-[25%] p-3 text-left'>
            <img src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEg-7IH0VPsfmHwYVxNapdCiwGNUK8rWk4JBuE9usOoZiHn_h7osooUNzmnGZJaCjvwn52LM9AoZi_DKpLQxzl270uLNS86RBNSktG907Fyt5WSob0C2iASq9r3sSUBv1zecOdaAeVNbcu_AYIO-b_4ZHtQmuDLMJmCYEX6-r5OzNtqT6f2fbttEZMiUMfs/s740/razorpay.png" alt="" className='w-40 -ms-5 -mt-5' />
            <p className='text-[11px] text-gray-600'>Razorpay is the only payments solution in India that allows businesses to accept, process and disburse payments with its product suite. It gives you access to all payment modes including credit card, debit card, netbanking, UPI and popular wallets including JioMoney, Mobikwik, Airtel Money, FreeCharge, Ola Money and PayZapp.</p>
            <p className='text-[11px] text-gray-600 mt-4'>RazorpayX supercharges your business banking experience, bringing effectiveness, efficiency, and excellence to all financial processes. With RazorpayX, businesses can get access to fully-functional current accounts, supercharge their payouts and automate payroll compliance.</p>
            <p className='text-[11px] text-gray-600 mt-4'>Manage your marketplace, automate bank transfers, collect recurring payments, share invoices with customers and avail working capital loans - all from a single platform. Fast forward your business with Razorpay.</p>
            <p className='text-[11px] text-gray-600 mt-4'>Disclaimer: The RazorpayX powered Current Account and VISA corporate credit card are provided by RBI licensed banks. Your RazorpayX powered current account is provided by our partner banks i.e, ICICI, RBL, Yes bank, in accordance with RBI regulations. RazorpayX itself is not a bank and doesn't hold or claim to hold a banking license.</p>

            <div className='flex mt-5 gap-4'>
              <img src="https://framerusercontent.com/images/UrSNYwLfIXGxYMz28fjhYx3c.png" className='w-15' alt="" />
              <img src="https://framerusercontent.com/images/BFa4BpSMTtV62RfYefCwfM5mL0w.png" className='w-15' alt="" />

            </div>
          </div>

          {/* ------------------------ */}

          <div className='w-[25%] mx-auto'>
            <ul className='text-sm text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>ACCEPT PAYMENTS</li>

              <li className='hover:underline underline-offset-2'><a href="">Payment Aggregator</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Payment Gateways</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Payment Pages</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Payment Links</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Razorpay POS</a></li>
              <li className='hover:underline underline-offset-2'><a href="">QR Codes</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Subscriptions</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Smart Collect</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Optimizer</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Instant Settlements</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>PAYROLL</li>

              <li className='hover:underline underline-offset-2'><a href="">Razorpay X Payroll</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>BECOME A PARTNER</li>

              <li className='hover:underline underline-offset-2'><a href="">Refer & Earn</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Onbonding APIs</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>MORE</li>

              <li className='hover:underline underline-offset-2'><a href="">Route</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Invoices</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Freelancer Payments</a></li>
              <li className='hover:underline underline-offset-2'><a href="">International Payments</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Flash Checkout</a></li>
              <li className='hover:underline underline-offset-2'><a href="">UPI</a></li>
              <li className='hover:underline underline-offset-2'><a href="">ePOS</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Checkout Demo</a></li>
            </ul>
          </div>


          {/* ------------------------ */}

          <div className='w-[25%] mx-auto'>
            <ul className='text-sm text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>BANKING PLUS</li>

              <li className='hover:underline underline-offset-2'><a href="">Razorpay X</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Source to Pay  </a></li>
              <li className='hover:underline underline-offset-2'><a href="">Currnent Accounts</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Payouts</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Payout Links</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Corporate Credit Card</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>DEVELOPERS</li>

              <li className='hover:underline underline-offset-2'><a href="">Docs</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Intigrations</a></li>
              <li className='hover:underline underline-offset-2'><a href="">API References</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 font-semibold mb-1'>RESOURCES</li>

              <li className='hover:underline underline-offset-2'><a href="">Blog</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Learn</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Customer Stories</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Events</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Chargeback Guide</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Settlement Guide</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>SOLUTIONS</li>

              <li className='hover:underline underline-offset-2'><a href="">Educaion</a></li>
              <li className='hover:underline underline-offset-2'><a href="">E-Commerce</a></li>
              <li className='hover:underline underline-offset-2'><a href="">SaaS</a></li>
              <li className='hover:underline underline-offset-2'><a href="">BFSI</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>FREE TOOLS</li>

              <li className='hover:underline underline-offset-2'><a href="">GST Calculator</a></li>
              <li className='hover:underline underline-offset-2'><a href="">GST Number Search</a></li>
              <li className='hover:underline underline-offset-2'><a href="">GST Search by PAN</a></li>
              <li className='hover:underline underline-offset-2'><a href="">ROI Calculator</a></li>
              <li className='hover:underline underline-offset-2'><a href="">CAGR Calculator</a></li>
              <li className='hover:underline underline-offset-2'><a href="">EBITDA Calculator</a></li>
            </ul>
          </div>


          {/* ------------------------ */}

          <div className='w-[25%] mx-auto'>
            <ul className='text-sm text-blue-600'>
              <li className='text-gray-500 font-semibold mb-1'>COMPANY</li>

              <li className='hover:underline underline-offset-2'><a href="">About US</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Carrers</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Terms Of Use</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Privacy Policy</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Grievance Redressal</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Responsible Disclosure</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Partners</a></li>
              <li className='hover:underline underline-offset-2'><a href="">White Papers</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Corporate Information</a></li>
            </ul>

            <ul className='text-sm mt-5 text-blue-600'>
              <li className='text-gray-500 mb-1 font-semibold'>Help & Support</li>

              <li className='hover:underline underline-offset-2'><a href="">Support</a></li>
              <li className='hover:underline underline-offset-2'><a href="">Knowledge base</a></li>
            </ul>

            <p className='text-sm font-semibold text-gray-500 mt-5'>BECOME A PARTNER</p>

            <ul className='flex text-3xl gap-2 mt-5'>
              <li><a href=""><FaFacebookSquare className='text-blue-800' /></a></li>
              <li><a href=""><FaSquareXTwitter className='text-blck'/></a></li>
              <li><a href=""><FaInstagramSquare className='text-pink-600'/></a></li>
              <li><a href=""><FaGithubSquare className='text-black'/></a></li>
              <li><a href=""><FaLinkedin className='text-blue-800'/></a></li>
            </ul>
          </div>
        </div>


        <div className='bg-gray-200 p-2'>
          <p className='text-center font-semibold text-sm'>Payment aggregation services provided by Razorpay Software Private Limited (RSPL) - An RBI Authorised Online Payment Aggregator</p>
        </div>
      </div>


    </>
  )
}

export default App
