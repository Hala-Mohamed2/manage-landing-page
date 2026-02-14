import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";


const items = [
    {
        img:'./images/avatar-anisha.png',
        title: 'Anisha Li',
        desc: 'Manage has supercharged our team’s workflow. The ability to maintain visibility on larger milestones at all times keeps everyone motivated.',
    },
    {
        img:'./images/avatar-ali.png',
        title: 'Ali Bravo',
        desc: 'We have been able to cancel so many other subscriptions since using Manage. There is no more cross-channel confusion and everyone is much more focused.',
    },
    {
        img:'./images/avatar-richard.png',
        title: 'Richard Watts',
        desc: 'Manage allows us to provide structure and process. It keeps us organized and focused. I can’t stop recommending them to everyone I talk to!',
    },
    {
        img:'./images/avatar-shanai.png',
        title: 'Shanai Gough',
        desc: 'Their software allows us to track, manage and collaborate on our projects from anywhere. It keeps the whole team in-sync without being intrusive.',
    },
]


export default function Reviews() {
return (
    <div className="py-6">
        <div className="text-center pt-16">
            <h1 className="text-gray-800 text-3xl font-bold">what they've said</h1>
        </div>

        <Swiper className="mySwiper" spaceBetween={20} slidesPerView={3} breakpoints={{0:{slidesPerView:1 , spaceBetween:10}}}>
            {items.map((item,index)=>(
                <SwiperSlide key={index}>
                    <div className=" my-15 bg-gray-50 text-center py-4 px-6">
                        <img className=" left-[50%] top-[-3px] w-16 mx-auto " src={item.img} alt="" />
                        <h4 className="text-gray-800 font-medium py-4">{item.title}</h4>
                        <p className="text-gray-500 text-sm py-4">{item.desc}</p>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>

        <div className="text-center">
            <button className="bg-orange-700 text-sm mt-4 text-white py-2 px-6 rounded-3xl cursor-pointer">Get Started</button>
        </div>
    </div>
)
}
