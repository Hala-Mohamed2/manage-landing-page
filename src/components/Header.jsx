import { useState } from "react"


export default function Header() {

    const [show , setShow] = useState(false);



return (
    <div>
        <div className="container relative flex items-center justify-between py-9">

        <div className="flex items-center justify-between w-full md:w-[20%]">
            <img src="./images/logo.svg" alt="" />
            {!show &&(<img onClick={()=> setShow(!show)} className="cursor-pointer md:hidden" src="./images/icon-hamburger.svg" alt="" />)}
            {show&& (<img onClick={()=> setShow(false)} className="cursor-pointer md:hidden"  src="./images/icon-close.svg" alt="" />)}
        </div>
        <div className="text-gray-700 text-sm hidden md:flex gap-6 font-medium">
            <a href="">Pricing</a>
            <a href="">Product</a>
            <a href="">About Us</a>
            <a href="">Careers</a>
            <a href="">Community</a>
        </div>
        <div>
            <button className="hidden md:flex bg-orange-600 py-2 px-6 rounded-4xl text-white cursor-pointer text-[12px]">Get Started</button>
        </div>

        

        </div>

        {show && (
            <div className="flex items-center justify-center ">
                <div className="absolute flex flex-col top-22  mx-auto text-center py-9 w-[80%] bg-white g-white shadow-2xl shadow-gray-300">
                    <a className="text-gray-700 text-sm pt-4 font-bold" href="">Pricing</a>
                    <a className="text-gray-700 text-sm pt-4 font-bold" href="">Product</a>
                    <a className="text-gray-700 text-sm pt-4 font-bold" href="">About Us</a>
                    <a className="text-gray-700 text-sm pt-4 font-bold" href="">Careers</a>
                    <a className="text-gray-700 text-sm pt-4 font-bold" href="">Community</a>
                </div>
            </div>
        )}
    </div>
)
}

