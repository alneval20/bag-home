import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { FaBehance } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";


export default function Home() {
  return (
 <div>
   <div className="bg-[#3D1A0B] h-[703px] w-full relative flex justify-center items-center">

  <Image
    src="/Image (10).svg"
    alt="bag"
    fill
    className="object-contain  z-6 opacity-30"
  />

  <h1 className="absolute mt-16 text-white font-semibold text-[120px]  ml-3 ">
    Markly Bags
  </h1>

  <p className="w-[762px] h-[93px] text-[18px] opacity-100 text-white absolute mt-[360px] text-center font-normal leading-6">
    We believe in the power of a well-crafted bag to enhance your lifestyle. <br></br>
    Explore our curated collection of premium bags that seamlessly blend style,<br></br> functionality, and durability.
  </p>

  <button className="absolute mt-[530px] bg-white w-[150px] h-[50px]  text-black font-bold cursor-pointer text-[18px] ">
    Shop Now
  </button>

</div>


<footer className="bg-white h-[100px]  w-full flex items-center justify-between " >
  <div className="flex items-center  gap-2 ml-10  ">
    <Image src="/Image (11).svg" alt="logo" width={40} height={40}/>

    <h2 className="text-black font-bold text-[20px]">
      Djectstudio
    </h2>
  </div>

  <div className="flex justify-end items-center gap-4 mr-10">
    <button className="w-[100px] h-[40px] flex items-center gap-1 rounded-2xl bg-[#F5F5F5]" >
     <FaBehance className="ml-2" />
      <Link href="/behance" className="text-[13px] text-[#000000] font-bold hover:bg-blue-200">Behance</Link>
    </button>

     <button className="w-[100px] h-[40px] flex items-center gap-1 rounded-2xl bg-[#F5F5F5]" >
    <FaDribbble className="ml-2"/>
      <Link href="/dribbble" className="text-[13px] text-[#000000]  font-bold hover:bg-blue-200">Dribbble</Link>
    </button>

     <button className="w-[100px] h-[40px] flex items-center gap-1 rounded-2xl bg-[#F5F5F5]" >
    <FaInstagram className="ml-2" />
      <Link href="/instagram" className="text-[13px] text-[#000000]  font-bold hover:bg-blue-200">Instagram</Link>
    </button>

     <button className="w-[100px] h-[40px] flex items-center gap-1 rounded-2xl bg-[#F5F5F5]" >
   <FaLinkedin className="ml-2" />
      <Link href="/linkedin" className="text-[13px] text-[#000000]  font-bold hover:bg-blue-200">Linkedin</Link>
    </button>

     <button className="w-[100px] h-[40px] flex items-center gap-1 rounded-2xl bg-[#F5F5F5]" >
    <FaFacebook className="ml-2" />
      <Link href="/facebook" className="text-[13px] text-[#000000]  font-bold hover:bg-blue-200">Facebook</Link>
    </button>
     
  </div>

</footer>
 </div>
  );
}
