import { useState } from "react"


export default function Footer() {

    const [email , setEmail] = useState("");
    const [error , setError] = useState("");

    const emailRgix = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const handleSupmit = (e) =>{
        e.preventDefault();
        if(!emailRgix.test(email)){
            setError("Please insert a valid email")
        }else{
            setEmail("");
            setError("")
        }
    }



return (
    <div className='bg-gray-900 py-11 px-19 flex justify-between flex-col-reverse md:flex-row'>

        <div className='flex flex-col-reverse md:flex-col gap-19'>
            <img className="w-50" src="./images/logo.svg" alt="" />
            <div className='flex gap-4'>
                <img src="./images/icon-facebook.svg" alt="" />
                <img src="./images/icon-youtube.svg" alt="" />
                <img src="./images/icon-twitter.svg" alt="" />
                <img src="./images/icon-pinterest.svg" alt="" />
                <img src="./images/icon-instagram.svg" alt="" />
            </div>
        </div>

        <div className="flex flex-row  gap-19  text-center md:text-start py-9 md:py-0">
            <div className='flex flex-col gap-4 text-gray-300 text-sm'>
                <a href="">Home</a>
                <a href="">Pricing</a>
                <a href="">Products</a>
                <a href="">About Us</a>
            </div>

            <div className='flex flex-col gap-4 text-gray-300 text-sm'>
                <a href="">Careers</a>
                <a href="">Community</a>
                <a href="">Privacy Policy</a>
            </div>
        </div>

        <div className='flex flex-col  md:gap-16'>
            <form  className='flex gap-2' onSubmit={handleSupmit}>
                <input value={email} onChange={(e)=> setEmail(e.target.value)} className='bg-white text-gray-500 text-sm rounded-3xl py-3 px-6' type="text" placeholder='Updates in your inbox...' />
                <button className='bg-orange-700 text-white py-2 md:ml-4 px-6 text-sm cursor-pointer rounded-3xl'>Go</button>
                {error&& (<p className="text-[12px] pt-2 pl-3 text-red-800 font-medium">{error}</p>)}
            </form>
            <p className='text-gray-500 text-[12px] hidden md:flex'>Copyright 2025.All Rights Reserved</p>
        </div>


    </div>
)
}
