import React from 'react'
import Image from 'next/image'

function Bags() {
  return (
    <div className="flex flex-col items-center">
      
    
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-[1400px] h-auto md:h-[650px] px-4 md:px-10 mt-10">
        <div className="flex flex-col items-start gap-5 w-full md:w-[562px]">
          <span className="text-[14px] leading-[24px] text-[#0C0C0C] font-serif uppercase">
            Your Perfect Fit
          </span>
          <h1 className="text-black font-bold leading-tight text-[24px] sm:text-[30px] md:text-[37px]">
            We believe in fashion that<br/> cares for the planet. Our <br/>commitment to <br/>sustainability goes beyond <br/>creating stylish bags – it's <br/>about making a positive<br/> impact
          </h1>
          <p className="text-[#808080] font-sans text-[14px] sm:text-[15px] md:text-[16px] w-full">
            Choosing the right size is crucial when it comes to bags. Use our<br/> comprehensive size guide to ensure your Markly bag is not only stylish<br/> but also perfectly suited to your needs. From compact crossbodies to<br/> spacious totes, we've got the right size for every occasion
          </p>
        </div>

        <div className="mt-10 md:mt-0">
          <Image src="/Frame (1).svg" alt="bagsss" width={550} height={476} />
        </div>
      </div>


      <div className="flex flex-col  md:flex-row-reverse justify-between items-center w-full max-w-[1430px] h-auto md:h-[650px] px-4 md:px-10 mt-10">

    
        <div className="flex flex-col items-start gap-4 w-full md:w-[566px]">
          <h1 className="text-black font-bold text-[24px] sm:text-[30px] md:text-[35px] leading-tight">
            Adventure collection is<br/> designed to keep up with <br/>your dynamic lifestyle,<br/> offering durability without <br/>compromising on style.
          </h1>
          <p className="text-[#808080] text-[14px] sm:text-[15px] md:text-[16px]">
            At Markly, we believe in the power of a well-crafted bag to enhance your lifestyle.<br/> Explore our curated collection of premium bags that seamlessly blend style,<br/> functionality, and durability.
          </p>
          <button className="w-[120px] h-[40px] bg-[#0C0C0C] text-white mt-5 cursor-pointer">
            Shop Now
          </button>
        </div>

            <div className="mt-8 md:mt-0 ">
          <Image src="/Frame (2).svg" alt="bagss" width={550} height={476} />
        </div>

        
      </div>

    </div>
  )
}

export default Bags

