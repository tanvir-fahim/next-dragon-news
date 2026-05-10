import React from 'react';
import Marquee from 'react-fast-marquee';

const news = 
    [
        {
            "id": 1,
            "title": "Global Tech Companies Invest Heavily in AI Research"
        },
        {
            "id": 2,
            "title": "Climate Change Summit 2026 Concludes with New Agreements"
        },
        {
            "id": 3,
            "title": "National Cricket Team Wins Thrilling Final Match"
        },
        {
            "id": 4,
            "title": "New Breakthrough in Renewable Energy Technology Announced"
        },
        {
            "id": 5,
            "title": "International Space Mission Successfully Launches"
        }
    ];

const NewsMarquee = () => {
    return (
        <div className='max-w-6xl flex gap-4 justify-center items-center mx-auto p-4 bg-slate-200'>
            <button className='btn btn-info'>Latest News</button>
            <Marquee speed={80} pauseOnHover={true} className='text-gray-700'>
                {news.map((item) => (
                    <span key={item.id} className='mx-4 text-lg font-semibold'>
                        {item.title}
                    </span>
                ))}
            </Marquee>
        </div>
    );
};

export default NewsMarquee;