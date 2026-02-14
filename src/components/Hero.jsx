
export default function Hero() {
return (
    <div className='container flex justify-between pt-9 flex-col-reverse text-center md:text-start px-2 md:px-0 md:flex-row'>

        <div className="md:w-[400px]">
            <h2 className="text-gray-800 text-4xl font-bold">Bring everyone together to build better products.</h2>
            <p className="text-gray-500 py-6">Manage makes it simple for software teams to plan day-to-day 
            tasks while keeping the larger team goals in view.</p>
            <button className="bg-orange-700 text-sm mt-4 text-white py-2 px-6 rounded-3xl cursor-pointer">Get Started</button>
        </div>
        <div>
            <img className="w-[500px]" src="./images/illustration-intro.svg" alt="" />
        </div>

    </div>
)
}
