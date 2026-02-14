
const items = [
{
    num: '01',
    title: 'Track company-wide progress',
    desc: 'See how your day-to-day tasks fit into the wider vision. Go from tracking progress at the milestone level all the way done to the smallest of details. Never lose sight of the bigger picture again.',
},
{
    num: '02',
    title: 'Advanced built-in reports',
    desc: 'Set internal delivery estimates and track progress toward company goals. Our customisable dashboard helps you build out the reports you need to keep key stakeholders informed.',
},
{
    num: '03',
    title: 'Everything you need in one place',
    desc: 'Stop jumping from one service to another to communicate, store files, track tasks and share documents. Manage offers an all-in-one team productivity solution.',
},
]



export default function Product() {
return (
    <div className="container flex justify-between flex-col md:flex-row py-14">

        <div className="md:w-[350px] text-center md:text-start pt-9">
            <h1 className="text-gray-800 text-3xl font-bold">What’s different about Manage?</h1>
            <p className="text-gray-500 text-[16px] py-6">Manage provides all the functionality your team needs, without 
            the complexity. Our software is tailor-made for modern digital 
            product teams. </p>
        </div>

        <div className="md:w-[550px]">
            {items.map((item,index)=>(
                <div className="flex gap-4 md:gap-8">
                    <span className="bg-orange-700 text-white py-2 px-4 rounded-3xl text-center h-9 w-28">{item.num}</span>
                    <div className="">
                        <h2 className="text-gray-800 font-bold">{item.title}</h2>
                        <p className="py-4 text-gray-500 text-sm ">{item.desc}</p>
                    </div>
                </div>
            ))}
        </div>


    </div>
)
}
