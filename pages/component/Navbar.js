import React from 'react'
import Link from 'next/link'
import Image from 'next/image'

function Navbar() {
  return (
    <div>
     <nav className='navbar  flex w-full h-[118px] border-b-gray-500 border-b-1 items-center bg-[#3D1A0B] justify-between  px-6 md:px-10" '>
            <div className='flex  items-center gap-2 ml-10'>
                 <Image src="/Frame.svg" alt="logo" width={25} height={25}/>
            <h2 className='text-white text-[20px] font-bold'>Markly</h2>
            </div>
        <ul className='nav-links hidden sm:flex items-center   gap-10 font-sans  mr-[20px] text-[18px] text-white'>
    
            <li >
         
            <Link href="/">Home</Link>
            </li>
            <li>
                <Link href="/bags">Bags</Link>
            </li>
            <li>
                <Link href="/accesories">Accesories</Link>
            </li>
              <li>
                <Link href="/blog">Blog</Link>
            </li>
             <li>
                <Link href="/contact">Contact</Link>
            </li>
        </ul>

        <Image src= "/shopping-bag-03.svg" alt='shop' width={23} height={22} className='mr-[50px]'/>
     </nav>
    </div>
  )
}

export default Navbar
